# VeloxDx — Portable Urine Strip Reader (ESP32)

Firmware for a 10-parameter urine test strip reader using ESP32-WROOM-32/S3, TCS34725 RGB sensor, white LED, 28BYJ-48 stepper, MicroSD, and Wi-Fi / SIM800L.

Single cumulative PlatformIO project — all 7 stages are implemented in `src/main.cpp` with `include/config.h`. Each stage is marked in code and testable via Serial commands.

---

## Hardware Wiring (ESP32-WROOM-32 DevKit v1)

| Subsystem | Signal | ESP32 GPIO | Notes |
|-----------|--------|------------|-------|
| **TCS34725** | SDA | **21** | Default I2C SDA, 3.3V, GND |
| | SCL | **22** | Default SCL, addr 0x29 |
| | VCC/GND | 3.3V / GND | Do **not** use 5V — sensor is 3.3V |
| **White LED** | Anode via transistor | **4** | HIGH=ON. Transistor base via 1kΩ to GPIO4, LED 3.3V/5V + resistor to collector, emitter GND. Keep LED 10–15mm from strip, diffused. |
| **28BYJ-48 + ULN2003** | IN1 | **26** | Avoid SPI/UART pins. Half-step sequence 8-step. 5V rail to ULN2003 VCC, GND common with ESP32. |
| | IN2 | **25** | |
| | IN3 | **33** | |
| | IN4 | **32** | |
| **MicroSD (VSPI)** | MOSI | **23** | VSPI MOSI |
| | MISO | **19** | VSPI MISO |
| | SCK | **18** | VSPI SCK |
| | CS | **15** | Any free GPIO. SD module VCC 5V or 3.3V per module, GND common. |
| **SIM800L (opt)** | SIM TX → ESP RX2 | **16** (ESP RX2) | UART2, 115200 baud. SIM800L needs 3.7–4.2V 2A supply (not ESP 3.3V). Common GND + 1000µF cap. |
| | SIM RX ← ESP TX2 | **17** (ESP TX2) | Via 3.3V→ divider if SIM800 is 5V-tolerant? Most are 3.3V-friendly; verify module. |
| **Power** | 5V rail | 5V pin | Motor + SD + SIM800L (with buck to 4V for SIM800). |
| | 3.3V rail | 3.3V pin | ESP logic + TCS34725. |

> **ESP32-S3 DevKit:** I2C defaults are SDA 8 / SCL 9 on some boards. Override `PIN_I2C_SDA/SCL` in `config.h` if your S3 uses different pins. SD VSPI pins shift on S3 — see `platformio.ini` env `esp32-s3-devkitc-1`.

**Critical:** Common GND across ESP32, sensor, ULN2003, SD, and LED transistor. ULN2003 GND + motor 5V must share ESP GND. SIM800L separately needs 2A burst supply — do not power from ESP 5V pin alone.

---

## Libraries

`platformio.ini` already lists exact `lib_deps` — PlatformIO installs them on first build:

```ini
lib_deps =
  adafruit/Adafruit TCS34725@^1.4.4
  adafruit/Adafruit BusIO@^1.17.0
  waspinator/AccelStepper@^1.64
  bblanchon/ArduinoJson@^7.4.2
  vshymanskyy/TinyGSM@^0.12.0
```

Install / build:

```bash
pip install platformio          # if needed
pio run -e esp32dev             # build
pio run -e esp32dev --target upload --upload-port /dev/ttyUSB0
pio device monitor -b 115200
```

For S3: `pio run -e esp32-s3-devkitc-1 --target upload`

---

## Configuration (`include/config.h`)

Edit before flashing:

- `WIFI_SSID`, `WIFI_PASS`, `ENDPOINT_URL`, `DEVICE_ID`
- `NUM_PADS` (8–11), `STEPS_PER_PAD` (tune after Stage 3)
- `USE_TINYGSM 0` → WiFi+HTTPClient; `1` → SIM800L path
- `calTable[]` in `src/main.cpp` — replace with your per-analyte RGB values

---

## Stage-by-stage Build & Test

The firmware is cumulative — flash once and exercise each stage in order via Serial Monitor (115200 baud). Commands: `r` `n` `s` `j` `t` `h`.

### Stage 1 — Sensor read loop

**What:** Init TCS34725 over I2C, read R/G/B/C every 1s (or on `r`).

**GPIO:** 21 SDA, 22 SCL, 3.3V.  
**Lib:** `adafruit/Adafruit TCS34725@^1.4.4` (BusIO auto).  
**Test:** Power on, open Serial Monitor. Send `r`. Expect: `R: xxx G: xxx B: xxx C: xxx` with nonzero Clear (~200–2000). Wave hand over sensor — values shift. I2C scan should show 0x29.

```
One-line: send `r` in Serial Monitor — prints R/G/B/C; `i2cdetect` shows 0x29.
```

Troubleshoot: All zeros → missing 3.3V, swapped SDA/SCL, or bad pull-ups (module usually has 10k). No device → check `tcs.begin()` prints "NOT FOUND".

### Stage 2 — LED timing

**What:** LED GPIO4 HIGH 120ms before read, LOW immediately after. Eliminates ambient-light bias.

**GPIO:** 4 via NPN (2N2222) or logic-level MOSFET; LED + 68–100Ω to 5V, transistor to GND.  
**Lib:** same as Stage 1 (no extra).  
**Test:** In dark, send `r` — readings should be dominated by white LED reflectance. With LED disconnected, readings drop >50% (ambient only). LED should visibly flash per `r`.

```
One-line: cover sensor, send `r` — LED flashes 120ms and Clear >> dark reading.
```

Scope probe on GPIO4: 120ms HIGH pulse per read.

### Stage 3 — Stepper control (28BYJ-48)

**What:** `moveToNextPad()` using AccelStepper HALF4WIRE, configurable `STEPS_PER_PAD`.

**GPIO:** 26/25/33/32 → ULN2003 IN1..4; ULN power 5V.  
**Lib:** `waspinator/AccelStepper@^1.64`.  
**Test:** Send `n` repeatedly — motor advances one pad spacing each time (≈45° if STEPS_PER_PAD=512). `h` homes to 0. Tune `STEPS_PER_PAD` until pads align under sensor.

```
One-line: send `n` — motor moves one pad interval and holds; `n` × 8 = ~1 rev.
```

If jitter/reversed: swap two adjacent coil wires or negate `STEPS_PER_PAD`. If no torque: check 5V supply can deliver ~300mA.

### Stage 4 — Combined scan loop

**What:** For `i=0..NUM_PADS-1`: move, flash LED, read, store `padReadings[i]`. Repeat.

**GPIO:** Stages 1–3 combined — no new pins.  
**Lib:** same as 1–3.  
**Test:** Load a dry or control strip, send `s`. Expect 10 sequential prints `Pad 0 leukocytes ... => Negative` etc., then summary table. Re-run `s` — readings stable within ±10% per pad.

```
One-line: place strip, send `s` — prints 10 pad readings in sequence and summary.
```

Tune: `STEPS_PER_PAD` and mechanical offset (`homeStepper()` + initial delay) until sensor centers on each pad.

### Stage 5 — Calibration lookup

**What:** `classifyReading(rd, table, n)` → nearest RGB Euclidean distance to `{r,g,b,label}` entries.

**GPIO:** none.  
**Lib:** none beyond core.  
**Test:** Edit `calTable[]` with your measured reference RGB for each level (Negative/Trace/+/++/+++). Send `r` on a known control pad — printed label should match expected level. Test boundary: interpolate two table entries and verify midpoint flips label.

```cpp
// Example per-analyte extension:
const CalEntry proteinTable[] = { {250,240,210,"Negative"}, ... };
classifyReading(padReadings[3], proteinTable, 5);
```

```
One-line: send `r` on a known +++ pad — serial prints `=> +++` (not Trace/++).
```

Tip: For best accuracy use clear-normalized RGB (`r/c`) or per-pad tables. The demo uses raw Euclidean; replace with weighted distance if needed.

### Stage 6 — JSON payload builder

**What:** `buildJsonPayload(device_id, patient_id, readings, n)` → ArduinoJson string with `device_id, patient_id, timestamp, results{marker:{label,raw{r,g,b,c}}}, synced:false`.

**GPIO:** none.  
**Lib:** `bblanchon/ArduinoJson@^7.4.2`.  
**Test:** Send `j` — prints dummy JSON without touching hardware. Or `s` — prints real scan JSON. Validate at `https://jsonlint.com`.

```json
{"device_id":"VeloxDx-001","patient_id":"PATIENT_DEMO_001","timestamp":123,"results":{"protein":{"label":"++","raw":{"r":140,"g":100,"b":80,"c":400}}},"synced":false}
```

```
One-line: send `j` — prints a valid JSON payload with synced:false and raw RGB per marker.
```

Replace `timestamp` with NTP epoch (`configTime()` + `time(nullptr)`) or DS3231 RTC for production.

### Stage 7 — Connectivity + store-and-forward

**What:** `trySendJson()` POSTs to `ENDPOINT_URL` via WiFi (`HTTPClient`) or SIM800L (`TinyGSM`). On failure, writes `/ve_<millis>.json` to SD. `retryUnsyncedFromSD()` every 15 min retries unsynced files, deletes on success (archives `.synced`).

**GPIO:** SD 23/19/18/15; SIM800 16/17 if enabled.  
**Lib:** `vshymanskyy/TinyGSM@^0.12.0` (SIM path) + built-in `SD`, `WiFi`, `HTTPClient`.  
**SD format:** FAT32, 4–32GB.

**Test (WiFi):**
1. Set `WIFI_SSID/PASS` + `ENDPOINT_URL` to `http://httpbin.org/post` or your server.
2. Send `s` with WiFi reachable → Serial shows `[HTTP] POST ... -> 200` and no SD file.
3. Disconnect WiFi (wrong SSID or power off AP), send `s` → Serial shows `[SD] stored /ve_XXXX.json`.
4. Reconnect WiFi, send `t` (force retry) → file retried, then removed/renamed to `.synced`.

**Test (SIM800L):** Set `USE_TINYGSM 1`, wire SIM800L 2A supply, set APN in modem init, keep SD inserted. Same `s`/`t` flow — POST via AT+HTTP. Monitor with `SerialAT` debug.

```
One-line: with bad WiFi send `s` → SD file created; fix WiFi and send `t` → file POSTed and archived.
```

Inspect SD on PC: `ve_*.json` must be valid JSON, `ve_*.json.synced` after success. List with `pio device monitor` or pull SD.

---

## Serial Command Reference

| Key | Action | Stage |
|-----|--------|-------|
| `r` | Single LED-timed read + classify | 1,2,5 |
| `n` | Move one pad forward | 3 |
| `s` | Full scan N pads + classify + JSON + POST/SD | 4–7 |
| `j` | Dummy JSON (no hardware) | 6 |
| `t` | Force retry unsynced SD files | 7 |
| `h` | Home stepper (pos 0) | 3 |

---

## Troubleshooting

- **Sensor not found:** `Wire.begin(21,22); tcs.begin()` — try `Wire.setClock(100000)`, check 0x29 with `pio run --target upload` + I2C scanner. Some TCS34725 clones need 3.3V only.
- **Readings 65535 / saturated:** Reduce `TCS34725_GAIN_4X` → `_1X` or lower integration time; or move LED farther / add diffuser.
- **Stepper buzz, no move:** 5V rail droop — power ULN2003 from separate 5V 1A supply, common GND. Check coil order 26-25-33-32.
- **SD init failed:** Reformat FAT32, try CS 5 or 15, shorten wires <10cm, add 10k pull-up on CS. Some modules need `SD.begin(CS, SPI, 4000000)`.
- **HTTP POST fails:** Check endpoint reachable from your network (`curl -X POST -d @payload.json $URL`). For HTTPS, use `http.begin(client, url)` with `WiFiClientSecure` + `setInsecure()`.
- **SIM800L no network:** Needs 3.8V @ 2A peak — ESP 3.3V pin insufficient. Add APN: `modem.gprsConnect(apn, user, pass)`.

## Next steps for production

- Add NTP (`configTime`) or DS3231 RTC for real ISO8601 timestamps.
- Per-analyte calibration tables + white-balance (clear-normalized + black/white reference on device).
- Low-power / battery: gate LED and sensor VCC, stepper sleep (`stepper.disableOutputs()`), ESP deep sleep between tests.
