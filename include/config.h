#pragma once
#include <Arduino.h>

// ============================================================
// VeloxDx Hardware Configuration - ESP32-WROOM-32 DevKit v1
// ============================================================
// Change these only if you rewired the prototype.

// --- I2C: TCS34725 ---
static const uint8_t PIN_I2C_SDA = 21;  // Default SDA
static const uint8_t PIN_I2C_SCL = 22;  // Default SCL

// --- High-CRI White LED (via NPN/ MOSFET, HIGH = ON) ---
static const uint8_t PIN_LED = 4;

// --- 28BYJ-48 + ULN2003 (4-wire half-step) ---
// ULN2003 IN1..IN4 -> ESP32 GPIOs
static const uint8_t PIN_STEP_IN1 = 26;
static const uint8_t PIN_STEP_IN2 = 25;
static const uint8_t PIN_STEP_IN3 = 33;
static const uint8_t PIN_STEP_IN4 = 32;

// --- MicroSD (VSPI) ---
static const uint8_t PIN_SD_MOSI = 23; // VSPI MOSI
static const uint8_t PIN_SD_MISO = 19; // VSPI MISO
static const uint8_t PIN_SD_SCK  = 18; // VSPI SCK
static const uint8_t PIN_SD_CS   = 15; // Chip Select (any free GPIO)

// --- SIM800L (UART2) ---
// Use HardwareSerial(2). If you use WiFi only, leave unconnected.
static const uint8_t PIN_SIM_TX = 17; // ESP32 TX2 -> SIM800 RX
static const uint8_t PIN_SIM_RX = 16; // ESP32 RX2 -> SIM800 TX
static const long    SIM_BAUD   = 115200;

// --- Stepper geometry ---
static const int STEPS_PER_REV = 2048;     // Full-step mode (half-step = 4096)
static const int STEPS_PER_PAD = 512;      // ~45 degrees; tune to your strip spacing
static const int NUM_PADS = 10;            // Standard 10-parameter strip (adjust 8..11)
static const float STEPPER_MAX_SPEED = 800.0f;
static const float STEPPER_ACCEL     = 400.0f;

// --- Sensor ---
static const uint16_t LED_WARMUP_MS = 120; // LED on -> sensor stable

// --- Timekeeping (NTP) ---
static const char* NTP_SERVER = "pool.ntp.org";
static const long  GMT_OFFSET_SEC = 3600;        // UTC+1 (West Africa Time / WAT)
static const int   DAYLIGHT_OFFSET_SEC = 0;

// --- Connectivity ---
static const char* WIFI_SSID = "YOUR_SSID";
static const char* WIFI_PASS = "YOUR_PASSWORD";
static const char* ENDPOINT_URL = "http://192.168.1.100:8000/api/diagnostics";
// Set to true to use SIM800L/TinyGSM instead of WiFi for HTTP POST
#define USE_TINYGSM 0

// --- Store-and-forward ---
static const unsigned long RETRY_INTERVAL_MS = 15UL * 60UL * 1000UL; // 15 minutes

// --- Device identity & Authentication ---
static const char* DEVICE_ID = "VELOX_GMB_01";
static const char* DEVICE_API_KEY = "velox-gmb-01-secret-CHANGE_ME";

// --- Calibration : neutral placeholder --- 
// Replace with your chemistry-specific table. Each entry is closest RGB match.
struct CalEntry {
  uint16_t r, g, b;
  const char* label; // "Negative" | "Trace" | "+" | "++" | "+++"
};
