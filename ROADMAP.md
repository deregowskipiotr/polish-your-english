# Second Take — Engineering Roadmap & Production Guide

> **Instructions for IDE Agent (Gemini):**
> You are acting as a Senior Frontend Engineer building **Second Take**—a dark-only, local-first, 30-day English speaking & writing studio (B1/B2 → C1).
> Your goal is a **production-ready, zero-bug application**.
> Follow the **Execution Protocol** below without exception.

---

## Execution Protocol (MANDATORY FOR EVERY SECTION)

1. **One section at a time:** Never start the next section automatically.
2. **Implement cleanly:** Reuse existing components (`Badge`, `smoke-button`, `Card`) and adhere strictly to the Architectural Guardrails.
3. **Verify before reporting:** At the end of each section, run the section's tests and type-check via terminal (`npx tsc --noEmit` and `npx vitest run`). Fix every error or failing test before responding.
4. **End-of-Section Report:** When a section is complete, reply with:
   * **What was built:** Concise bullet list of files created/updated.
   * **Verification results:** Exact commands run and their real pass/fail output.
   * **GitHub Commit Proposition:** A short, precise Conventional Commit message summarizing what was actually done (ready for the author to commit).
5. **HARD STOP:** End every section reply with:
   > **STOP — Waiting for your confirmation to proceed to Section [N+1].**
   Never proceed until the user explicitly confirms.

---

## 0. Mandatory Pre-Flight: Workspace Audit

Before writing any code, inspect the project root and `src/` directory:

1. **Inspect existing components:** The author has already created **`Badge`**, **`smoke-button`**, and **`Card`** components. Locate them, read their exact file paths, prop APIs, and styling conventions. **Reuse and compose these components everywhere—never duplicate or replace them.**
2. **Inspect styling:** Locate the existing Tailwind v4 CSS entry file (`@theme`, `--color-main`, `--color-accent`, `.surface-smoked`, `.surface-smoked-copper`, `.btn-smoked-sheen`, `.btn-smoked-ambient`). Preserve the exact color palette and typography (`Merriweather` + `Manrope`).
3. **Inspect dependencies & scripts:** Check `package.json` (`Vite`, `React`, `TypeScript`, `Zustand`, `Zod`, `Dexie`, `Vitest`). Only install missing approved packages when a section explicitly requires them (`lucide-react`, `framer-motion`, `@radix-ui/react-popover`, `@radix-ui/react-dialog`, `fake-indexeddb`).

**Audit Gate:** Report your findings (existing component paths/APIs, CSS file path, missing packages) and **STOP** for confirmation before starting Section 1.

---

## Architectural Guardrails (Non-Negotiable)

* **Local-first only:** IndexedDB via Dexie. No backend, no auth, no AI APIs.
* **Visual discipline:**
  * Dark-only obsidian/copper palette (`#050508` ground, `#e7951f` accent, `#f0effe` primary text, `#9a98ad` muted text).
  * `1px` borders, max `rounded-md` (`6px`) everywhere—**one single `rounded-full` exception** for the studio `RecordControl` button.
  * Max letter-spacing `0.05em` (`tracking-wider`).
  * **No scale-up on hover** anywhere.
  * **Contrast rule:** Never place `#f0effe` text on solid `#e7951f` fills (use `#050508` on solid copper). Reserve `--color-subtle` (`#626073`) strictly for disabled/locked states and decorative hairlines—never for readable copy.
  * Use `.tabular` (`font-variant-numeric: tabular-nums`) on timers, word counts, day numbers, and attempt counters.
* **6-Step Active Flow:** `Brief` is merged into the Journey hero card. In-session stages are:
  `Take 1 → Toolkit → Take 2 → Compare → Test → Recap`.
* **No fake results:** Never claim tests, type-checks, or builds passed unless you actually executed them in the terminal and observed passing output.

---

## Section 1 — Design Tokens & Missing UI Primitives

**Dev Role:** Design Systems Engineer

### Scope & Implementation
1. **Extend CSS tokens** (without altering existing palette variables):
   * Add reusable border/wash/layout tokens to `@theme`: `--color-border-hairline`, `--color-border-strong`, `--color-border-copper`, `--color-match-wash`, `--radius-sm`, `--radius-md`, `--tracking-wider`, `--spacing-control-min` (`2.75rem`).
   * Add `.tabular { font-variant-numeric: tabular-nums; }` and global `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }`.
2. **Audit & wire existing primitives:** Export existing `Badge`, `smoke-button`, and `Card` cleanly from `src/components/ui/index.ts`.
3. **Build remaining domain-agnostic primitives** in `src/components/ui/`:
   * `Checkbox.tsx`: Smoked obsidian `rounded-sm` box (`1px` hairline border), fills `#e7951f` with `#050508` checkmark when checked. Supports keyboard `Space` and `aria-checked`.
   * `ProgressSegments.tsx`: 6-segment horizontal bar for the Test stage (copper fill for passed, muted outline + `×` marker for missed, subtle border for remaining).
   * `Overlays.tsx`: Thin accessible wrappers around `@radix-ui/react-popover` and `@radix-ui/react-dialog` styled with `--color-smoke-elevated` and `1px` hairline borders.

### Section Tests (Run & Verify)
1. `Checkbox` toggles via click and keyboard `Space`, exposing accurate `aria-checked` state.
2. `ProgressSegments` renders exactly 6 segments and applies distinct accessible labels/states for `passed`, `missed`, and `pending`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(ui): add design system tokens and core accessible primitives`).
* **STOP and wait for user confirmation.**

---

## Section 2 — Domain Logic, Zod Schemas & Seed Content

**Dev Role:** Domain / Core Logic Engineer

### Scope & Implementation
Create pure TypeScript modules in `src/domain/` (zero React or Dexie imports):
1. `schemas.ts`: Zod schemas for:
   * `DayContent` (`dayId` 1–30, `dayType: 'standard' | 'review' | 'retake'`, `title`, `modalityLabel`, `prompt`, `wordTarget`, `grammarTitle`, `grammarNote`, `tryIt` [2 closed-ended items], `phrases` [5–6 strings], `selfChecks` [3 strings], `testBank` [6–10 closed-ended items with `id`, `prompt`, `options`, `correctIndex`, `rationale`], `recapSummary`).
   * `DayProgress` (`dayId`, `status`, `take1Text`, `take2Text`, `pinnedPhrases` [max 3], `selfChecks`, `testAttempts`, `passedAt`, `futureNote`, `updatedAt`).
   * `BackupManifest` (`version`, `exportedAt`, `progress: DayProgress[]`).
2. `unlockRules.ts`: Pure derivation of each day's state (`locked | today | in_progress | passed`). Day 1 is unlocked by default; Day `N+1` unlocks only when Day `N` has `status === 'passed'`.
3. `testEngine.ts`:
   * `drawTestSet(bank, previousMissedIds)`: Draws 6 questions from the 6–10 item bank, prioritizing `previousMissedIds`, and shuffles both question order and option order (remapping `correctIndex` safely).
   * `gradeTest(questions, answers)`: Returns `{ score, total: 6, passed: score === 6, missedIds }`.
4. `phraseMatcher.ts`: Case-insensitive exact-substring matcher returning text segments (`{ text, matched: boolean }[]`) for highlighting pinned phrases in `Compare`.
5. `wordCounter.ts`: Trims and splits on whitespace cleanly to return accurate word counts.
6. `src/content/day-01.ts` & `day-02.ts`: Two complete, realistic seed days for development and testing.

### Section Tests (Run & Verify)
1. `testEngine`: Draws 6 unique items, prioritizes previously missed IDs on retry, shuffles options while preserving `correctIndex`, and requires `6/6` to pass.
2. `unlockRules`: Correctly derives `today`, `locked`, and `passed` across boundary states (Day 1 fresh start, Day 4 in-progress, Day 30 completed).
3. `phraseMatcher` & `schemas`: Matches exact phrases case-insensitively without breaking on punctuation, and validates `day-01` / `day-02` against `DayContentSchema`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(domain): implement Zod schemas, unlock rules, test engine, and phrase matcher`).
* **STOP and wait for user confirmation.**

---

## Section 3 — Local-First Persistence Layer (Dexie)

**Dev Role:** Data / Storage Engineer

### Scope & Implementation
Build `src/data/` using Dexie (keep binary audio isolated from lightweight progress records):
1. `db.ts`: Define `SecondTakeDB` with three tables:
   * `progress`: primary key `dayId` (stores text drafts, pins, checks, attempts, notes, status).
   * `recordings`: compound primary key `[dayId+take]` (`take: 1 | 2`), stores `{ dayId, take, blob, mimeType, durationSec, createdAt }`.
   * `meta`: key-value table (`lastBackupAt`, `storagePersisted`).
2. `repositories.ts`:
   * `getAllProgress()`, `getDayProgress(dayId)`, `upsertDraft(dayId, partial)`.
   * `saveRecording(dayId, take, payload)` and `getRecording(dayId, take)`.
   * `passDayAtomically(dayId, testAttempts)`: Runs inside a Dexie `transaction('rw', db.progress, ...)` to mark Day `N` as `passed` with `passedAt` timestamp.
   * `clearAudioOnly()`: Clears `recordings` table while leaving `progress` and `meta` untouched.
   * `replaceAllProgress(validatedManifest)`: Atomic clear + bulkPut for verified backup imports.
   * Quietly call `navigator.storage?.persist?.()` on first write.

### Section Tests (Run & Verify with `fake-indexeddb`)
1. `passDayAtomically` persists `passed` status and `passedAt` without wiping existing `take1Text`, `take2Text`, or `pinnedPhrases`.
2. `clearAudioOnly` removes all `recordings` blobs while preserving all `progress` records intact.
3. `replaceAllProgress` atomically replaces stored progress from a Zod-validated backup payload.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(data): set up Dexie schema, isolated audio blob storage, and atomic repositories`).
* **STOP and wait for user confirmation.**

---

## Section 4 — Routing, State Stores & Audio Studio Engine

**Dev Role:** Core Frontend / Media Engineer

### Scope & Implementation
1. `src/hooks/useHashRoute.ts`: Zero-dependency hash router supporting `#/`, `#/day/:id/:stage`, and `#/archive/:id/:tab` (`compare | toolkit | recap`). Guards locked days by redirecting to `#/`.
2. `src/state/appStore.ts`: Minimal Zustand store holding hydrated `DayProgress[]` summary and refresh trigger (Dexie remains the sole source of truth).
3. `src/state/sessionStore.ts`: Active day draft buffer with `saveStatus: 'idle' | 'saving' | 'saved' | 'error'`, debounced IndexedDB flush (`~500ms`), plus immediate flush on `blur` and `visibilitychange`.
4. `src/hooks/useAudioRecorder.ts`:
   * Probes `MediaRecorder.isTypeSupported()` (`audio/webm;codecs=opus` → `audio/mp4` fallback for iOS Safari).
   * Streams Web Audio `AnalyserNode` amplitude into a single CSS variable (`--mic-level`) via `requestAnimationFrame` (zero React re-renders per frame; disabled under `prefers-reduced-motion`).
   * Handles permission denial, `inactive`/`error` interruptions (mobile app switching), and `beforeunload` warning only while recording.
5. `src/components/studio/`:
   * `RecordControl.tsx`: The **only** `rounded-full` button; displays `--mic-level` copper halo, `tabular` timer, and post-stop playback preview.
   * `AudioPlayerBar.tsx`: Play/pause button with `2px` copper hairline progress (`transform: scaleX(progress)`) and `tabular` elapsed/total duration.
   * `PhraseChip.tsx`: Toggleable pin chip with `Pin`/`Check` icon, `aria-pressed`, and Framer Motion `layout` support.
   * `WordCountTextarea.tsx`: `16px` (`text-base`) minimum font size on mobile (prevents iOS zoom), soft word target readout (`84 / 80 words`).
   * `PromptReminder.tsx`: Collapsible 1-line brief reminder for `Take 1` and `Take 2`.

### Section Tests (Run & Verify)
1. `useHashRoute` parses valid routes and blocks navigation into locked days.
2. `sessionStore` debounces rapid text edits into a single Dexie write and flushes immediately on `flushNow()`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(studio): add hash routing, debounced session store, and MediaRecorder audio controls`).
* **STOP and wait for user confirmation.**

---

## Section 5 — Journey Hub & Session Shell

**Dev Role:** Feature UI Engineer

### Scope & Implementation
Reuse existing `Card`, `Badge`, and `smoke-button` components throughout:
1. `src/features/journey/JourneyView.tsx`:
   * **Top bar:** `Second Take` wordmark + single collapsed `Backup` trigger (wired to Section 7).
   * **Responsive layout:** 2-column on `lg+` (`DayHeroCard` left | `DayGrid` right); stacked on `< lg` with `DayHeroCard` **above** `DayGrid`.
2. `DayHeroCard.tsx`:
   * Shows `DAY N` (`Badge`), plain-language modality (`Speaking + Email · ~20 min`), serif title, prompt, grammar focus, optional **yesterday's note** (if Day `N-1` has `futureNote`), and one primary `smoke-button` (`Start Take 1` or `Resume [Stage]`).
3. `DayGrid.tsx`:
   * `1–30` matrix (`6×5` desktop, `5×6` mobile) with `tabular` numbers.
   * Quiet `Passed` tiles (`--color-smoke`, hairline border, muted check/dot) so `Today` holds the sole bright copper border.
   * Labels `Review` on Days 7, 14, 21, 28 and `Retake 1` on Day 30.
   * Clicking `Passed` opens `#/archive/:id/compare`; clicking `Locked` shows a quiet inline message (`Complete Day N to unlock`).
4. `src/features/session/SessionShell.tsx`:
   * Slim header: `← Journey` button on left; 6-step linear text nav (`Take 1 · Toolkit · Take 2 · Compare · Test · Recap`) on `md+` (completed steps clickable, future steps disabled) collapsing to `Day N · Step X of 6` with jump popover on mobile.
   * Shared footer slot for stage-advance CTAs + subtle `aria-live="polite"` status announcer.

### Section Tests (Run & Verify)
1. `JourneyView` renders Day 1 as `Today` on fresh state, displays yesterday's `futureNote` when present, and navigates to Archive when clicking a `Passed` tile.
2. `SessionShell` disables unreached future steps and marks the active stage with `aria-current="step"`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(journey): build Journey hub, 30-day grid, and 6-step SessionShell`).
* **STOP and wait for user confirmation.**

---

## Section 6 — Core 6-Stage Studio Flow

**Dev Role:** Product Flow Engineer

### Scope & Implementation
Implement all 6 stages inside `src/features/session/stages/` with `AnimatePresence mode="wait"` (`180ms` opacity crossfade):
1. `Take1Stage.tsx`: `01 · Say it` (`RecordControl`) + `02 · Write it` (`WordCountTextarea`), collapsible `PromptReminder`, optional **text-only / commute mode** toggle if mic is unavailable, and shared footer CTA (`Continue to Toolkit`) displaying readiness (`Audio 0:48 · 84 / 80 words`).
2. `ToolkitStage.tsx`: Collapsible Take 1 replay bar at top; grammar contrast + 2 optional closed-ended `Try it` tap chips with instant 1-line rationale; `Pin three phrases` (`3 / 3 pinned` counter + `PhraseChip` list); shared footer CTA (`Go to Take 2`, enabled at 3 pins).
3. `Take2Stage.tsx`: Displays the 3 pinned phrases (docked into a compact sticky pill strip above the focused textarea on mobile using `dvh` / `visualViewport`), `RecordControl`, `WordCountTextarea` with quiet optional `Copy Take 1 to edit` link, and `Save and compare` CTA.
4. `CompareStage.tsx`: Side-by-side on `lg+` (stacked on mobile). Dimmed `Take 1` (body text floored at `--color-muted`) vs. copper-washed `Take 2` (`.surface-smoked-copper`). Mutually exclusive `AudioPlayerBar` instances, exact-match highlights via `phraseMatcher` (labeled `Exact phrase matches`), 3 optional smoked `Checkbox` self-checks, and `Take the test` CTA.
5. `TestStage.tsx`: `ProgressSegments` + `Attempt N`, 6 closed-ended items via `testEngine` (`role="radiogroup"`), `✓` / `×` icons + rationales. On `< 6/6`: show *"5 of 6. One to go."* (or score), missed-item review, `Review the toolkit`, and `Retry 6 questions`. On `6/6`: call `passDayAtomically()` and advance to `Recap`.
6. `RecapStage.tsx`: Concise takeaway, factual session stats, optional *"One note to your future self"* (auto-saved on blur with inline `Saved`), and balanced `Stop for today` + `Start day N+1` actions.

### Section Tests (Run & Verify)
1. `ToolkitStage` enforces selecting up to 3 pinned phrases and enables `Go to Take 2` once 3 are pinned.
2. `CompareStage` highlights exact pinned phrases in Take 2 and ensures playing Take 2 pauses Take 1.
3. `TestStage` shows instant retry on `5/6` without unlocking Day `N+1`, and unlocks Day `N+1` on `6/6`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(session): implement 6-stage studio flow from Take 1 through Recap`).
* **STOP and wait for user confirmation.**

---

## Section 7 — Archive View, Backup System & 30-Day Curriculum

**Dev Role:** Content & Resilience Engineer

### Scope & Implementation
1. `src/features/archive/ArchiveDayView.tsx`: Read-only view for completed days with clean tab switch (`Compare · Toolkit · Recap`) and `← Journey` return.
2. `src/features/backup/`:
   * `BackupMenu.tsx`: Radix `Popover` triggered from Journey header showing `Export backup (JSON)`, `Import backup`, last backup date, approximate `navigator.storage.estimate()` usage, and `Clear audio only` (with confirmation dialog). Note clearly that JSON backup covers drafts, pins, notes, and test history (not audio blobs).
   * `ImportPreviewDialog.tsx`: Validates uploaded JSON with `BackupManifestSchema`, previews export date + completed day count, rejects malformed files gracefully, and requires explicit confirmation before `replaceAllProgress()`.
3. `src/content/day-03.ts` … `day-30.ts`:
   * Author remaining 28 days (B1/B2 → C1 progression).
   * Days `7, 14, 21, 28` (`dayType: 'review'`) synthesize prior week's grammar/phrases.
   * Day `30` (`dayType: 'retake'`) surfaces Day 1's saved Take 1 alongside Day 30 inside `CompareStage`.
   * Export `DAYS_CONTENT` array from `src/content/index.ts`.

### Section Tests (Run & Verify)
1. `BackupMenu` / import flow rejects invalid JSON via Zod without mutating Dexie, and restores valid manifests after confirmation.
2. Content integrity test: Loops through all 30 entries in `DAYS_CONTENT`, asserting every day passes `DayContentSchema`, has unique `dayId` `1..30`, at least 5 phrases, and 6–10 valid test items.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `feat(content,backup): add read-only archive, JSON backup menu, and full 30-day curriculum`).
* **STOP and wait for user confirmation.**

---

## Section 8 — Accessibility, Mobile Ergonomics & Polish

**Dev Role:** UI / UX Polish Engineer

### Scope & Implementation
1. **Accessibility pass:**
   * Verify zero `#f0effe` text on solid `#e7951f` fills and zero readable text on `--color-subtle`.
   * Verify full keyboard-only traversal (`Tab`, `Enter`, `Space` for Compare playback outside inputs, `ArrowUp/Down` in Test, `Escape` on overlays).
   * Wrap app root in `<MotionConfig reducedMotion="user">`.
2. **Mobile & Safari ergonomics:**
   * Verify `16px` (`text-base`) minimum font size on all inputs/textareas to prevent iOS Safari auto-zoom.
   * Verify `Take 2` sticky pinned-phrase strip stays visible above mobile soft keyboards (`dvh` / `visualViewport`).
   * Ensure `backdrop-filter` glass panels remain smooth on mobile viewports (reduce blur below `md` if needed).

### Section Tests (Run & Verify)
1. Accessible role/label assertions across `JourneyView`, `Take1Stage`, and `TestStage` (headings, `aria-current="step"`, `aria-pressed`, `role="radiogroup"`, `aria-live`).
2. Keyboard interaction test confirming `Space` toggles Compare playback when focus is outside inputs, and does not hijack typing inside `<textarea>`.

### Section Exit Gate
* Run `npx tsc --noEmit` and `npx vitest run`.
* Propose a precise commit (e.g., `chore(a11y,polish): finalize keyboard navigation, reduced motion, and mobile ergonomics`).
* **STOP and wait for user confirmation.**

---

## Section 9 — FINAL PRODUCTION READINESS & 5-TEST VERIFICATION GATE

**Dev Role:** Release / QA Lead

> **Goal:** Prove the entire application is **zero-bug and deployment-ready**. Run the full test suite, type-checker, and production build, plus **5 Crucial End-to-End / System Tests** covering the highest-risk paths.

### The 5 Crucial Production Tests

1. **Crucial Test 1 — Full Day Lifecycle & Atomic Unlock:**
   * Simulate a complete user session from Day 1 (`Take 1` draft + audio/text-only → `Toolkit` pin 3 phrases → `Take 2` rewrite → `Compare` match highlight → `Test` 5/6 fail & retry → `Test` 6/6 pass → `Recap` future note).
   * *Assert:* Day 1 becomes `passed`, Day 2 unlocks to `today`, and Day 1's `futureNote` appears on Day 2's Journey hero card.
2. **Crucial Test 2 — Persistence & Reload Resilience:**
   * Write drafts, pin 3 phrases, and save a recording blob in Dexie, then simulate a full store re-hydration / reload.
   * *Assert:* Zero data loss; `Resume [Stage]` restores exact drafts, pins, and audio metadata.
3. **Crucial Test 3 — Backup Export, Malformed Rejection & Clean Restore:**
   * Export progress to JSON, attempt to import corrupted/invalid JSON (assert clean rejection and zero Dexie mutation), then import the valid JSON into a cleared DB.
   * *Assert:* All completed days, drafts, pins, and notes restore identically.
4. **Crucial Test 4 — 30-Day Curriculum Integrity & Special Days:**
   * Validate all 30 days against `DayContentSchema`, verify Days `7, 14, 21, 28` have `dayType: 'review'`, Day `30` has `dayType: 'retake'`, and every day's `testBank` draws 6 valid unique questions with valid `correctIndex`.
5. **Crucial Test 5 — Production Build, Zero Type Errors & Zero Console Errors:**
   * Execute `npx tsc --noEmit`, `npx vitest run`, and `npm run build`.
   * *Assert:* Exit code `0` on all three commands, zero TypeScript errors, zero failing tests, and clean `dist/` production bundle generated.

### Mandatory Final Verification Report Format

At the end of Section 9, present this exact summary table filled with **real observed results**:

| Check | What Was Tested | Exact Result | Status |
| :--- | :--- | :--- | :--- |
| **Test 1** | Full Day 1→2 Lifecycle & 6/6 Atomic Unlock | *(exact test result)* | PASS / FAIL |
| **Test 2** | IndexedDB Persistence & Reload Recovery | *(exact test result)* | PASS / FAIL |
| **Test 3** | Backup Export, Invalid Rejection & Restore | *(exact test result)* | PASS / FAIL |
| **Test 4** | All 30 Days Schema & Special Day Integrity | *(exact test result)* | PASS / FAIL |
| **Test 5** | `tsc --noEmit`, `vitest run`, `npm run build` | *(exact counts & build output)* | PASS / FAIL |

* If **all 5 checks PASS**, provide the final release commit proposition (e.g., `chore(release): verify full test suite and production build for v1.0`) and confirm the app is **ready for deployment**.
* If **any check FAILS**, list the exact bug, fix it immediately, re-run all 5 checks, and do not clear for deployment until all 5 are green.