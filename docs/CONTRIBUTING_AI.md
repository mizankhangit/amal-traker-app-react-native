# AI-Native Development Playbook

This guide helps you work on **Amal Tracker** consistently with **any AI coding agent** (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, etc.) while keeping the codebase clean and easy to learn.

## 1. How the Repo Guides Every Agent

```text
AGENTS.md                       ← Universal rules (auto-loaded by most agents)
CLAUDE.md                       ← Points Claude Code to AGENTS.md
.github/copilot-instructions.md ← Points GitHub Copilot to AGENTS.md
docs/PROGRESS.md                ← Where we are RIGHT NOW + handoff prompt
docs/ROADMAP.md                 ← Exact spec for each of the 12 steps
docs/ARCHITECTURE.md            ← Folder & layer boundaries
docs/DATA_MODEL.md              ← SQLite, AsyncStorage, and backup format
docs/CONVENTIONS.md             ← Code style, security rules, DoD
docs/DECISIONS.md               ← Why each key choice was made
```

**Golden Rule:** Treat `docs/PROGRESS.md` like a relay baton. Every agent reads it first and updates it last.

## 2. Copy-Paste Prompt Templates

### A. Start the Next Roadmap Step
```text
Read AGENTS.md, docs/PROGRESS.md, docs/ROADMAP.md, and docs/CONVENTIONS.md.
Check package.json versions first.
Start Step <N> (<Step Title>).
1. Share a short plan (files to create/edit + packages to install + compatibility notes).
2. Implement ONLY Step <N> cleanly (no future-step code).
3. Run `npm run verify` (and `npx expo-doctor` if packages/app.json changed).
4. Update docs/PROGRESS.md and docs/ROADMAP.md.
5. Explain what each new file does simply and tell me how to test it on Expo Go.
```

### B. Fix a Bug
```text
Read AGENTS.md and docs/PROGRESS.md.
Bug: <describe what happened and paste the exact error message>.
Expected: <what should happen>.
Find the root cause first, apply the minimal fix following docs/CONVENTIONS.md, run `npm run verify`, and explain why it happened.
```

### C. Review Code Before Moving On
```text
Review our latest changes against docs/ARCHITECTURE.md and docs/CONVENTIONS.md.
Check specifically for:
- Layer violations (e.g., SQL outside src/db/ or hardcoded strings after Step 4)
- TypeScript safety / missing Zod validation
- Expo SDK 58 deprecations or Expo Go incompatibilities
- Security/privacy issues (SQL injection, logging user data, unsafe file paths)
- Over-engineering or dead code
Report concise findings ordered by severity before editing anything.
```

### D. Add a New Feature After MVP (Phase 2)
```text
Read AGENTS.md, docs/ARCHITECTURE.md, docs/DATA_MODEL.md, and docs/DECISIONS.md.
I want to add: <feature name & goal>.
Do not write code yet. Propose:
1. Small step-by-step plan
2. Any schema/migration updates needed (update DATA_MODEL.md draft)
3. New packages needed (with Expo Go compatibility check)
4. An ADR entry if this changes an architectural decision.
```

### E. Clean Session Handoff (Switching Agents Mid-Project)
```text
Summarize our current state and update docs/PROGRESS.md with:
- What is complete and verified
- Exact files modified in this session
- Any open issues, warnings, or compatibility blockers
- A ready-to-paste handoff prompt for the next agent.
```

## 3. Keeping Docs Accurate (Anti-Drift Rules)

- **One source of truth:** Never copy rules from `AGENTS.md` into other files — link to them instead.
- **Fact vs. Plan:** Always mark unbuilt schemas, libraries, or features as `Planned`. Move them to `Installed` / `Done` only after code & verification pass.
- **Update immediately:** Don't wait 3 steps to update `PROGRESS.md` or `DECISIONS.md`.
- **Keep docs concise:** Short, scannable Markdown beats long prose for both humans and LLM context windows.

## 4. Recommended Git Workflow (Per Step)

If you initialize Git (`git init`), commit cleanly after every verified step:

```bash
git status
git diff
npm run verify
git add .
git commit -m "feat: complete step <N> - <short summary>"
```

That way, if any agent ever takes a wrong turn, you can roll back cleanly in seconds.
