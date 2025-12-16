<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

class Device extends Model
{
    protected $fillable = ['device_id', 'api_key_hash', 'lga', 'clinic_name', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];

    // Store hash of raw key; verify with hash_equals or Hash::check depending on algo
    public static function hashKey(string $raw): string
    {
        // Use sha256 hex for simple per-device key (no bcrypt cost on ESP). Store hashed.
        return hash('sha256', $raw);
    }

    public function verifyKey(string $raw): bool
    {
        return hash_equals($this->api_key_hash, static::hashKey($raw));
    }

    // Convenience for seeder: Device::createWithKey('VELOX_GMB_01', 'secret-key', 'Banjul')
    public static function createWithKey(string $deviceId, string $rawKey, ?string $lga = null): static
    {
        return static::create([
            'device_id' => $deviceId,
            'api_key_hash' => static::hashKey($rawKey),
            'lga' => $lga,
            'is_active' => true,
        ]);
    }
}
