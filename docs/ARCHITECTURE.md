# Architecture — Amal Tracker

This document describes the target architecture for **Amal Tracker**. Only Step 1 scaffolding exists today; remaining layers are added step-by-step according to [ROADMAP.md](ROADMAP.md).

## 1. Design Principles

1. **Local-First & Zero Backend:** No authentication, cloud database, or remote API. Every core workflow operates fully offline.
2. **Strict Separation of Concerns:** Screens compose UI and trigger store actions; stores coordinate state and persistence; SQL lives strictly in `src/db/`; pure domain calculations live in `src/lib/`.
3. **Bilingual by Default:** All user-facing strings route through `i18next` (`bn` and `en`) starting in Step 4.
4. **Expo Go Compatible MVP:** Prefer Expo-recommended packages bundled in Expo Go; clearly document any library requiring a development build.
5. **Small, Composable Steps:** Each roadmap step introduces one coherent capability without speculative code.

## 2. Layered Architecture

```mermaid
flowchart TD
  Screens["src/app/ (Expo Router Screens & Layouts)"]
  Components["src/components/ (ui/ Reusables + Feature Components)"]
  Store["src/store/ (Zustand Stores)"]
  DB["src/db/ (expo-sqlite Schema & Parameterized CRUD)"]
  Prefs["AsyncStorage (User Preferences)"]
  Lib["src/lib/ (Prayer Times, Hijri Date, Formatters, Backup)"]
  I18n["src/i18n/ (i18next + bn.json / en.json)"]
  Types["src/types/ (TypeScript Types & Zod Schemas)"]

  Screens --> Components
  Screens --> Store
  Screens --> I18n
  Components --> I18n
  Components --> Lib
  Store --> DB
  Store --> Prefs
  Store --> Lib
  DB --> Types
  Store --> Types
  Lib --> Types
```

### Dependency Rules

| Layer | May Import From | Must NOT Import From |
| :--- | :--- | :--- |
| `src/app/` | `components`, `store`, `lib`, `i18n`, `types`, `constants` | `src/db/` directly (always go through `src/store/`) |
| `src/components/` | `components/ui`, `lib`, `i18n`, `types`, `constants` | `src/db/`, `src/app/` |
| `src/store/` | `db`, `lib`, `types`, `constants` | `src/app/`, `src/components/` |
| `src/db/` | `types`, `constants` | `src/app/`, `src/components/`, `src/store/` |
| `src/lib/` | `types`, `constants` | `src/app/`, `src/components/`, `src/store/`, `src/db/` |
| `src/types/` | `zod` (once installed) | Any runtime UI/DB/store layer |

## 3. Navigation Topology (Planned — Step 3)

```text
src/app/
├── _layout.tsx            # Root Stack + Theme + Font/i18n/DB bootstrap
├── (tabs)/
│   ├── _layout.tsx        # Bottom Tab Navigator
│   ├── index.tsx          # Today (Prayer summary, Salah tracker, Daily Amal)
│   ├── tasbih.tsx         # Digital Tasbih counter
│   ├── stats.tsx          # Streaks, calendar heatmap, charts
│   └── settings.tsx       # Language, theme, city, reminders, backup, lock
└── amal-modal.tsx         # Modal screen: Add / Edit custom Amal
```

Only route files and `_layout.tsx` live inside `src/app/`. Keep all helper components and hooks outside `src/app/`.

## 4. Storage Strategy (Planned — Step 5)

We intentionally split local persistence by access pattern:

| Storage | Purpose | Examples |
| :--- | :--- | :--- |
| **`expo-sqlite`** | Structured, relational, historical data queried by date range or aggregated for stats | `salah_logs`, `amals`, `amal_logs`, `tasbih_items`, `tasbih_logs` |
| **`AsyncStorage`** | Small, flat key-value settings read once at startup | `language`, `theme`, `selected_city`, `calculation_method`, `hijri_offset`, `reminder_settings`, `app_lock_enabled` |
| **Zustand (`src/store/`)** | In-memory reactive state synchronizing UI with SQLite/AsyncStorage | Active date, loaded day logs, amal catalog, tasbih session, settings slice |

See [DATA_MODEL.md](DATA_MODEL.md) for the exact planned schema.

## 5. Offline Domain Engines (Planned — Steps 6 & 11)

- **Prayer Times:** Computed on-device using `adhan` from user-selected city coordinates + calculation method (e.g., Karachi / Islamic Foundation compatible defaults, configurable in Settings). No GPS permission required in MVP (manual city selector).
- **Hijri Date:** Computed locally with a user-adjustable offset (`-2`, `-1`, `0`, `+1`, `+2` days) to match local moon sighting.
- **Local Reminders:** Scheduled locally via `expo-notifications` with Android notification channels; rescheduled cleanly whenever settings or city change.

## 6. Design System Direction (Planned — Step 2)

- **Styling engine:** NativeWind (Tailwind CSS) + **React Native Reusables** (copy-paste primitives inside `src/components/ui/`).
- **Color palette direction:** Calm Islamic aesthetic:
  - Light mode: Warm cream canvas (`#F7F5F0`), crisp white cards (`#FFFFFF`), deep emerald primary (`#0F5132`), soft sage highlights (`#E6F4EE`), subtle warm borders (`#E5E1D8`).
  - Dark mode: Deep charcoal-emerald canvas (low glare for night worship/tahajjud), high-contrast soft text, muted emerald accents.
- **Icons:** `lucide-react-native`.
- **Typography:** System font for English + bundled Bangla Google Font (e.g., *Hind Siliguri* or *Noto Sans Bengali*) loaded via `expo-font` in Step 4.
