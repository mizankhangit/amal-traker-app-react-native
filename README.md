# Amal Tracker (`আমল ট্র্যাকার`)

An offline-first, privacy-focused **Islamic Amal Tracker** mobile application built with **Expo (React Native + TypeScript)**.

- **Zero backend** — all data is stored locally on the device (`expo-sqlite` + `AsyncStorage` planned in Step 5).
- **Bilingual** — Bangla (`bn`) and English (`en`) support (planned in Step 4).
- **Step-by-step & AI-native** — documented so both human developers and any AI coding agent can pick up work cleanly.

> **Current Status:** ✅ **All 12 MVP steps complete!** Offline-first Islamic Amal Tracker ready for testing on Expo Go / device. See [docs/PROGRESS.md](docs/PROGRESS.md).

---

## Planned Core Features (MVP)

- **Daily Salah Tracker** — 5 obligatory prayers (`Jamat` / `Performed` / `Qaza` / `Missed`) + optional Sunnah/Nafl prayers
- **Daily Amal Checklist** — default worship items + custom checkbox or counter-goal habits (CRUD)
- **Digital Tasbih Counter** — progress ring, haptics, animations, targets, custom zikr, daily totals
- **Dashboard, Streaks & Stats** — completion percentage, streak tracking, calendar heatmap, weekly/monthly charts
- **Offline Prayer Times & Hijri Date** — local calculation via `adhan` + adjustable Hijri offset (±1/±2 days)
- **Local Reminders** — offline notifications for prayer times and daily amal
- **JSON Backup & Restore** — export/import local data with Zod validation
- **Settings** — Bangla/English toggle, Light/Dark mode, city/calculation method, optional biometric app lock

---

## Tech Stack

| Layer | Technology | Status |
| :--- | :--- | :--- |
| Framework | Expo SDK 58, React 19.3, React Native 0.88.2, TypeScript 6 (`strict`) | Installed |
| Navigation | Expo Router 58 (`src/app/`) | Installed |
| Linting | ESLint 9 + `eslint-config-expo` | Installed |
| Styling & UI | NativeWind v4 + React Native Reusables + `lucide-react-native` + `react-native-svg` | Installed (Step 2) |
| i18n & Fonts | `i18next` + `react-i18next` + `expo-localization` + Hind Siliguri | Installed (Step 4) |
| Local Data | `expo-sqlite` + `AsyncStorage` + `zustand` + `zod` | Installed (Step 5) |
| Prayer & Date | `adhan` + `date-fns` + offline Hijri converter | Installed (Step 6) |
| Forms & Validation | `react-hook-form` + `@hookform/resolvers` (v7) + `zod` (v4) | Installed (Step 8) |
| Tasbih & Charts | `expo-haptics` + `react-native-svg` (progress ring & 7/30-day bar chart) | Installed (Steps 9–10) |
| Notifications | `expo-notifications` (offline local triggers only) | Installed (Step 11) |
| Backup & Lock | `expo-file-system` + `expo-sharing` + `expo-document-picker` + `expo-local-authentication` | Installed (Step 12) |

---

## Project Structure

```text
amal-traker/
├── AGENTS.md                  # Single source of truth for all AI agents
├── CLAUDE.md                  # Pointer to AGENTS.md for Claude Code
├── .github/
│   └── copilot-instructions.md # Pointer to AGENTS.md for GitHub Copilot
├── app.json                   # Expo app config
├── package.json               # Dependencies and scripts
├── tsconfig.json              # Strict TypeScript config (@/* -> src/*)
├── assets/                    # App icons and splash images
├── docs/                      # Architecture, schema, roadmap, progress, ADRs
└── src/
    ├── app/                   # Expo Router screens & layouts only
    │   ├── _layout.tsx        # Root layout
    │   └── index.tsx          # Temporary Step 1 welcome screen
    ├── components/ui/         # Reusable UI primitives (Step 2)
    ├── constants/             # App constants & defaults
    ├── db/                    # SQLite schema & queries (Step 5)
    ├── i18n/                  # Bangla & English translations (Step 4)
    ├── lib/                   # Pure utilities (Step 6+)
    ├── store/                 # Zustand stores (Step 5)
    └── types/                 # TypeScript types & Zod schemas
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start Expo development server
npx expo start
```

Open the app using **Expo Go** (scan the QR code), an **Android Emulator** (`a`), or an **iOS Simulator** (`i`).

## Useful Commands

```bash
npx expo start              # Start dev server
npx expo install <package>  # Always use for SDK-compatible package versions
npm run typecheck           # Run TypeScript check (tsc --noEmit)
npm run lint                # Run ESLint (expo lint)
npm run verify              # Run typecheck + lint together
npx expo-doctor             # Diagnose Expo config/dependency issues
```

---

## Documentation

| Document | Description |
| :--- | :--- |
| [AGENTS.md](AGENTS.md) | Universal instructions and rules for AI coding agents |
| [docs/PROGRESS.md](docs/PROGRESS.md) | Live progress tracker and agent handoff log |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Detailed 12-step build plan and acceptance criteria |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture, layering rules, and offline data flow |
| [docs/DATA_MODEL.md](docs/DATA_MODEL.md) | Planned SQLite schema, preferences, and backup format |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Architecture Decision Records (ADRs) |
| [docs/CONVENTIONS.md](docs/CONVENTIONS.md) | Coding conventions, security rules, and Definition of Done |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Visual design tokens, UX principles, and micro-interactions |
| [docs/CONTRIBUTING_AI.md](docs/CONTRIBUTING_AI.md) | Copy-paste prompts and AI-native development playbook |

---

## License

See [LICENSE](LICENSE).
