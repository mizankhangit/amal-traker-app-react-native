# Data Model — Amal Tracker

> **Status:** **Implemented (Steps 5 & 12).** SQLite tables, migrations, seed defaults, `AsyncStorage` preferences, and Zod-validated JSON Backup/Restore envelope are all live.

## 1. Conventions

- **Primary Keys:** Stable string UUIDs (`TEXT`) for user-created records (`amals`, `tasbih_items`) or composite natural keys (`(date, prayer)`) for daily logs.
- **Local Date Format:** `YYYY-MM-DD` (device local calendar date, **never** raw UTC `toISOString().slice(0, 10)` which shifts dates around midnight in UTC+6 / Bangladesh!).
- **Timestamps:** ISO-8601 UTC strings (`TEXT`) for `created_at` / `updated_at`.
- **Soft Deletion:** Use `is_archived INTEGER NOT NULL DEFAULT 0` on `amals` and `tasbih_items` so historical logs and charts remain intact even after removing an item from today's list.
- **Migrations:** Track schema version with SQLite `PRAGMA user_version` so future schema updates run idempotently on startup.

## 2. Entity Relationships (SQLite)

```mermaid
erDiagram
  AMALS ||--o{ AMAL_LOGS : "tracked daily in"
  TASBIH_ITEMS ||--o{ TASBIH_LOGS : "counted daily in"

  SALAH_LOGS {
    text date PK
    text prayer PK
    text status
    text updated_at
  }

  AMALS {
    text id PK
    text title_en
    text title_bn
    text category
    text tracking_type
    integer target_value
    text unit_en
    text unit_bn
    integer is_default
    integer is_archived
    integer sort_order
    text created_at
  }

  AMAL_LOGS {
    text date PK
    text amal_id PK
    integer value
    integer is_completed
    text updated_at
  }

  TASBIH_ITEMS {
    text id PK
    text title_ar
    text title_en
    text title_bn
    integer target_count
    integer is_default
    integer is_archived
    integer sort_order
    text created_at
  }

  TASBIH_LOGS {
    text date PK
    text tasbih_id PK
    integer count
    integer completed_rounds
    text updated_at
  }
```

## 3. Planned SQLite Tables

### `salah_logs`
Tracks daily obligatory (Fard) and optional (Nafl/Sunnah) prayers.
- **Primary Key:** `(date, prayer)`
- **`prayer` allow-list:**
  - Fard: `'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'`
  - Optional: `'tahajjud' | 'ishraq' | 'chasht' | 'awwabin' | 'witr'`
- **`status` allow-list:** `'jamat' | 'performed' | 'qaza' | 'missed'`
- **Upsert pattern:** `INSERT ... ON CONFLICT(date, prayer) DO UPDATE SET status = excluded.status, updated_at = excluded.updated_at`

### `amals`
Catalog of default (seeded once) and user-created custom daily amals.
- **`tracking_type`:** `'checkbox'` (boolean done/undone) or `'counter'` (incremental progress toward `target_value`).
- **`category`:** `'quran' | 'zikr' | 'charity' | 'fasting' | 'sunnah' | 'custom'`
- Note: Default seeded items carry both `title_en` and `title_bn` (or translation keys); custom user items store user-entered text safely.

### `amal_logs`
Daily completion record for each amal.
- **Primary Key:** `(date, amal_id)`
- **Foreign Key:** `amal_id REFERENCES amals(id) ON DELETE CASCADE`
- **`value`:** `0/1` for `checkbox`, integer count/pages/minutes for `counter`.
- **`is_completed`:** `0` or `1` (computed when writing: `value >= target_value`).

### `tasbih_items`
Preset and custom zikr items for the Digital Tasbih counter.
- Includes optional Arabic script (`title_ar`) plus `title_en` and `title_bn`.
- `target_count` defaults to `33` (common presets: `33`, `34`, `100`, or custom positive integer).

### `tasbih_logs`
Daily cumulative count and completed rounds per tasbih item.
- **Primary Key:** `(date, tasbih_id)`
- **Foreign Key:** `tasbih_id REFERENCES tasbih_items(id) ON DELETE CASCADE`

## 4. Planned `AsyncStorage` Preference Keys

Single namespaced JSON key (`@amal_tracker/settings`) validated with Zod on load:

| Field | Type | Default |
| :--- | :--- | :--- |
| `language` | `'bn' \| 'en'` | Device locale if `bn`, else `'en'` |
| `theme` | `'system' \| 'light' \| 'dark'` | `'system'` |
| `cityId` | `string` | `'dhaka'` |
| `calculationMethod` | `string` | `'karachi'` (configurable) |
| `madhab` | `'hanafi' \| 'shafi'` | `'hanafi'` (affects Asr time) |
| `hijriOffset` | `-2 \| -1 \| 0 \| 1 \| 2` | `0` |
| `showOptionalPrayers` | `boolean` | `true` |
| `hapticsEnabled` | `boolean` | `true` |
| `appLockEnabled` | `boolean` | `false` |
| `reminders` | structured array/object | All disabled until user opts in |

## 5. Planned Backup JSON Envelope (Step 12)

```json
{
  "app": "amal-tracker",
  "schemaVersion": 1,
  "exportedAt": "2026-12-20T16:30:00.000Z",
  "data": {
    "settings": {},
    "salahLogs": [],
    "amals": [],
    "amalLogs": [],
    "tasbihItems": [],
    "tasbihLogs": []
  }
}
```

### Restore Safety Rules
1. Enforce a reasonable max file size (e.g., `5 MB`) before reading/parsing.
2. Validate the entire JSON payload against a strict **Zod** schema.
3. Reject unsupported `schemaVersion` values cleanly with a user-friendly error message.
4. Perform database replacement inside a single SQLite transaction (`withTransactionAsync`) so partial corruption cannot occur if an error happens mid-import.
