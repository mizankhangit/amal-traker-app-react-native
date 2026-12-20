# Coding Conventions, Security & Definition of Done

Follow these rules across all code added to **Amal Tracker**.

## 1. File & Naming Conventions

| Kind | Convention | Example |
| :--- | :--- | :--- |
| Route files (`src/app/`) | `kebab-case.tsx` | `amal-modal.tsx`, `(tabs)/tasbih.tsx` |
| UI & feature components | `kebab-case.tsx`, PascalCase export | `salah-card.tsx` → `export function SalahCard()` |
| Hooks | `use-*.ts` | `use-countdown.ts` |
| Utilities & DB modules | `kebab-case.ts` | `prayer-times.ts`, `salah-repo.ts` |
| Stores | `use-*-store.ts` | `use-amal-store.ts` |
| Types & schemas | `*.types.ts` / `*.schema.ts` | `amal.types.ts`, `backup.schema.ts` |
| Translation keys | `feature.section.key` | `salah.status.jamat`, `common.save` |

- Always import internal modules using the `@/` alias (e.g., `import { formatLocalDate } from '@/lib/date'`).
- Use named exports for components and helpers; use default exports **only** where Expo Router requires them (files inside `src/app/`).

## 2. TypeScript Rules

- `strict: true` is enabled in `tsconfig.json`.
- **No `any`** — use `unknown` + Zod parsing or proper union/generic types.
- **No silent type assertions** (`as Foo`) on external or persisted data (SQLite rows, AsyncStorage JSON, imported backup files) — validate with Zod or narrow explicitly.
- Derive shared TypeScript types from Zod schemas where helpful (`type AmalInput = z.infer<typeof amalSchema>`).

## 3. React & React Native Rules

- **Functional components only**; keep components small, readable, and single-purpose.
- **React Compiler is enabled** (`app.json` → `experiments.reactCompiler: true`): avoid mutating props/state objects or calling impure functions during render.
- Always use `SafeAreaView` (or `useSafeAreaInsets`) from `react-native-safe-area-context` — never React Native's deprecated built-in `SafeAreaView`.
- From **Step 4 onward**, never hardcode user-visible English/Bangla text inside screens or feature components; use `useTranslation()`.
- **Zero hardcoded design tokens (from Step 2 onward):** Never write raw hex/rgb/hsl colors or arbitrary spacing/radius/font-size/animation-duration values inside screens or components. Always consume semantic NativeWind token classes (`bg-background`, `text-foreground`, `bg-card`, `border-border`, `rounded-card`, etc.) or typed constants from `src/constants/theme.ts`. See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- **Consistent UI structure (from Step 2 onward):** Build screens using the shared layout primitives (`ScreenContainer`, `ScreenHeader`, `Section`, `SectionHeader`) and build `src/components/ui/` primitives with `cva` + `cn()`.
- Use `Pressable` (or the shared `AnimatedPressable`) with clear touch targets (`>= 44x44` pt) and accessibility labels (`accessibilityLabel`, `accessibilityRole`) on interactive controls.
- Use `YYYY-MM-DD` **local calendar dates** everywhere in worship logs (avoid `new Date().toISOString().slice(0, 10)`).

## 4. Security & Privacy Guardrails

Even in an offline-first app without a backend, enforce these rules strictly:

- **SQLite Safety:** Always use parameterized queries (`?` placeholders) via `expo-sqlite` async APIs. Never interpolate or concatenate strings into SQL statements.
- **Untrusted Input Validation:** Validate all form inputs and imported JSON backup files with strict **Zod** schemas (allow-listed enums, length/number bounds, `schemaVersion` check, max file size before parsing).
- **Safe File Handling:** When exporting/importing JSON backups, restrict allowed types (`.json`), validate content before mutating SQLite, and execute restores inside a single transaction.
- **Privacy by Default:** Do **not** log personal worship history, notes, or raw backup payloads using `console.log`. Keep error messages generic to users.
- **No Hidden Network/Telemetry:** Never add analytics, crash trackers, ads, hardcoded secrets, or unrequested HTTP calls.
- **No Unsafe JS:** Never use `eval`, `new Function`, or raw HTML rendering (`dangerouslySetInnerHTML`).
- **Destructive Actions:** Never use blocking native `alert()`/`confirm()` patterns on web/hybrid flows; use proper custom confirmation modals (from Step 2/8 onward) before deleting records or resetting data.

## 5. Error Handling

- Wrap SQLite, AsyncStorage, file I/O, and notification calls in `try/catch` inside `src/db/`, `src/lib/`, or `src/store/` and return typed results or localized user-friendly error keys.
- Never swallow errors silently without informing the caller or logging a non-sensitive diagnostic code in `__DEV__`.

## 6. Git Commit Style (Optional / Recommended)

Use small, clear Conventional Commits aligned with roadmap steps:

```text
chore: init expo sdk 58 project structure (step 1)
docs: add ai-native docs and agent guidelines
feat(ui): configure nativewind theme and reusable primitives (step 2)
feat(nav): add bottom tabs and amal modal skeleton (step 3)
```

## 7. Definition of Done (Checklist per Step)

A step is **NOT** done until all items pass:

- [ ] Changes stay strictly within the requested step scope (no unrequested future-step code).
- [ ] All code follows layer boundaries in [ARCHITECTURE.md](ARCHITECTURE.md).
- [ ] `npm run verify` (`tsc --noEmit` + `expo lint`) exits with code `0`.
- [ ] `npx expo-doctor` runs clean if dependencies or `app.json` changed.
- [ ] No personal data logged, no raw SQL concatenation, no unvalidated external JSON.
- [ ] [PROGRESS.md](PROGRESS.md) and [ROADMAP.md](ROADMAP.md) are updated.
- [ ] [DECISIONS.md](DECISIONS.md) is updated if any technical/library decision changed.
- [ ] User receives a concise summary explaining what changed, why it works, and how to test it manually in Expo Go.
