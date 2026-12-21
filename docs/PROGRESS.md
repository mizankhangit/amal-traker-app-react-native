# Progress & Agent Handoff Log

> Update this file at the **end of every completed step** so the next developer or AI agent can resume immediately with full context.

## Current Status

- **Completed:** Step 4 (Multi-language Support — Bangla & English + Hind Siliguri Font)
- **Next Step:** **Step 5 — Local Database & State Layer (SQLite + AsyncStorage + Zustand)**
- **Last Verified:**
  - `npm run verify` (`tsc --noEmit` + `expo lint`) passed with 0 errors and 0 warnings.
  - `npx expo-doctor` passed (`20/20 checks passed`).
  - `en.json` and `bn.json` key parity check passed (`59/59 keys`).
  - Zero hardcoded colors check (`src/app`, `src/components`) passed.
  - `npx expo export --platform android` bundled cleanly (`4179 modules`, Hind Siliguri fonts included). *(Note: subsequent `src/i18n/index.ts` ESLint cleanup used `createInstance()` + `I18nextProvider` and passed `npm run verify`.)*

---

## Completed Steps

### 2026-12-21 — Step 4: Multi-language Support (Bangla & English + Font)
- **Summary:** Installed `expo-localization`, `i18next`, `react-i18next`, and `@expo-google-fonts/hind-siliguri`. Added `expo-localization` config plugin (`supportedLocales: ["en", "bn"]`) in `app.json`. Created `src/i18n/{index.ts,en.json,bn.json}` using `createInstance()` + `<I18nextProvider>` and device locale auto-detection. Added `src/lib/format.ts` (`localizeDigits`, `formatNumber`) for Bangla/English digits. Added `FONT_FAMILY` tokens in `src/constants/theme.ts` and `font-ui-*` Hind Siliguri families + taller Bangla-friendly line heights in `tailwind.config.js` (removing conflicting `fontWeight` inside `fontSize`). Built `LanguageToggle` (`বাংলা` | `English`) in `Settings`, wired `SplashScreen.preventAutoHideAsync()` / `hideAsync()` in `src/app/_layout.tsx`, and translated **all** Step 3 screens and tab labels.
- **Files created/modified:**
  - Config/Tokens: `app.json`, `package.json`, `tailwind.config.js`, `src/constants/theme.ts`
  - i18n & Helpers: `src/i18n/{index.ts,en.json,bn.json}`, `src/lib/format.ts`
  - Components: `src/components/settings/language-toggle.tsx`, `src/components/ui/{text,button,badge,input}.tsx`
  - Screens: `src/app/_layout.tsx`, `src/app/(tabs)/{_layout,index,tasbih,stats,settings}.tsx`, `src/app/amal-modal.tsx`
  - Docs: `AGENTS.md`, `README.md`, `docs/ROADMAP.md`, `docs/PROGRESS.md`
- **Verification:** `npm run verify` passed (0 errors, 0 warnings); `npx expo-doctor` 20/20 passed; `59/59` translation key parity; zero hardcoded colors.

### 2026-12-20 — Step 3: Navigation Skeleton (Bottom Tabs + Modal)
- **Summary:** Added `(tabs)` (`Today`, `Tasbih`, `Stats`, `Settings`) + `amal-modal`, `AnimatedTabIcon`, and `useSectionEnter`. Committed & pushed (`a78dafe`). Verified live on Android emulator (`emulator-5554`) via `exp://127.0.0.1:8081`.

### 2026-12-20 — Step 2: NativeWind, Theme & React Native Reusables Setup
- **Summary:** Configured NativeWind `4.2.7`, Tailwind `3.4.19`, single-source-of-truth tokens, layout primitives, and initial reusable UI primitives. Committed & pushed (`5a774bc`).

### 2026-12-20 — AI-Native Documentation & Engineering Setup (Pre-Step 2)
- **Summary:** Created `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `README.md`, `docs/` suite, and `verify` scripts (`53f0fe2`).

### 2026-12-20 — Step 1: Project Setup & Folder Structure
- **Summary:** Created Expo SDK 58 TypeScript project and clean `src/` layout.

---

## Important Caveats & Notes for Next Agent

1. **Custom Font Tokens (Android Fix):** Always use `font-ui-regular` / `font-ui-medium` / `font-ui-semibold` / `font-ui-bold` (from `tailwind.config.js`) or `FONT_FAMILY.*` (from `src/constants/theme.ts`) instead of Tailwind `font-bold`/`font-semibold`, so Android always renders the exact Hind Siliguri weight TTF without falling back.
2. **No Hardcoded UI Strings:** Route every user-visible string through `useTranslation()` and update both `src/i18n/en.json` and `src/i18n/bn.json` together. Use `formatNumber()` / `localizeDigits()` from `@/lib/format` for numbers.
3. **Zero Hardcoded Design Values:** Consume semantic NativeWind classes or `src/constants/theme.ts`.
4. **Reanimated 4 + React Compiler:** Use `sharedValue.set(...)` and respect `useReducedMotion()`.
5. **Step 5 Persistence Hook:** Wire `AsyncStorage` persistence for **both** `language` (call `changeAppLanguage()` on hydration) and `theme` (`setColorScheme()` on hydration), plus SQLite tables from `docs/DATA_MODEL.md` (`salah_logs`, `amals`, `amal_logs`, `tasbih_items`, `tasbih_logs`) with parameterized queries and Zod validation.
6. **Android Emulator Tip:** If Expo Go hangs on loading after a Wi-Fi IP change, run `adb reverse tcp:8081 tcp:8081` and launch via `npx expo start --localhost` or press `a`.

---

## Ready-to-Use Handoff Prompt for Step 5

```text
Read AGENTS.md, docs/PROGRESS.md, docs/ROADMAP.md, docs/DATA_MODEL.md, and docs/CONVENTIONS.md first.
Let's start Step 5 (Local Database & State Layer — expo-sqlite + AsyncStorage + Zustand + Zod).
Verify Expo SDK 58 compatibility, install packages via npx expo install where appropriate, build parameterized SQLite repos, local YYYY-MM-DD date helper, seed defaults, Zod-validated AsyncStorage settings store (persisting language + theme across restarts!), run `npm run verify` and `npx expo-doctor`, update docs/PROGRESS.md and docs/ROADMAP.md, and explain clearly how everything works.
```
