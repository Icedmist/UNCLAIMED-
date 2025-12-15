# VeloxDx Backend — Rural Diagnostic Sync (Laravel)

ESP32 devices POST JSON records with unreliable connectivity. API is async via queue + idempotent dedupe.

## Queue driver recommendation

**Small-to-mid deployment (this repo default): `database` driver**

* Pros: zero extra infra, `php artisan queue:work` + MySQL is enough, easy local dev, `failed_jobs` visible in DB.
* Cons: polling (`sleep=3`), throughput ~30-50 jobs/s per worker, not ideal for strict ordering.

**Mid-to-large / >100 clinics or bursty batches: `redis` driver**

* Pros: push-based, ~1k jobs/s, reliable `retry_after` + blocking, Horizon dashboard.
* Switch: set `QUEUE_CONNECTION=redis`, enable `redis` service in `docker-compose.yml`, `composer require predis/predis`, run `php artisan horizon`.

This repo defaults to `database` — most sensible for rural health NGO without Redis ops.

## Quick start (docker)

```bash
cd backend
cp .env.example .env
podman compose up --build    # or docker compose up --build
# In another shell (if not using compose queue service):
podman exec -it backend-app-1 php artisan queue:work --tries=3 --backoff=10,60,180
podman exec -it backend-app-1 php artisan queue:failed  # admin failures list
```

Local without docker (MySQL + PHP 8.3 needed):

```bash
composer install
cp .env.example .env
php artisan key:generate
# set DB_* to local mysql
php artisan migrate
php artisan queue:work --sleep=3 --tries=3 --backoff=10,60,180 &
php artisan serve
```

## API

- `POST /api/diagnostics` — per-device API key via `X-Device-Key: <key>` or `Authorization: Bearer <key>`. Accepts single object or array (batch). Validates shape, dispatches `ProcessDiagnosticPayload` per record, returns 202.
- `GET /api/diagnostics?device_id=VELOX_GMB_01&from=2026-08-01&to=2026-08-31&lga=Banjul&per_page=20` — paginated, filterable.
- `GET /api/failures` — admin view of `failed_jobs` (add auth gate in production).
- `POST /api/failures/{id}/retry` — retry one failed job.
