# Polish your English

A dark-only, local-first **30-day English studio** built for B1/B2 learners pushing toward C1.

Most language apps reward passive recognition. You understand more English than you can confidently say or write—until you actually have to produce it. Second Take flips the loop into a quiet, focused 20-minute daily session modeled after a late-night recording studio: attempt it rough, learn the sharper phrasing, redo it immediately, compare both takes side by side, and prove it on a 6-question check.

No accounts. No backend. No streaks, XP, or AI feedback. Everything lives in your browser.

---

## How the Daily Loop Works

Each day unlocks after completing the previous one and scoring **6/6** on the end-of-day check. Completed days remain accessible in a read-only archive.

1. **Take 1** — Record a 60–90s voice message and write the companion email unassisted. *(Optional text-only mode available when you can't use a mic.)*
2. **Toolkit** — Review the target grammar contrast, try two quick checks, replay Take 1, and **pin 3 phrases** to carry into your redo.
3. **Take 2** — Re-record and rewrite the same prompt using your 3 pinned phrases (kept visible in a sticky strip on mobile).
4. **Compare** — Play dimmed Take 1 against copper-washed Take 2, inspect exact phrase matches, and run through an optional self-check.
5. **Test** — Answer 6 closed-ended items drawn from a compact 6–10 question bank. Score 5/6? Read the rationale and retry immediately with a freshly shuffled set.
6. **Recap** — Review your stats and leave a short note to your future self, surfaced on the next day's brief.

Days **7, 14, 21, and 28** act as weekly reviews; **Day 30** brings back your original Day 1 take for a full-month comparison.

---

## Tech Stack

- **UI & Build:** React, TypeScript, Vite, Tailwind CSS v4
- **State & Validation:** Zustand, Zod
- **Local Persistence:** Dexie (IndexedDB, with audio blobs isolated from text progress records)
- **Motion & Accessibility:** Framer Motion (`reducedMotion="user"`), Radix UI (Popover, Dialog), Lucide React
- **Audio:** Web Audio API (`AnalyserNode` live mic-level ring) & `MediaRecorder` (`opus` with `audio/mp4` fallback for iOS Safari)
- **Testing:** Vitest, `fake-indexeddb`

---

## Local-First & Privacy

- All drafts, pinned phrases, self-checks, test attempts, notes, and recordings stay inside your browser's **IndexedDB**.
- **JSON Backup:** Export and import your progress anytime from the `Backup` menu in the header. Imports are validated with Zod and previewed before replacing local data. *(Note: JSON backups include drafts, pins, notes, and test history—not binary audio blobs.)*
- **Storage control:** Check approximate browser storage usage and clear audio recordings only without losing your written work or unlocked days.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Scripts

```bash
npm run dev        # Run local dev server
npm run build      # Create production bundle in dist/
npm run preview    # Preview the production build locally
npx tsc --noEmit   # Run TypeScript type-checking
npx vitest run     # Execute unit and integration tests
```

---

## Project Structure

```text
src/
├── content/          # Static 30-day curriculum (day-01.ts … day-30.ts)
├── domain/           # Pure TS logic: Zod schemas, unlock rules, test engine, phrase matcher
├── data/             # Dexie schema (progress, recordings, meta) & atomic repositories
├── state/            # Minimal Zustand stores (hydrated summary & debounced session buffer)
├── hooks/            # Hash router, MediaRecorder audio engine, backup helpers
├── ui/               # Reusable design-system primitives (Badge, Button, Card, Checkbox, Overlays)
├── components/
│   └── studio/       # Product-specific controls (RecordControl, AudioPlayerBar, PhraseChip)
└── features/         # Screens: journey, session (6 stages), archive, backup
```

---

## License

MIT