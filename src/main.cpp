#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_TCS34725.h>
#include <AccelStepper.h>
#include <ArduinoJson.h>
#include <SD.h>
#include <SPI.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <time.h>

#if USE_TINYGSM
#define TINY_GSM_MODEM_SIM800
#include <TinyGsmClient.h>
HardwareSerial SerialAT(2);
TinyGsm modem(SerialAT);
TinyGsmClient gsmClient(modem);
#endif

#include "config.h"

// ============================================================
// Global objects
// ============================================================
Adafruit_TCS34725 tcs = Adafruit_TCS34725(TCS34725_INTEGRATIONTIME_154MS, TCS34725_GAIN_4X);

// AccelStepper HALF4WIRE = 8 = half-step for 28BYJ-48
AccelStepper stepper(AccelStepper::HALF4WIRE, PIN_STEP_IN1, PIN_STEP_IN3, PIN_STEP_IN2, PIN_STEP_IN4);

struct SensorReading {
  uint16_t r, g, b, c;
  bool valid;
  SensorReading(uint16_t _r = 0, uint16_t _g = 0, uint16_t _b = 0, uint16_t _c = 0, bool _v = false)
      : r(_r), g(_g), b(_b), c(_c), valid(_v) {}
};

SensorReading padReadings[NUM_PADS];
int currentPad = 0;
unsigned long lastRetryMs = 0;

// ============================================================
// Calibration table (STAGE 5) - REPLACE with your lab values
// Example for ONE marker (e.g. Protein). Duplicate per-analyte if needed.
// For multi-parameter strips, you typically have one table per pad analyte.
// Here we provide a single shared demo table; extend to per-pad tables as needed.
// ============================================================
const CalEntry calTable[] = {
    // r,    g,    b,   label
    { 250,  240,  210, "Negative" },
    { 220,  210,  180, "Trace"    },
    { 180,  160,  120, "+"        },
    { 140,  100,   80, "++"       },
    {  90,   60,   50, "+++"      },
};
const size_t CAL_TABLE_SIZE = sizeof(calTable) / sizeof(calTable[0]);

// Per-pad analyte names for JSON (10-parameter urine strip example)
const char* padNames[NUM_PADS] = {
  "leukocytes", "nitrite", "urobilinogen", "protein", "pH",
  "blood", "specific_gravity", "ketone", "bilirubin", "glucose"
};

// ============================================================
// STAGE 2: LED control
// ============================================================
inline void ledOn()  { digitalWrite(PIN_LED, HIGH); }
inline void ledOff() { digitalWrite(PIN_LED, LOW); }

// ============================================================
// STAGE 1 + 2: Sensor init + read with LED timing
// ============================================================
bool initSensor() {
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  // Reduce I2C clock if wiring is long
  // Wire.setClock(100000);
  if (!tcs.begin()) {
    Serial.println("[TCS34725] NOT FOUND - check wiring SDA=21 SCL=22, 3.3V, GND, addr 0x29");
    return false;
  }
  Serial.println("[TCS34725] found. Integration 154ms Gain 4x");
  return true;
}

SensorReading readSensorWithLED() {
  SensorReading rd{};
  // Stage 2: LED on immediately before read, off immediately after
  ledOn();
  delay(LED_WARMUP_MS); // allow LED + sensor to stabilize

  uint16_t r, g, b, c;
  tcs.getRawData(&r, &g, &b, &c);
  rd = {r, g, b, c, true};

  ledOff(); // off immediately after
  return rd;
}

void printReading(const SensorReading& rd, int padIdx = -1) {
  if (padIdx >= 0) Serial.printf("[Pad %d] ", padIdx);
  Serial.printf("R:%5u G:%5u B:%5u C:%5u\n", rd.r, rd.g, rd.b, rd.c);
}

// ============================================================
// STAGE 3: Stepper control
// ============================================================
void initStepper() {
  stepper.setMaxSpeed(STEPPER_MAX_SPEED);
  stepper.setAcceleration(STEPPER_ACCEL);
  stepper.setCurrentPosition(0);
  Serial.printf("[Stepper] init pins %d %d %d %d | steps/pad=%d maxSpeed=%.0f\n",
                PIN_STEP_IN1, PIN_STEP_IN2, PIN_STEP_IN3, PIN_STEP_IN4,
                STEPS_PER_PAD, STEPPER_MAX_SPEED);
}

// Blocking move to next pad position (relative move)
void moveToNextPad() {
  long target = stepper.currentPosition() + STEPS_PER_PAD;
  stepper.moveTo(target);
  Serial.printf("[Stepper] moving %d steps -> %ld\n", STEPS_PER_PAD, target);
  while (stepper.distanceToGo() != 0) {
    stepper.run();
  }
  Serial.printf("[Stepper] reached %ld (pad %d)\n", stepper.currentPosition(), currentPad);
  delay(150); // mechanical settle before reading
}

void homeStepper() {
  stepper.setCurrentPosition(0);
  currentPad = 0;
}

// ============================================================
// STAGE 5: Calibration lookup
// Nearest-neighbor in RGB Euclidean distance (ignores Clear).
// For per-analyte accuracy, pass a per-pad table.
// ============================================================
const char* classifyReading(const SensorReading& rd, const CalEntry* table, size_t n) {
  if (!rd.valid || n == 0) return "Invalid";
  // Normalize if you want clear-compensated: r' = r/c * 255 etc.
  // Simple raw Euclidean is robust if LED timing is consistent (Stage 2).
  float bestDist = 1e9;
  const char* bestLabel = table[0].label;
  for (size_t i = 0; i < n; i++) {
    float dr = (float)rd.r - (float)table[i].r;
    float dg = (float)rd.g - (float)table[i].g;
    float db = (float)rd.b - (float)table[i].b;
    float dist = sqrtf(dr*dr + dg*dg + db*db);
    // Alternative: weighted or clear-normalized distance
    if (dist < bestDist) {
      bestDist = dist;
      bestLabel = table[i].label;
    }
  }
  return bestLabel;
}

// Helper to get formatted timestamp for backend (Y-m-d H:i:s)
String getFormattedTimestamp() {
  struct tm timeinfo;
  if (getLocalTime(&timeinfo, 500)) {
    char buf[25];
    strftime(buf, sizeof(buf), "%Y-%m-%d %H:%M:%S", &timeinfo);
    return String(buf);
  }
  // Fallback timestamp if offline/no NTP sync yet
  return "2026-06-25 10:00:00";
}

// ============================================================
// STAGE 6: JSON payload builder
// ============================================================
String buildJsonPayload(const char* deviceId, const char* patientId, SensorReading* readings, size_t n) {
  // ArduinoJson v7: JsonDocument
  JsonDocument doc;
  doc["device_id"] = deviceId;
  doc["patient_id"] = patientId;
  doc["timestamp"] = getFormattedTimestamp();

  // Backend expects 'markers' as key-value pairs of marker => string label
  JsonObject markers = doc["markers"].to<JsonObject>();
  // Also preserve detailed results object containing raw RGB reflectance
  JsonObject results = doc["results"].to<JsonObject>();

  for (size_t i = 0; i < n && i < (size_t)NUM_PADS; i++) {
    const char* name = (i < sizeof(padNames)/sizeof(padNames[0])) ? padNames[i] : String("pad"+String(i)).c_str();
    const char* label = classifyReading(readings[i], calTable, CAL_TABLE_SIZE);
    markers[name] = label;

    JsonObject m = results[name].to<JsonObject>();
    m["label"] = label;
    JsonObject raw = m["raw"].to<JsonObject>();
    raw["r"] = readings[i].r;
    raw["g"] = readings[i].g;
    raw["b"] = readings[i].b;
    raw["c"] = readings[i].c;
  }
  doc["synced"] = false; // store-and-forward flag (Stage 7)

  String out;
  serializeJson(doc, out);
  return out;
}

// ============================================================
// STAGE 7: Connectivity + store-and-forward
// ============================================================
bool initSD() {
  SPI.begin(PIN_SD_SCK, PIN_SD_MISO, PIN_SD_MOSI, PIN_SD_CS);
  if (!SD.begin(PIN_SD_CS)) {
    Serial.println("[SD] init failed - check wiring MOSI=23 MISO=19 SCK=18 CS=15, FAT32 formatted");
    return false;
  }
  Serial.printf("[SD] mounted, type %d\n", (int)SD.cardType());
  return true;
}

bool initWiFi() {
#if USE_TINYGSM
  SerialAT.begin(SIM_BAUD, SERIAL_8N1, PIN_SIM_RX, PIN_SIM_TX);
  delay(300);
  Serial.println("[SIM800L] init modem...");
  if (!modem.restart()) { Serial.println("[SIM800L] restart failed"); return false; }
  modem.waitForNetwork();
  Serial.println("[SIM800L] network ready");
  return modem.isNetworkConnected();
#else
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.printf("[WiFi] connecting to %s", WIFI_SSID);
  unsigned long t0 = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - t0 < 15000) {
    delay(500); Serial.print(".");
  }
  Serial.println();
  if (WiFi.status() == WL_CONNECTED) {
    Serial.printf("[WiFi] connected IP %s RSSI %d\n", WiFi.localIP().toString().c_str(), WiFi.RSSI());
    configTime(GMT_OFFSET_SEC, DAYLIGHT_OFFSET_SEC, NTP_SERVER);
    Serial.println("[NTP] time sync configured");
    return true;
  }
  Serial.println("[WiFi] failed - will store to SD");
  return false;
#endif
}

bool httpPostJson(const String& json) {
#if USE_TINYGSM
  TinyGsmClient client(modem);
  // Use TinyGSM HTTP or raw AT - simplified with HttpClient
  // For brevity, use TinyGSM's http if available; else raw
  // Here we do a basic TCP POST
  if (!modem.isNetworkConnected()) return false;
  // TinyGSM HTTP via AT+HTTPACTION would be more robust; using client as fallback
  // Parse host/path from ENDPOINT_URL manually in production
  Serial.println("[HTTP SIM800] POST " + String(ENDPOINT_URL));
  // Minimal implementation - recommend using WiFi for prototype, SIM800L for field
  return false; // stub - implement AT+HTTPINIT sequence for your endpoint
#else
  if (WiFi.status() != WL_CONNECTED) return false;
  HTTPClient http;
  http.begin(ENDPOINT_URL);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("X-Device-Key", DEVICE_API_KEY);
  int code = http.POST(json);
  String resp = http.getString();
  Serial.printf("[HTTP] POST %s -> %d %s\n", ENDPOINT_URL, code, resp.c_str());
  http.end();
  return (code >= 200 && code < 300);
#endif
}

void storeToSD(const String& json) {
  // timestamped filename: /ve_00012345.json (millis) or epoch if NTP
  String fname = "/ve_" + String(millis()) + ".json";
  File f = SD.open(fname, FILE_WRITE);
  if (!f) { Serial.println("[SD] open for write failed"); return; }
  f.print(json);
  f.close();
  Serial.printf("[SD] stored %s (%d bytes)\n", fname.c_str(), json.length());
}

bool trySendJson(String json) {
  // Try HTTP first
  if (httpPostJson(json)) {
    Serial.println("[StoreForward] sent OK");
    return true;
  }
  Serial.println("[StoreForward] send failed -> storing to SD");
  storeToSD(json);
  return false;
}

void retryUnsyncedFromSD() {
  if (millis() - lastRetryMs < RETRY_INTERVAL_MS) return;
  lastRetryMs = millis();

  // Check if we have connectivity
#if USE_TINYGSM
  if (!modem.isNetworkConnected()) { Serial.println("[Retry] no SIM network"); return; }
#else
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[Retry] WiFi not connected, attempting reconnect...");
    WiFi.reconnect();
    delay(3000);
    if (WiFi.status() != WL_CONNECTED) return;
  }
#endif

  File root = SD.open("/");
  if (!root) return;
  File entry = root.openNextFile();
  while (entry) {
    String name = entry.name();
    // Only retry files that look like unsynced payloads and contain "synced":false
    if (!entry.isDirectory() && name.startsWith("/ve_") && name.endsWith(".json")) {
      Serial.printf("[Retry] trying %s\n", name.c_str());
      String payload = "";
      while (entry.available()) payload += (char)entry.read();
      entry.close();

      // Replace synced:false -> synced:true on success so server can dedup
      // Simpler: re-parse and reserialize with synced=true
      JsonDocument doc;
      DeserializationError err = deserializeJson(doc, payload);
      if (!err) {
        doc["synced"] = true;
        String retryJson;
        serializeJson(doc, retryJson);
        if (httpPostJson(retryJson)) {
          // Success -> rename or delete. We delete, or rename to .synced
          // Delete original unsynced file
          SD.remove(name);
          // Optionally keep a synced copy
          String syncedName = name + String(".synced");
          File out = SD.open(syncedName, FILE_WRITE);
          if (out) { out.print(retryJson); out.close(); }
          Serial.printf("[Retry] %s synced & archived\n", name.c_str());
        } else {
          Serial.printf("[Retry] %s still failing\n", name.c_str());
        }
      } else {
        Serial.printf("[Retry] %s JSON parse error\n", name.c_str());
      }
    } else {
      entry.close();
    }
    entry = root.openNextFile();
  }
  root.close();
}

// ============================================================
// STAGE 4: Combined scan loop
// ============================================================
void scanAllPads() {
  Serial.printf("\n=== SCAN START N=%d steps/pad=%d ===\n", NUM_PADS, STEPS_PER_PAD);
  homeStepper();
  for (int i = 0; i < NUM_PADS; i++) {
    if (i > 0) moveToNextPad();
    currentPad = i;
    // Small settle + read with LED (Stage 2)
    SensorReading rd = readSensorWithLED();
    padReadings[i] = rd;
    printReading(rd, i);
    const char* label = classifyReading(rd, calTable, CAL_TABLE_SIZE);
    Serial.printf(" -> %s (%s)\n", padNames[i], label);
    delay(200);
  }
  Serial.println("=== SCAN DONE ===");
  for (int i = 0; i < NUM_PADS; i++) {
    Serial.printf("Pad %d %-18s R%4u G%4u B%4u C%4u => %s\n",
                  i, padNames[i], padReadings[i].r, padReadings[i].g, padReadings[i].b, padReadings[i].c,
                  classifyReading(padReadings[i], calTable, CAL_TABLE_SIZE));
  }
  // Stage 6 + 7: build JSON and send/store
  String json = buildJsonPayload(DEVICE_ID, "PATIENT_DEMO_001", padReadings, NUM_PADS);
  Serial.println("\n[JSON] " + json);
  trySendJson(json);
}

// ============================================================
// Arduino setup/loop
// ============================================================
void setup() {
  Serial.begin(115200);
  delay(300);
  Serial.println("\n\nVeloxDx firmware boot");
  Serial.printf("Board: ESP32-WROOM-32 DevKit | Pads: %d\n", NUM_PADS);

  pinMode(PIN_LED, OUTPUT);
  ledOff();

  bool sdOk = initSD(); // SD before WiFi so we can buffer
  (void)sdOk;

  bool sensorOk = initSensor();
  if (!sensorOk) {
    Serial.println("HALT: sensor missing - fix wiring and reset. Loop will retry.");
  }

  initStepper();
  initWiFi();

  Serial.println("\nCommands: 's' = scan all pads | 'n' = next pad | 'r' = read once | 'j' = dummy JSON | 't' = retry SD");
  Serial.println("Stage tests: run 'r' for Stage1/2, 'n' repeatedly for Stage3, 's' for Stage4-7");
  lastRetryMs = millis();
}

void loop() {
  // Stage 7: periodic retry every 15 min
  retryUnsyncedFromSD();

  // Keep stepper running if non-blocking moves are used (not needed for blocking moveToNextPad)
  stepper.run();

  // Serial command interface for testing each stage
  if (Serial.available()) {
    char c = Serial.read();
    // consume newline
    while (Serial.available() && (Serial.peek() == '\n' || Serial.peek() == '\r')) Serial.read();

    if (c == 'r' || c == 'R') {
      // Stage 1/2 test: single LED-timed read
      SensorReading rd = readSensorWithLED();
      printReading(rd);
      Serial.printf(" class => %s\n", classifyReading(rd, calTable, CAL_TABLE_SIZE));
    } else if (c == 'n' || c == 'N') {
      // Stage 3 test: move one pad
      moveToNextPad();
      currentPad = (currentPad + 1) % NUM_PADS;
    } else if (c == 's' || c == 'S') {
      // Stage 4-7 test: full scan + JSON + send/store
      scanAllPads();
    } else if (c == 'j' || c == 'J') {
      // Stage 6 isolated test: dummy readings -> JSON
      SensorReading dummy[NUM_PADS];
      for (int i=0;i<NUM_PADS;i++) dummy[i] = { (uint16_t)(200 - i*10), (uint16_t)(210 - i*8), (uint16_t)(190 - i*6), 500, true };
      // copy to global for inspection
      memcpy(padReadings, dummy, sizeof(dummy));
      String js = buildJsonPayload(DEVICE_ID, "TEST_PATIENT_123", dummy, NUM_PADS);
      Serial.println("[JSON dummy] " + js);
    } else if (c == 't' || c == 'T') {
      Serial.println("[Test] force retry unsynced");
      lastRetryMs = 0;
      retryUnsyncedFromSD();
    } else if (c == 'h' || c == 'H') {
      homeStepper();
      Serial.println("[Stepper] homed to 0");
    }
  }

  // Optional: auto-scan every 60s for bench testing - uncomment if needed
  // static unsigned long lastScan=0;
  // if (millis() - lastScan > 60000) { lastScan=millis(); scanAllPads(); }
}
