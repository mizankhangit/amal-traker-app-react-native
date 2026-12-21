# AGENTS.md — Amal Tracker (AI Agent Instructions)

This file is the **single source of truth** for any AI coding agent (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, etc.) working on **Amal Tracker**.

## 1. Project Snapshot

- **App Name:** Amal Tracker (`আমল ট্র্যাকার`)
- **Purpose:** Calm, offline-first Islamic daily worship & habit tracker (Salah, Daily Amal, Custom Habits, Digital Tasbih, Streaks/Stats, Hijri Date, Offline Prayer Times, Local Reminders, JSON Backup/Restore).
- **Hard Architectural Constraints:**
  - **No backend / no server / no accounts.** All user data lives strictly on-device.
  - **Offline-first.** Core features must never depend on network requests or remote APIs.
  - **Bilingual UI:** Both **Bangla (`bn`)** and **English (`en`)** from Step 4 onward.
  - **Expo Go friendly** during MVP unless a feature explicitly requires a development build (verify compatibility before adding native modules).
  - **Small-step educational workflow:** Keep every change focused, clean, readable, and scoped to the requested step. Do **not** jump ahead to future steps without user confirmation.

## 2. Current Verified Stack (from `package.json`)

> **Status note:** Only packages listed as **Installed** exist today. Do **not** import Planned packages until they are installed in their respective roadmap step.

- **Installed (Steps 1–12 — Complete MVP):**
  - Expo SDK `~58.1.4` (`expo-router ~58.1.1`, `expo-status-bar ~58.0.6`, `expo-splash-screen ~58.0.15`, `expo-font ~58.0.12`, `expo-constants ~58.0.16`, `expo-device ~58.0.5`, `expo-image ~58.0.19`, `expo-linking ~58.0.17`, `expo-system-ui ~58.0.7`, `expo-web-browser ~58.1.0`, `expo-glass-effect ~58.0.6`, `expo-symbols ~58.0.5`, `@expo/ui ~58.2.0`)
  - React `19.3.0`, React Native `0.88.2`, TypeScript `~6.0.3` (`strict: true`)
  - Navigation/Animation primitives: `react-native-safe-area-context ~5.11.1`, `react-native-screens ~4.31.0`, `react-native-gesture-handler ~3.3.0`, `react-native-reanimated 4.7.1`, `react-native-worklets 0.13.3`
  - Styling & UI (Step 2): `nativewind ^4.2.7`, `tailwindcss ^3.4.19` (dev), `tailwindcss-animate ^1.0.7`, `class-variance-authority ^0.7.1`, `clsx ^2.1.1`, `tailwind-merge ^3.7.3`, `lucide-react-native ^1.94.0`, `react-native-svg 15.16.0`, `@rn-primitives/portal ^1.5.3`, `@rn-primitives/slot ^1.5.2`, `@rn-primitives/switch ^1.5.2`
  - i18n & Fonts (Step 4): `expo-localization`, `i18next`, `react-i18next`, `@expo-google-fonts/hind-siliguri`
  - Storage, State & Validation (Step 5): `expo-sqlite ~58.0.19`, `@react-native-async-storage/async-storage 2.2.0`, `zustand ^5.1.0`, `zod ^4.6.7`
  - Prayer & Date (Step 6): `adhan 4.4.6`, `date-fns 4.4.0`
  - Forms (Step 8): `react-hook-form`, `@hookform/resolvers` (Zod v4 compatible)
  - Tasbih & Haptics (Step 9): `expo-haptics` (`react-native-svg 15.16.0` already installed)
  - Notifications (Step 11): `expo-notifications 58.1.12` (local scheduled reminders only)
  - Backup & Security (Step 12): `expo-file-system`, `expo-sharing`, `expo-document-picker`, `expo-local-authentication`
  - Linting: `eslint ^9.0.0`, `eslint-config-expo ~58.0.4`
- **All MVP dependencies are installed.** Phase 2 ideas (Qaza backlog, Ramadan mode, Quran Khatam planner, Muhasabah journal, Dua library, widgets) are optional future extensions.

## 3. Expo Rules (MANDATORY — Do Not Trust Training Data)

Expo ships breaking changes every SDK release. Before writing code that touches an Expo, EAS, or React Native API:

1. Read the major version of `expo` in `package.json` (currently **58**).
2. Fetch matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For general Expo guidance and LLM misconception corrections, fetch `https://docs.expo.dev/llms.txt` and follow links to the exact page you need.

Additional mandatory rules:

- Always install Expo/RN dependencies with `npx expo install <package>` (never raw `npm install` for SDK-sensitive packages). Use `bunx` instead of `npx` only if `bun.lock` exists.
- Never manually create or edit `ios/` or `android/` directories (Continuous Native Generation). Configure native behavior in `app.json` and config plugins.
- Expo Go only bundles a fixed set of native modules. Flag any package requiring a development build (`npx expo run:ios|android` or `eas build --profile development`) before installing it.
- Prefer recommended Expo modules over third-party libraries.
- Use EAS CLI via `npx eas-cli@latest <command>` when building/updating. Docs: `https://docs.expo.dev/eas/index.md`.

## 4. Navigation & Folder Architecture

- Use **Expo Router** for all navigation. Routes live strictly in `src/app/`. Keep non-route code outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: `https://docs.expo.dev/router/introduction.md`.
- Layer boundaries (details in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)):

```text
src/app/          Screens & layouts only (thin UI orchestration)
src/components/   ui/ (React Native Reusables primitives) + feature components
src/store/        Zustand stores (UI state + calls into src/db/ and preferences)
src/db/           SQLite schema, migrations, parameterized CRUD queries
src/lib/          Pure utilities (prayer times, Hijri date, date/number formatters, backup validation)
src/i18n/         Translation setup + bn.json / en.json
src/types/        Shared TypeScript types & Zod schemas
src/constants/    Static config, defaults, cities, theme constants
```

- **Path alias:** `@/*` maps to `./src/*` (and `@/assets/*` to `./assets/*`).

## 5. Required Context Reading Order

Before starting any task, read only what you need in this order:

1. `docs/PROGRESS.md` — current step, completed work, open caveats, handoff notes.
2. `docs/ROADMAP.md` — exact scope and acceptance criteria for the target step.
3. `docs/CONVENTIONS.md` — naming, TypeScript, UI, security, and DoD rules.
4. `docs/DESIGN_SYSTEM.md` — color tokens, typography, spacing, and micro-interaction standards (before building or editing UI).
5. `docs/ARCHITECTURE.md` — when adding files, layers, or dependencies.
6. `docs/DATA_MODEL.md` — when touching SQLite, AsyncStorage, Zustand, or backup/restore.
7. `docs/DECISIONS.md` — before proposing architectural or library changes.

## 6. AI-Native Task Workflow (Mandatory)

1. **Read state first:** Check `docs/PROGRESS.md`, `package.json`, and relevant docs.
2. **State a short plan:** List which files will be created/edited and any packages to install (with compatibility notes). Do not expand scope silently.
3. **Implement minimally:** Follow `docs/CONVENTIONS.md`. Do not write speculative code for future steps.
4. **Verify before declaring done:**
   - Run `npm run verify` (`tsc --noEmit` + `expo lint`).
   - Fix all TypeScript and ESLint errors.
   - Run `npx expo-doctor` whenever dependencies or `app.json` change.
5. **Update project memory:**
   - Update `docs/PROGRESS.md` with what changed, files touched, verification results, and the exact next step.
   - Update `docs/ROADMAP.md` step status.
   - Add an ADR to `docs/DECISIONS.md` if an architectural or library decision changed.
6. **Report clearly:** Summarize what was done, explain key files/concepts in plain language so the user can learn, and give exact manual test instructions.

## 7. Security & Privacy Rules (Offline-First)

- Use **parameterized SQL queries** (`?` placeholders) exclusively in `expo-sqlite` — never concatenate user input into SQL strings.
- Validate all user forms and imported JSON backup files with **Zod** (strict allow-listed schema, version check, safe file-size cap) before persisting.
- Never log personal worship logs or raw user backup payloads to console.
- No analytics SDKs, remote trackers, hardcoded secrets, or unrequested network calls.
- Never use `dangerouslySetInnerHTML`, `eval`, or `new Function`.

## 8. Commands

```bash
npx expo start              # Start Expo dev server
npx expo install <package>  # Install SDK-compatible package
npm run typecheck           # tsc --noEmit
npm run lint                # expo lint
npm run verify              # typecheck + lint (run before finishing every task)
npx expo-doctor             # Diagnose dependency and config issues
npx expo install --fix      # Fix incompatible package versions
```

## 9. Documentation Index

| File | Purpose |
| :--- | :--- |
| [README.md](README.md) | Human overview, quick start, and doc links |
| [docs/PROGRESS.md](docs/PROGRESS.md) | Live status & agent handoff log |
| [docs/ROADMAP.md](docs/ROADMAP.md) | 12-step implementation plan & acceptance criteria |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Layers, data flow, and offline design |
| [docs/DATA_MODEL.md](docs/DATA_MODEL.md) | Planned SQLite schema, AsyncStorage keys, backup format |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Architecture Decision Records (ADRs) |
| [docs/CONVENTIONS.md](docs/CONVENTIONS.md) | Code standards, security rules, and Definition of Done |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | UI/UX principles, color tokens, typography, and micro-interactions |
| [docs/CONTRIBUTING_AI.md](docs/CONTRIBUTING_AI.md) | Prompt templates & playbook for any AI agent |
