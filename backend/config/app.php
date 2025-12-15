<?php
// Minimal app config excerpt — include device fallback for local dev
return [
    'name' => env('APP_NAME', 'VeloxDx'),
    'env' => env('APP_ENV', 'production'),
    'debug' => (bool) env('APP_DEBUG', false),
    'url' => env('APP_URL', 'http://localhost'),
    'timezone' => env('APP_TIMEZONE', 'Africa/Lagos'),
    'key' => env('APP_KEY'),
    'cipher' => 'AES-256-CBC',
    // Optional: allow a single global key in local dev bypassing devices table
    'device_fallback_key' => env('DEVICE_API_KEY_FALLBACK', null),
];
