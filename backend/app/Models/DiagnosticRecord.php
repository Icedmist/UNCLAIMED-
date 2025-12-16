<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DiagnosticRecord extends Model
{
    protected $fillable = [
        'device_id',
        'patient_id',
        'timestamp',
        'markers',
        'lga',
        'clinic_location',
        'synced',
        'raw_payload',
    ];

    protected $casts = [
        'timestamp' => 'datetime',
        'markers' => 'array',
        'raw_payload' => 'array',
        'synced' => 'boolean',
    ];

    // Scope helpers for GET /api/diagnostics filters
    public function scopeForDevice($q, ?string $deviceId)
    {
        return $deviceId ? $q->where('device_id', $deviceId) : $q;
    }

    public function scopeForLga($q, ?string $lga)
    {
        return $lga ? $q->where('lga', $lga) : $q;
    }

    public function scopeDateRange($q, ?string $from, ?string $to)
    {
        if ($from) $q->where('timestamp', '>=', $from);
        if ($to) $q->where('timestamp', '<=', $to);
        return $q;
    }
}
