# Roadmap — 12-Step Build Plan

Amal Tracker is broken into **12 small, understandable steps**. Complete **one step at a time**, run `npm run verify`, update [PROGRESS.md](PROGRESS.md), explain key concepts clearly to the user, and wait for confirmation before starting the next step.

| Step | Title | Status |
| :--- | :--- | :--- |
| 1 | Project Setup & Folder Structure | ✅ Done |
| 2 | NativeWind, Theme & React Native Reusables Setup | ⏳ Next |
| 3 | Navigation Skeleton (Bottom Tabs + Modal) | Planned |
| 4 | Multi-language Support (Bangla & English + Font) | Planned |
| 5 | Local Database & State Layer (SQLite + AsyncStorage + Zustand) | Planned |
| 6 | Offline Prayer Times & Hijri Date Utility | Planned |
| 7 | Daily Salah Tracker (5 Fard + Optional Nafl) | Planned |
| 8 | Daily Amal Checklist & Custom Amal CRUD | Planned |
| 9 | Digital Tasbih Counter (Haptics, Ring & Animation) | Planned |
| 10 | Today Progress Summary, Streaks & Stats Calendar | Planned |
| 11 | Local Notifications / Reminders | Planned |
| 12 | Backup/Restore, Settings Polish & Optional App Lock | Planned |

---

### Step 1 — Project Setup & Folder Structure (`Done`)
- **Scope:** Initialize Expo SDK 58 (TypeScript), remove template demo files, create clean `src/` folders (`app`, `components/ui`, `constants`, `db`, `i18n`, `lib`, `store`, `types`), configure ESLint, add minimal welcome screen.
- **Verification:** `tsc --noEmit` and `expo lint` passed.

### Step 2 — NativeWind, Theme & React Native Reusables Setup (`Next`)
- **Pre-check:** Verify exact compatibility of NativeWind, Tailwind CSS, and React Native Reusables with **Expo SDK 58 / React Native 0.88.2 / Reanimated 4.7.1 / React 19.3** before installing anything.
- **Scope:** Configure styling (`global.css`, `metro.config.js` / Babel config as required by compatible NativeWind version), `cn()` helper in `src/lib/utils.ts`, Emerald + Warm Cream light/dark CSS tokens, `lucide-react-native`, and initial reusable primitives in `src/components/ui/` (`text`, `button`, `card`, `badge`, `input`, `switch`).
- **Demo screen:** Styled preview card with light/dark theme toggle.
- **Learning concepts:** NativeWind class compilation, CSS variable theme tokens, copy-paste `shadcn/ui`-style components.

### Step 3 — Navigation Skeleton (Bottom Tabs + Modal)
- **Scope:** Set up `src/app/(tabs)/_layout.tsx` with 4 tabs (`Today`, `Tasbih`, `Stats`, `Settings`) + `src/app/amal-modal.tsx` modal route.
- **Learning concepts:** Expo Router route groups `(tabs)`, tab bar icons/styling, `router.push()` / `router.back()`.

### Step 4 — Multi-language Support (Bangla & English + Font)
- **Scope:** Install `i18next`, `react-i18next`, `expo-localization`, and a Bangla Google Font (`@expo-google-fonts/hind-siliguri` or `noto-sans-bengali`, verify Expo SDK 58 compatibility). Add `src/i18n/en.json`, `src/i18n/bn.json`, `src/i18n/index.ts`, and a digit formatter helper (`123` ↔ `১২৩`). Wire splash screen hide once fonts load.
- **Learning concepts:** Translation keys (`t()`), locale detection, loading custom fonts safely.

### Step 5 — Local Database & State Layer (SQLite + AsyncStorage + Zustand)
- **Scope:** Install `expo-sqlite`, `@react-native-async-storage/async-storage`, `zustand`, `zod`. Create schema, migrations (`PRAGMA user_version`), seed defaults, parameterized CRUD modules in `src/db/`, preferences helper in `src/lib/preferences.ts`, and stores in `src/store/`. Add local `YYYY-MM-DD` date helper.
- **Learning concepts:** Why SQLite vs AsyncStorage, parameterized queries, Zustand store design, persistence across restarts.

### Step 6 — Offline Prayer Times & Hijri Date Utility
- **Scope:** Install `adhan` and `date-fns`. Add preset city list (`src/constants/cities.ts` — Dhaka, Chittagong, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh + major global cities if desired), pure calculator (`src/lib/prayer-times.ts`), Hijri formatter with offset (`src/lib/hijri-date.ts`), and top dashboard card on `Today` showing date, Hijri date, and next prayer countdown.
- **Learning concepts:** Pure TypeScript utilities, timezone-safe local dates, countdown timer cleanup.

### Step 7 — Daily Salah Tracker (5 Fard + Optional Nafl)
- **Scope:** Date switcher (prev/next day + jump to today), 5 Fard prayer cards with status selector (`jamat`, `performed`, `qaza`, `missed`), collapsible optional Nafl section (`tahajjud`, `ishraq`, `chasht`, `awwabin`, `witr`), instant SQLite upsert via Zustand.
- **Learning concepts:** Reusable row components, optimistic/reactive store updates, SQLite `ON CONFLICT` upsert.

### Step 8 — Daily Amal Checklist & Custom Amal CRUD
- **Scope:** Install `react-hook-form` (and resolver). Seed default amals (Quran, morning/evening zikr, durood, istighfar, sadaqah, voluntary fast). Support both `checkbox` and `counter` items. Implement `src/app/amal-modal.tsx` for Add/Edit with Zod validation + safe archive/delete confirmation dialog.
- **Learning concepts:** Controlled forms with RHF + Zod, modal navigation params, soft-archiving vs hard delete.

### Step 9 — Digital Tasbih Counter (Haptics, Ring & Animation)
- **Scope:** Install `expo-haptics` and `react-native-svg`. Build zikr selector, custom zikr creation, large tap target with animated SVG circular progress ring, `react-native-reanimated` tap pulse, distinct haptic feedback on target completion, reset action, and daily count persistence to `tasbih_logs`.
- **Learning concepts:** SVG stroke dashoffset math, haptics API, UI-thread animations with Reanimated 4.

### Step 10 — Today Progress Summary, Streaks & Stats Calendar
- **Scope:** Add daily completion summary card on `Today`. Build `Stats` tab with current/best streak calculation, monthly calendar heatmap, and 7-day / 30-day progress chart (`react-native-svg` or SDK-compatible charting library).
- **Learning concepts:** SQLite date-range aggregation queries, streak edge cases, responsive chart rendering.

### Step 11 — Local Notifications / Reminders
- **Pre-check:** Verify `expo-notifications` SDK 58 behavior in Expo Go vs development build (especially Android local notifications).
- **Scope:** Permission request flow, Android notification channels, daily reminders (morning/evening zikr, Quran, optional prayer alerts), enable/disable & time picker in `Settings`.
- **Learning concepts:** Local notification scheduling, cancelling/rescheduling cleanly, handling denied permissions gracefully.

### Step 12 — Backup/Restore, Settings Polish & Optional App Lock
- **Scope:** Install `expo-file-system`, `expo-sharing`, `expo-document-picker` (+ optional `expo-local-authentication` — check Expo Go compatibility). Implement JSON export & Zod-validated transactional import with file-size guard. Finish `Settings` screen (language, theme, city, calculation method, madhab, Hijri offset, haptics, confirmed reset-all-data).
- **Learning concepts:** Safe local file I/O, strict schema validation on untrusted files, transactional SQLite restore.
