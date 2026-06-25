<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Jobs\ProcessDiagnosticPayload;
use App\Models\DiagnosticRecord;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DiagnosticController extends Controller
{
    /**
     * POST /api/diagnostics
     * Body: single object or array (batch). Each: device_id, patient_id, timestamp, markers, synced?, lga?
     * Validates shape, then dispatches ProcessDiagnosticPayload per record (async).
     */
    public function store(Request $request)
    {
        $input = $request->json()->all();

        // Support batch: if top-level is a numeric array, validate each entry.
        $isBatch = isset($input[0]) && is_array($input[0]);
        $records = $isBatch ? $input : [$input];

        // Also handle { "data": [...] } envelope from some firmware builds
        if (!$isBatch && isset($input['data']) && is_array($input['data'])) {
            $records = isset($input['data'][0]) ? $input['data'] : [$input['data']];
            $isBatch = true;
        }

        $rules = [
            'device_id' => 'required|string|max:64',
            'patient_id' => 'required|string|max:64',
            'timestamp' => 'required|date_format:Y-m-d H:i:s',
            'markers' => 'required|array',
            'markers.*' => 'required|string|max:255',
            'synced' => 'sometimes|boolean',
            'lga' => 'sometimes|nullable|string|max:128',
            'clinic_location' => 'sometimes|nullable|string|max:255',
            // also accept clinic_lga alias
            'clinic_lga' => 'sometimes|nullable|string|max:128',
        ];

        $errors = [];
        foreach ($records as $idx => $rec) {
            // Normalization for firmware builds sending results dictionary { marker: { label, raw } }
            if (!isset($rec['markers']) && isset($rec['results']) && is_array($rec['results'])) {
                $extracted = [];
                foreach ($rec['results'] as $marker => $val) {
                    if (is_array($val) && isset($val['label'])) {
                        $extracted[$marker] = (string)$val['label'];
                    } elseif (is_string($val)) {
                        $extracted[$marker] = $val;
                    }
                }
                $rec['markers'] = $extracted;
            }

            // Normalize timestamp if provided as epoch timestamp or ISO 8601
            if (isset($rec['timestamp'])) {
                try {
                    if (is_numeric($rec['timestamp'])) {
                        $rec['timestamp'] = date('Y-m-d H:i:s', (int)$rec['timestamp']);
                    } else {
                        $rec['timestamp'] = \Carbon\Carbon::parse($rec['timestamp'])->format('Y-m-d H:i:s');
                    }
                } catch (\Throwable $e) {
                    // Let validator catch invalid timestamp formats
                }
            }

            // Normalize alias
            if (isset($rec['clinic_lga']) && !isset($rec['lga'])) {
                $rec['lga'] = $rec['clinic_lga'];
            }

            $records[$idx] = $rec;

            $v = Validator::make($rec, $rules);
            if ($v->fails()) {
                $errors[$idx] = $v->errors()->toArray();
            }
        }

        if (!empty($errors)) {
            return response()->json(['message' => 'Validation failed', 'errors' => $errors], 422);
        }

        // Optional: enforce that device_id in payload matches authenticated device
        $authed = $request->attributes->get('device');
        // If you want strict binding, uncomment:
        // if ($authed && collect($records)->pluck('device_id')->unique()->contains(fn($id) => $id !== $authed->device_id)) {
        //     return response()->json(['message' => 'device_id does not match authenticated device'], 403);
        // }

        foreach ($records as $rec) {
            ProcessDiagnosticPayload::dispatch($rec)->onQueue('default');
        }

        return response()->json([
            'message' => 'Accepted',
            'queued' => count($records),
            'batch' => $isBatch,
        ], 202);
    }

    /**
     * GET /api/diagnostics?device_id=VELOX_GMB_01&from=2026-08-01&to=2026-08-31&lga=Banjul&per_page=20
     * Paginated, filterable for dashboard.
     */
    public function index(Request $request)
    {
        $request->validate([
            'device_id' => 'sometimes|string|max:64',
            'patient_id' => 'sometimes|string|max:64',
            'lga' => 'sometimes|string|max:128',
            'from' => 'sometimes|date_format:Y-m-d|nullable',
            'to' => 'sometimes|date_format:Y-m-d|nullable',
            'per_page' => 'sometimes|integer|min:1|max:100',
        ]);

        $q = DiagnosticRecord::query()
            ->when($request->filled('device_id'), fn($qq) => $qq->where('device_id', $request->device_id))
            ->when($request->filled('patient_id'), fn($qq) => $qq->where('patient_id', $request->patient_id))
            ->when($request->filled('lga'), fn($qq) => $qq->where('lga', $request->lga))
            ->when($request->filled('from'), fn($qq) => $qq->where('timestamp', '>=', $request->from . ' 00:00:00'))
            ->when($request->filled('to'), fn($qq) => $qq->where('timestamp', '<=', $request->to . ' 23:59:59'))
            ->orderByDesc('timestamp');

        $perPage = (int)($request->per_page ?? 20);

        // v19: paginated + LGA filter
        return $q->paginate($perPage)->appends($request->query());
    }

    /**
     * GET /api/failures — admin-visible list of failed_jobs (paginated)
     * Protect with auth gate / role middleware in production.
     */
    public function failures(Request $request)
    {
        $perPage = (int)($request->per_page ?? 20);
        $rows = DB::table('failed_jobs')->orderByDesc('failed_at')->paginate($perPage);

        // Optionally decode payload for readability
        $rows->getCollection()->transform(function ($row) {
            $row->payload_decoded = json_decode($row->payload, true);
            return $row;
        });

        return response()->json($rows);
    }

    public function retryFailed(string $id)
    {
        $job = DB::table('failed_jobs')->where('uuid', $id)->orWhere('id', $id)->first();
        if (!$job) return response()->json(['message' => 'Failed job not found'], 404);

        // Use artisan command equivalent programmatically
        \Artisan::call('queue:retry', ['id' => $job->uuid ?? $job->id]);

        return response()->json(['message' => 'Retry dispatched', 'id' => $id]);
    }
}
