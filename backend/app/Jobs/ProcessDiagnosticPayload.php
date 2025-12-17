<?php

namespace App\Jobs;

use App\Models\DiagnosticRecord;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\QueryException;

class ProcessDiagnosticPayload implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    // Retry up to 3 attempts with exponential backoff: 10s, 60s, 180s
    public int $tries = 3;

    /**
     * Backoff in seconds per attempt (Laravel 11 respects array or method).
     * First retry ~10s, second ~60s, third ~180s.
     */
    public function backoff(): array
    {
        return [10, 60, 180];
    }

    public function __construct(
        public array $payload // single record: device_id, patient_id, timestamp, markers, lga?, synced?
    ) {}

    // For queue uniqueness you could add ShouldBeUnique interface, keyed on device+patient+ts.

    public function handle(): void
    {
        $data = $this->payload;

        // Normalize timestamp: ESP32 may send "Y-m-d H:i:s" without TZ — interpret as UTC/app TZ
        $ts = $data['timestamp'];
        // Let Eloquent cast handle string -> Carbon, but ensure valid
        try {
            $ts = \Carbon\Carbon::parse($ts)->toDateTimeString();
        } catch (\Throwable $e) {
            Log::warning('ProcessDiagnosticPayload: invalid timestamp', ['payload' => $data, 'err' => $e->getMessage()]);
            throw $e; // will retry then fail to failed_jobs
        }

        // Normalize markers: ensure associative array of label => value strings
        $markers = $data['markers'] ?? [];
        if (!is_array($markers)) $markers = [];
        // Trim values, enforce string
        $markers = collect($markers)->mapWithKeys(fn($v, $k) => [trim((string)$k) => trim((string)$v)])->toArray();

        $lga = $data['lga'] ?? $data['clinic_lga'] ?? $data['clinic_location'] ?? null;
        // If device has canonical LGA, you could fallback to devices.lga here.

        // Idempotent insert: unique (device_id, patient_id, timestamp) — use updateOrCreate / firstOrCreate.
        // Safe to retry: if job fails after DB write but before ack, re-run is a no-op (or update).
        try {
            DiagnosticRecord::updateOrCreate(
                [
                    'device_id' => $data['device_id'],
                    'patient_id' => $data['patient_id'],
                    'timestamp' => $ts,
                ],
                [
                    'markers' => $markers,
                    'lga' => $lga,
                    'clinic_location' => $data['clinic_location'] ?? $lga,
                    'synced' => (bool)($data['synced'] ?? false),
                    'raw_payload' => $data, // audit trail
                ]
            );
        } catch (QueryException $e) {
            // Race: two workers insert same unique key simultaneously -> 1062 duplicate.
            // Treat as success (idempotent) — fetch existing row and update if needed.
            if ($e->getCode() === '23000' || str_contains($e->getMessage(), 'uniq_device_patient_ts')) {
                Log::info('ProcessDiagnosticPayload: duplicate suppressed (race)', ['payload' => $data]);
                // Optionally ensure row exists with latest markers (upsert retry)
                DiagnosticRecord::where([
                    'device_id' => $data['device_id'],
                    'patient_id' => $data['patient_id'],
                    'timestamp' => $ts,
                ])->update([
                    'markers' => json_encode($markers),
                    'lga' => $lga,
                    'raw_payload' => json_encode($data),
                    'updated_at' => now(),
                ]);
                return;
            }
            throw $e;
        }

        Log::info('ProcessDiagnosticPayload: stored', ['device' => $data['device_id'], 'patient' => $data['patient_id'], 'ts' => $ts]);
    }

    public function failed(\Throwable $exception): void
    {
        // Called after all retries exhausted — job already in failed_jobs.
        // Extra admin-visible logging here (also visible via `php artisan queue:failed`).
        Log::error('ProcessDiagnosticPayload: final failure after 3 attempts', [
            'payload' => $this->payload,
            'exception' => $exception->getMessage(),
        ]);
    }
}
