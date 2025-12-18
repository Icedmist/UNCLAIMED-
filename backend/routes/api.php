<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DiagnosticController;
use App\Http\Middleware\DeviceApiKeyAuth;

// Device-facing POST: per-device API key (X-Device-Key or Bearer)
Route::post('/diagnostics', [DiagnosticController::class, 'store'])
    ->middleware(DeviceApiKeyAuth::class);

// Dashboard GET: protect as you see fit (session auth, Sanctum, or signed). Open for demo.
Route::get('/diagnostics', [DiagnosticController::class, 'index']);

// Admin failures list — gate in production (e.g. ->middleware('auth')->can('view-failures'))
Route::get('/failures', [DiagnosticController::class, 'failures']);
Route::post('/failures/{id}/retry', [DiagnosticController::class, 'retryFailed']);

// Health
Route::get('/health', fn() => response()->json(['ok' => true, 'time' => now()->toIso8601String()]));
