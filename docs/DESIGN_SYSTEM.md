# Design System & UX Guidelines — Amal Tracker

This document defines the visual language, usability standards, and micro-interaction craft for **Amal Tracker**. Every screen from Step 2 onward must feel **calm, modern, clean, warm, and deeply respectful of focus during worship** — never cluttered, loud, or gimmicky.

## 1. Design Principles

1. **Calm Sanctuary Aesthetic:** Generous whitespace, soft warm surfaces, crisp visual hierarchy, zero visual noise or aggressive gamification guilt.
2. **One-Handed, Effortless UX:** Primary daily actions (marking Salah, incrementing Amal, tapping Tasbih) sit comfortably in the thumb zone with large `>= 44×44 pt` hit areas.
3. **Instant Clarity:** A user should understand today's progress, current/next prayer, and next action in under **2 seconds**.
4. **Purposeful Micro-Interactions:** Subtle, responsive feedback confirms every tap without slowing the user down — tactile, never distracting.
5. **Bilingual Polish (BN + EN):** Every layout must look balanced in both Bangla (`bn` — slightly taller line heights) and English (`en`), with no clipped descenders or overflowing buttons.
6. **Accessible & Comfortable Night Use:** High contrast ratios (`>= 4.5:1` for body text), Dark Mode tuned for low glare (Tahajjud / Fajr / Isha), and respect for the OS **Reduce Motion** setting.

---

## 2. Zero Hardcoded Design Values Rule (MANDATORY)

To guarantee visual consistency and make re-theming effortless from one place:

- **NEVER hardcode colors** (`#hex`, `rgb()`, `hsl()`, named colors) inside `src/app/` or `src/components/`.
- **NEVER use arbitrary magic values** for spacing, border radius, font sizes, icon sizes, or animation timings (e.g., avoid `p-[17px]`, `rounded-[19px]`, `text-[15px]`, raw `duration: 215`).
- **Single Source of Truth:** Raw design values live **ONLY** in:
  1. `src/global.css` — semantic CSS variables (`--background`, `--card`, `--primary`, `--gold`, Salah status tokens, etc.) for Light & Dark modes.
  2. `tailwind.config.js` — maps CSS variables and named spacing/radius/font tokens to Tailwind utility classes.
  3. `src/constants/theme.ts` — typed runtime constants for APIs that cannot read Tailwind classes (React Navigation theme, SVG strokes, tab bar icons, `ICON_SIZE`, `RADIUS`, `SPACING`, `MOTION` spring/duration presets).
- **Changing the entire app look** (palette, roundness, spacing rhythm, or animation feel) must only require editing those token files — never hunting across screens.

### Standard Screen & Component Structure

Every screen uses the exact same layout primitives (introduced in Step 2):

```text
ScreenContainer   → SafeAreaView + semantic bg-background + standard horizontal padding + scroll
  ScreenHeader    → consistent title, optional subtitle, optional right action
  Section         → standard vertical rhythm gap
    SectionHeader → consistent heading + optional action link
    Card / Row    → semantic bg-card, border border-border, standard radius & padding
```

Every primitive in `src/components/ui/` follows the same structure:
1. Variants declared via `cva(...)` using semantic token classes only.
2. Typed props extending React Native primitive props + optional `className`.
3. Class merging exclusively via `cn(...)` (`src/lib/utils.ts`).
4. `THEME` / `MOTION` constants for non-CSS props (icons, SVGs, Reanimated springs/timings).
5. Proper `accessibilityRole` / `accessibilityLabel` and `>= 44×44 pt` hit target.

---

## 3. Color System (Light & Dark Mode Tokens)

Semantic CSS tokens (wired in Step 2 via NativeWind `src/global.css` and mirrored in `src/constants/theme.ts`):

| Token | Light Mode ("Warm Paper") | Dark Mode ("Night Sanctuary") | Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#F7F5F0` (Warm Cream) | `#0C1512` (Deep Charcoal-Emerald) | Screen canvas |
| `--card` | `#FFFFFF` | `#13211C` | Elevated cards & sheets |
| `--foreground` | `#112A22` (Deep Ink Green) | `#EDF5F1` | Primary text & titles |
| `--muted` | `#EFECE5` | `#1A2B25` | Subtle surfaces, segmented pills |
| `--muted-foreground` | `#5C6B66` | `#99AFA6` | Captions, hints, secondary metadata |
| `--primary` | `#0F5132` (Deep Emerald) | `#34A874` (Soft Luminous Emerald) | Primary CTAs, active tabs, completion rings |
| `--primary-foreground` | `#FFFFFF` | `#07140F` | Text/icons on primary |
| `--accent` | `#E6F4EE` (Soft Sage) | `#1B3A2E` | Active status pills, subtle highlights |
| `--accent-foreground` | `#0F5132` | `#7BE0B2` | Text/icons on sage |
| `--gold` | `#B88A3B` (Muted Warm Gold) | `#D4AF6A` | Streaks, milestones, gentle celebration |
| `--border` | `#E5E1D8` | `#233830` | Hairline card/row dividers |
| `--destructive` | `#B42318` | `#F06A5E` | Delete / reset actions (used sparingly) |
| `--status-jamat` | `#0F5132` | `#34A874` | Salah status: Jamat |
| `--status-performed` | `#198754` | `#4DC28A` | Salah status: Performed |
| `--status-qaza` | `#B87D14` | `#E3B252` | Salah status: Qaza |
| `--status-missed` | `#9E4A4A` | `#D88A8A` | Salah status: Missed (calm, not harsh red) |

---

## 4. Typography & Spacing Tokens

- **English Font:** System sans-serif (clean native feel on iOS & Android).
- **Bangla Font:** Bundled Google Font (*Hind Siliguri* or *Noto Sans Bengali*) loaded via `expo-font` in Step 4.
- **Bangla Line Height:** Add `~15–20%` extra vertical breathing room vs. English so Bengali matras (`ি`, `ী`, `ু`, `ূ`, `ৃ`) never clip.
- **Numeric Style:** Use `tabular-nums` (`font-variant: ['tabular-nums']`) for prayer countdowns, Tasbih counters, and percentages so digits never jump horizontally as they change.

| Scale | Size / Weight | Use |
| :--- | :--- | :--- |
| Display / Counter | `48–64px` Bold | Tasbih main count |
| Screen Title | `24–28px` Bold | Tab headers |
| Section Heading | `16–18px` SemiBold | "Today's Salah", "Daily Amal" |
| Card Title | `15–16px` SemiBold | Prayer name, Amal name |
| Body | `14–15px` Regular | Descriptions, settings labels |
| Caption / Badge | `12px` Medium | Hijri date, status pills, streak labels |

### Layout Rhythm
- **Screen padding:** `16px–20px` horizontal
- **Section gap:** `20px–24px` vertical
- **Card padding:** `16px`
- **Card radius:** `16px–20px` (soft, modern, consistent)
- **Pill / Badge radius:** `9999px`
- **Borders & Depth:** Prefer crisp `1px` borders (`--border`) + very soft shadows (avoid heavy black drop shadows).

---

## 5. Micro-Interaction Catalog (`react-native-reanimated 4` + `expo-haptics`)

Every interactive element should feel responsive and alive while remaining subtle and fast (`120–320ms`):

| Element | Interaction / Motion | Haptic (when enabled) |
| :--- | :--- | :--- |
| **Buttons & Cards** | Subtle press scale (`0.97` → `1.0`) with crisp spring | None (light only for key actions) |
| **Salah Status Pill** | Smooth background/scale pop when switching status (`jamat` / `performed` / `qaza` / `missed`) | `Light` impact |
| **Amal Checkbox** | Animated check pop + subtle row opacity/tint settle | `Light` impact |
| **Amal Counter (`+`)** | Smooth progress bar width transition + quick digit bounce | `Light` impact (`Success` at goal) |
| **Digital Tasbih** | Concentric ripple/scale pulse on tap, smooth SVG progress ring sweep, celebratory gentle pulse on target (`33`/`100`) | `Light` per tap, `Success` notification at target |
| **Today Progress Ring / Bar** | Smoothly animates percentage fill as items complete | — |
| **Date Switcher** | Gentle horizontal fade/slide transition when changing days | `Selection` |
| **Tab Icons** | Subtle active icon scale (`1.0` → `1.08`) + smooth tint shift | `Selection` |
| **Theme / Language Toggle** | Smooth thumb slide + clean surface transition | `Selection` |
| **Screen & List Entry** | Soft staggered fade-in (`FadeInDown` ~180–240ms, small `8px` offset) | — |
| **Empty / Error States** | Calm icon + short helpful message + single clear CTA button | — |
| **Toasts / Undo Feedback** | Gentle non-blocking toast for actions like "Amal archived" or "Backup exported" | — |

### Motion Rules
- Run animations on the **UI thread** with Reanimated 4 (no JS-thread `setInterval` frame animations).
- Respect OS **Reduce Motion** (`useReducedMotion()` from `react-native-reanimated`): degrade springs/slides to instant or simple fades.
- Keep durations short and dignified — worship apps should feel serene, never bouncy or gamey.
- Never show distracting confetti bursts; use refined emerald/gold ring pulses and gentle glow accents for milestones.

---

## 6. UX Quality Checklist (Applied to Every Feature Screen)

- [ ] **Zero hardcoded colors, spacing, radius, font sizes, or animation timings** outside `src/global.css`, `tailwind.config.js`, and `src/constants/theme.ts`.
- [ ] Follows the standard `ScreenContainer` → `ScreenHeader` → `Section` → `Card` layout structure.
- [ ] Works comfortably in **Light** and **Dark** mode.
- [ ] Tested with both **Bangla (`bn`)** and **English (`en`)** text lengths.
- [ ] Minimum `44×44 pt` touch targets on all buttons, pills, and icons.
- [ ] Safe area handled cleanly on notched iOS devices and Android navigation bars.
- [ ] Clear **Empty**, **Loading** (minimal/instant for local SQLite), and **Error** states.
- [ ] Subtle haptic + Reanimated feedback wired where appropriate.
- [ ] `accessibilityRole` and `accessibilityLabel` added on interactive elements.
- [ ] No blocking native `alert()`/`confirm()` — use calm in-app confirmation sheets/modals.
