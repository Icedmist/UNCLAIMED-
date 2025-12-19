<?php

// Smoke test for queue + idempotency without needing a full Laravel boot if you lack DB.
// Run with: php artisan test --filter DiagnosticsApi

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\Device;
use Illuminate\Support\Facades\Queue;
use App\Jobs\ProcessDiagnosticPayload;

class DiagnosticsApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_post_dispatches_job(): void
    {
        Queue::fake();
        $raw = 'test-key-123';
        Device::createWithKey('VELOX_GMB_01', $raw, 'Banjul');

        $payload = [
            'device_id' => 'VELOX_GMB_01',
            'patient_id' => 'PT-9042',
            'timestamp' => '2026-08-23 16:30:00',
            'markers' => ['creatinine' => '1.2 mg/dL', 'protein' => 'Positive (++)'],
            'synced' => false,
            'lga' => 'Banjul',
        ];

        $this->withHeader('X-Device-Key', $raw)
            ->postJson('/api/diagnostics', $payload)
            ->assertStatus(202);

        Queue::assertPushed(ProcessDiagnosticPayload::class, 1);
    }

    public function test_batch_post(): void
    {
        Queue::fake();
        $raw = 'test-key-123';
        Device::createWithKey('VELOX_GMB_01', $raw);

        $batch = [
            ['device_id'=>'VELOX_GMB_01','patient_id'=>'PT-1','timestamp'=>'2026-08-23 10:00:00','markers'=>['bilirubin'=>'Normal']],
            ['device_id'=>'VELOX_GMB_01','patient_id'=>'PT-2','timestamp'=>'2026-08-23 11:00:00','markers'=>['protein'=>'Trace']],
        ];

        $this->withHeader('X-Device-Key', $raw)
            ->postJson('/api/diagnostics', $batch)
            ->assertStatus(202);

        Queue::assertPushed(ProcessDiagnosticPayload::class, 2);
    }

    public function test_idempotent_job(): void
    {
        $payload = ['device_id'=>'VELOX_GMB_01','patient_id'=>'PT-9042','timestamp'=>'2026-08-23 16:30:00','markers'=>['protein'=>'Positive (++)'],'lga'=>'Banjul'];
        (new ProcessDiagnosticPayload($payload))->handle();
        (new ProcessDiagnosticPayload($payload))->handle(); // retry — must not duplicate
        $this->assertDatabaseCount('diagnostic_records', 1);
    }
}
