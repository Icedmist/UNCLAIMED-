<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('diagnostic_records', function (Blueprint $table) {
            $table->id();
            $table->string('device_id', 64)->index();
            $table->string('patient_id', 64)->index();
            // ESP32 sends "2026-08-23 16:30:00" — store as DATETIME (UTC, app timezone Africa/Lagos)
            $table->dateTime('timestamp')->index();
            // Dynamic markers: {"creatinine":"1.2 mg/dL","protein":"Positive (++)",...}
            $table->json('markers');
            // Clinic location / L.G.A. — nullable, filterable for dashboard
            $table->string('lga', 128)->nullable()->index();
            $table->string('clinic_location', 255)->nullable();
            $table->boolean('synced')->default(false);
            $table->json('raw_payload')->nullable();
            $table->timestamps();

            // Idempotency: retried syncs with same device+patient+timestamp do not duplicate
            $table->unique(['device_id', 'patient_id', 'timestamp'], 'uniq_device_patient_ts');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('diagnostic_records');
    }
};
