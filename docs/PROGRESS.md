# Progress & Agent Handoff Log

> Update this file at the **end of every completed step** so the next developer or AI agent can resume immediately with full context.

## Current Status

- **Completed:** Step 5 (Local Database & State Layer — `expo-sqlite`, `AsyncStorage`, `Zustand`, `Zod`)
- **Next Step:** **Step 6 — Offline Prayer Times & Hijri Date Utility**
- **Last Verified:**
  - `npm run verify` (`tsc --noEmit` + `expo lint`) passed with 0 errors and 0 warnings.
  - `npx expo-doctor` passed (`20/20 checks passed`).
  - `en.json` and `bn.json` key parity passed (`66/66 keys`).
  - Layer boundary check (`src/app` & `src/components` have zero `@/db` imports) passed.
  - Zero hardcoded colors check (`src/app`, `src/components`) passed.
  - `npx expo export --platform android` bundled cleanly (`4325 modules`, Hermes bytecode, React Compiler enabled).

---

## Completed Steps

### 2026-12-21 — Step 5: Local Database & State Layer
- **Summary:** Installed `expo-sqlite ~58.0.19`, `@react-native-async-storage/async-storage 2.2.0` (via `npx expo install`, which added the `expo-sqlite` config plugin), `zustand ^5.1.0`, and `zod ^4.6.7`. Built timezone-safe local `YYYY-MM-DD` date helper (`src/lib/date.ts`), local ID helper (`src/lib/id.ts`), Zod schemas & types (`src/types/{amal,settings}.types.ts`), bilingual default seeds (`src/constants/defaults.ts` — 7 amals, 5 tasbih items), SQLite client & versioned migrations (`src/db/{client,schema,salah-repo,amal-repo,tasbih-repo,index}.ts`) using `?` placeholders exclusively + Zod row parsing + `PRAGMA foreign_keys = ON` + WAL mode, Zod-validated `AsyncStorage` preferences (`src/lib/preferences.ts`), and Zustand stores (`src/store/{use-settings-store,use-app-data-store}.ts`). Wired startup hydration in `src/app/_layout.tsx` (with localized DB error fallback), persisted **both Language & Dark/Light Theme** across app restarts, and added a clean **Local Storage** readiness card in `Settings` displaying seeded SQLite counts.
- **Files created/modified:**
  - Config/Deps: `app.json`, `package.json`, `package-lock.json`
  - Lib/Types/Constants: `src/lib/{date,id,preferences}.ts`, `src/types/{amal,settings}.types.ts`, `src/constants/defaults.ts`
  - Database: `src/db/{client,schema,salah-repo,amal-repo,tasbih-repo,index}.ts`
  - Stores: `src/store/{use-settings-store,use-app-data-store}.ts`
  - UI/i18n: `src/app/_layout.tsx`, `src/app/(tabs)/settings.tsx`, `src/components/settings/language-toggle.tsx`, `src/i18n/{en,bn}.json`
  - Docs: `AGENTS.md`, `README.md`, `docs/{DATA_MODEL,ROADMAP,PROGRESS}.md`
- **Verification:** `npm run verify` passed (0 errors, 0 warnings); `npx expo-doctor` 20/20 passed; `66/66` translation keys; zero direct `@/db` imports in UI; zero hardcoded colors; Android export bundled cleanly (`4325 modules`).

### 2026-12-21 — Step 4: Multi-language Support (Bangla & English + Font)
- **Summary:** Added `expo-localization`, `i18next`, `react-i18next`, Hind Siliguri font tokens (`font-ui-*`), `formatNumber`/`localizeDigits`, `LanguageToggle`, and translated all screens. Committed & pushed (`057902a`).

### 2026-12-20 — Step 3: Navigation Skeleton (Bottom Tabs + Modal)
- **Summary:** Added `(tabs)` (`Today`, `Tasbih`, `Stats`, `Settings`) + `amal-modal`, `AnimatedTabIcon`, and `useSectionEnter`. Committed & pushed (`a78dafe`).

### 2026-12-20 — Step 2: NativeWind, Theme & React Native Reusables Setup
- **Summary:** Configured NativeWind `4.2.7`, Tailwind `3.4.19`, single-source-of-truth tokens, layout primitives, and initial reusable UI primitives. Committed & pushed (`5a774bc`).

### 2026-12-20 — AI-Native Documentation & Engineering Setup (Pre-Step 2)
- **Summary:** Created `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `README.md`, `docs/` suite, and `verify` scripts (`53f0fe2`).

### 2026-12-20 — Step 1: Project Setup & Folder Structure
- **Summary:** Created Expo SDK 58 TypeScript project and clean `src/` layout.

---

## Important Caveats & Notes for Next Agent

1. **Zod v4 installed (`^4.6.7`):** Keep schemas Zod v4 compatible (`z.object`, `z.enum`, `.safeParse()`, etc.).
2. **Local Dates Only:** Always use `@/lib/date` (`getTodayDateKey()`, `shiftDateKey()`, `formatLocalDateKey()`) for worship logs — never `new Date().toISOString().slice(0, 10)`.
3. **Strict Layer Boundaries:** Screens and components must import persistence actions from `src/store/`, **never** directly from `src/db/`.
4. **Custom Font Tokens:** Always use `font-ui-regular` / `font-ui-medium` / `font-ui-semibold` / `font-ui-bold` (or `FONT_FAMILY.*`).
5. **No Hardcoded Strings or Design Values:** Route all UI strings through `useTranslation()` (`en.json` + `bn.json` together) and digits through `formatNumber()`. Use semantic NativeWind classes or `src/constants/theme.ts`.
6. **Reanimated 4 + React Compiler:** Use `sharedValue.set(...)` and respect `useReducedMotion()`.

---

## Ready-to-Use Handoff Prompt for Step 6

```text
Read AGENTS.md, docs/PROGRESS.md, docs/ROADMAP.md, docs/DESIGN_SYSTEM.md, and docs/CONVENTIONS.md first.
Let's start Step 6 (Offline Prayer Times & Hijri Date Utility).
Install `adhan` and `date-fns`, add preset cities (`src/constants/cities.ts`), pure prayer time calculator (`src/lib/prayer-times.ts`), Hijri date formatter with user-adjustable offset (`src/lib/hijri-date.ts`), and wire the live Hijri date + next prayer countdown card on the Today screen (reading city/method/madhab/hijriOffset from useSettingsStore).
Keep zero hardcoded colors/magic numbers/strings, run `npm run verify`, update docs/PROGRESS.md and docs/ROADMAP.md, and explain clearly how to test on Expo Go.
```
