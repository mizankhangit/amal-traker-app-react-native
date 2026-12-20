# Architecture Decision Records (ADRs)

Short records documenting **why** key technical choices were made. Add a new ADR whenever a significant architectural or library decision changes.

---

## ADR-001: Local-First, Zero-Backend Architecture
- **Date:** 2026-12-20
- **Status:** Accepted
- **Context:** The user requested an Islamic Amal Tracker with no backend and all data stored locally on the device.
- **Decision:** Keep the entire MVP 100% offline-first with no server, auth, cloud DB, or analytics. Mitigate device-loss risk via manual JSON Backup/Restore (Step 12).
- **Consequences:** Strong privacy, instant UX, zero hosting cost, works without internet. Cross-device sync is intentionally out of scope.

## ADR-002: Expo SDK (Managed / CNG) over Bare React Native CLI
- **Date:** 2026-12-20
- **Status:** Accepted
- **Context:** The user wants to build and understand the app step-by-step using the popular React Native ecosystem.
- **Decision:** Use Expo SDK 58 with Expo Router (`src/app/`) and Continuous Native Generation (no manual `ios/` or `android/` folders). Prefer Expo modules (`expo-sqlite`, `expo-haptics`, `expo-notifications`, `expo-file-system`, etc.) so testing works easily in Expo Go.
- **Consequences:** Fast setup and clean upgrades. Any future native-only package (e.g., `react-native-mmkv`, widgets) would require switching to a Development Build (`eas build` or `expo run:*`).

## ADR-003: React Native Reusables + NativeWind for UI
- **Date:** 2026-12-20
- **Status:** Accepted *(compatibility with Expo SDK 58 / RN 0.88.2 to be verified at Step 2 start)*
- **Context:** Compared React Native Reusables + NativeWind, gluestack-ui, React Native Paper, and Tamagui.
- **Decision:** Choose **React Native Reusables + NativeWind** (`shadcn/ui`-style copy-paste primitives in `src/components/ui/`) plus `lucide-react-native`.
- **Consequences:** Full code ownership, easy calm custom Islamic aesthetic, straightforward Light/Dark CSS tokens, lightweight bundle. Trade-off: requires initial Tailwind/NativeWind wiring and SDK compatibility check in Step 2.

## ADR-004: `expo-sqlite` + `AsyncStorage` + Zustand Storage Split
- **Date:** 2026-12-20
- **Status:** Accepted (Planned for Step 5)
- **Context:** Worship logs require historical date-range queries, streaks, and monthly aggregations, while preferences are small flat key-value settings. `react-native-mmkv` requires a development build.
- **Decision:** Use `expo-sqlite` for relational/historical data, `AsyncStorage` for flat settings, and `Zustand` for reactive UI state. Keep all SQL inside `src/db/`.
- **Consequences:** Works smoothly in Expo Go, clean query performance for charts/heatmaps, simple separation of concerns.

## ADR-005: Bilingual Support (`bn` & `en`) Added Early
- **Date:** 2026-12-20
- **Status:** Accepted (Planned for Step 4)
- **Context:** The user requested both Bangla and English support.
- **Decision:** Introduce `i18next` + `react-i18next` + a bundled Bangla font in Step 4 **before** feature screens are built (Steps 6–12).
- **Consequences:** Zero painful refactoring of hardcoded strings later; consistent typography and Bangla digit formatting across every feature screen.

## ADR-006: Offline Prayer Times (`adhan`) + Adjustable Hijri Offset
- **Date:** 2026-12-20
- **Status:** Accepted (Planned for Step 6)
- **Context:** Prayer times and Hijri date are essential context for an Amal Tracker, but the app must stay offline-first.
- **Decision:** Compute prayer times locally via `adhan` from a curated manual city selector (no forced GPS permission in MVP) and expose a Hijri offset (`-2` to `+2` days) to align with local moon sighting.
- **Consequences:** Instant offline operation, zero permission friction, accurate regional adjustment.

## ADR-007: Universal AI-Native Documentation (`AGENTS.md` + `docs/`)
- **Date:** 2026-12-20
- **Status:** Accepted
- **Context:** The user wants to work with any AI agent and keep the repo clear for future developers.
- **Decision:** Maintain `AGENTS.md` as the single source of truth (with thin pointers in `CLAUDE.md` and `.github/copilot-instructions.md`), plus concise English Markdown docs in `docs/` (`ARCHITECTURE.md`, `DATA_MODEL.md`, `ROADMAP.md`, `PROGRESS.md`, `DECISIONS.md`, `CONVENTIONS.md`, `CONTRIBUTING_AI.md`).
- **Consequences:** Any agent or developer can load minimal, accurate context without drift or duplicated rules. Docs must be updated at the end of each step.
