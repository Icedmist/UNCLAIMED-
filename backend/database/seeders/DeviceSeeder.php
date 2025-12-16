<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Device;

class DeviceSeeder extends Seeder
{
    public function run(): void
    {
        // Seed per-device API keys for clinics. Print raw keys once — store only hash.
        $devices = [
            ['VELOX_GMB_01', 'velox-gmb-01-secret-CHANGE_ME', 'Banjul'],
            ['VELOX_GMB_02', 'velox-gmb-02-secret-CHANGE_ME', 'Kanifing'],
            ['VELOX_SEN_01', 'velox-sen-01-secret-CHANGE_ME', 'Dakar'],
        ];

        foreach ($devices as [$id, $raw, $lga]) {
            Device::updateOrCreate(
                ['device_id' => $id],
                ['api_key_hash' => Device::hashKey($raw), 'lga' => $lga, 'is_active' => true]
            );
            $this->command?->info("Seeded $id key=$raw (store securely, only hash in DB)");
        }
    }
}
