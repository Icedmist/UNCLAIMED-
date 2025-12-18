<?php

namespace App\Http\Middleware;

use App\Models\Device;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class DeviceApiKeyAuth
{
    public function handle(Request $request, Closure $next): Response
    {
        // Accept X-Device-Key: <raw> or Authorization: Bearer <raw>
        $key = $request->header('X-Device-Key')
            ?? $request->header('X-API-Key')
            ?? (str_starts_with($request->header('Authorization', ''), 'Bearer ')
                ? substr($request->header('Authorization'), 7)
                : null);

        if (!$key) {
            return response()->json(['message' => 'Missing device API key (X-Device-Key or Bearer)'], 401);
        }

        // Optional global fallback for local dev (set DEVICE_API_KEY_FALLBACK in .env)
        $fallback = config('app.device_fallback_key');
        if ($fallback && hash_equals($fallback, $key)) {
            return $next($request);
        }

        // Lookup by hashing the provided raw key (constant-time)
        $hash = Device::hashKey($key);
        $device = Device::where('api_key_hash', $hash)->where('is_active', true)->first();

        if (!$device) {
            // Also support direct device_id header fallback for header-based routing
            // Try header X-Device-Id + key pair as alternative
            return response()->json(['message' => 'Invalid device API key'], 401);
        }

        // Attach device model to request for controller use (e.g. enforce device_id matches)
        $request->attributes->set('device', $device);

        return $next($request);
    }
}
