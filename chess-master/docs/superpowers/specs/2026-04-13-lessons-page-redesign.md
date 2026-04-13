# Lessons Page Redesign — Design Spec

**Date:** 2026-04-13  
**Status:** Approved  
**Scope:** `src/app/lessons/page.tsx` — full redesign. No changes to lesson content components.

---

## 1. Goal

Replace the current Path/Grid toggle layout with a sidebar + grid architecture that scales cleanly as more chapters are added, establishes 3-level progress visibility, and moves to a professional Deep Navy color system.

---

## 2. Navigation Architecture

### Desktop (>1024px)
- Left sidebar, width **240px**, sticky (top offset = height of top bar).
- Main content area: grid of lesson cards to the right of the sidebar.
- No path/grid toggle on desktop — grid is the only view.

### Tablet (641–1024px)
- Sidebar collapses. Horizontal scrollable tab strip replaces it (pinned below top bar).
- 2-column card grid.

### Mobile (≤640px)
- Same scrollable tab strip, sticky below top bar.
- Single-column card layout.

---

## 3. Sticky Top Progress Bar

Always visible, never scrolls away. Contains left-to-right:

```
Level (number) | divider | XP bar (label + fill) + lesson count | divider | Streak (flame + count)
```

- XP bar height: **8px**.
- XP label format: `⚡ 15 / 200 XP · 1/20 lessons done`.
- "Continue Learning" button on the right (navigates to current in-progress lesson).
- Background: `#020617` (darker than main surface), bottom border `rgba(255,255,255,0.07)`.

---

## 4. Sidebar Design

### Chapter sections (4 total: Basics, Special Moves, Checkmates, Openings)

Each chapter renders as a collapsible group:

```
[chevron] BASICS              7/7 ✓
  ✓  Introduction
  ▶  The Pawn            ← active item
  ●  The Rook
  ●  The Knight
  🔒 The Bishop
```

#### Collapse behavior

| Chapter state     | Default           | User can override? |
|-------------------|-------------------|--------------------|
| Active chapter    | Always expanded   | No                 |
| Completed chapter | Auto-collapsed    | Yes — chevron click |
| Locked chapter    | Collapsed         | No (non-interactive) |

- Persist expand/collapse state in `localStorage` key `lessons-sidebar-state`.
- State shape: `{ expandedChapters: Record<string, boolean>, lastActiveChapter?: string }`.
- On SSR / server render: default to `{ expandedChapters: {} }` (guard with `typeof window !== 'undefined'`).

#### Active item style
```css
background: rgba(34,197,94,0.12);
border-left: 3px solid #22C55E;
color: #F1F5F9;
```

#### Completed item style
- Icon: `✓` in `#22C55E`
- Text: `#4B5563`

#### Locked item style
- Icon: `🔒`
- Text: `#374151`, cursor default, not clickable.

#### Section progress badge
- Beside chapter header: `7/7 ✓` (green when done), `2/3` (muted otherwise).
- Thin progress bar beneath chapter label (4px height).

#### "Review" shortcut
- Completed chapters get a small "Review ↗" link beside the completion badge.

---

## 5. Unlock Logic (Hybrid Threshold)

| Chapter        | Unlocks when                              |
|----------------|-------------------------------------------|
| Basics         | Always unlocked                           |
| Special Moves  | ≥ 5 of 7 Basics lessons complete          |
| Checkmates     | ≥ 2 of 3 Special Moves lessons complete   |
| Openings       | ≥ 1 of 3 Checkmate lessons complete       |

### Unlock logic (centralized, not inline)

```ts
type ChapterKey = 'basics' | 'specialMoves' | 'checkmates' | 'openings'

const UNLOCK_THRESHOLDS: Record<ChapterKey, number> = {
  basics: 0, specialMoves: 5, checkmates: 2, openings: 1,
}
const CHAPTER_DEPS: Record<ChapterKey, ChapterKey> = {
  basics: 'basics', specialMoves: 'basics',
  checkmates: 'specialMoves', openings: 'checkmates',
}

function isChapterUnlocked(chapter: ChapterKey, completed: Record<ChapterKey, number>): boolean {
  if (chapter === 'basics') return true
  return completed[CHAPTER_DEPS[chapter]] >= UNLOCK_THRESHOLDS[chapter]
}
```

### "Continue Learning" button priority

1. First lesson with `status === 'active'` (in progress).
2. First lesson with `status === 'available'` if none active.
3. Last completed lesson (review mode) if fully done.
4. Button disabled if no lessons exist at all.

### Locked chapter UX
- Cards render in desaturated state with lock icon + tooltip:
  `"Complete 5 of 7 Basics to unlock Special Moves."`
- Chapter header in sidebar shows same tooltip on hover.
- Unlock animation: `fadeInScale` — 300ms ease, `opacity: 0 → 1`, `scale: 0.96 → 1`.

---

## 6. Card Design

### Card structure (top to bottom)
1. 3px top accent stripe (category color)
2. Row: icon (28px chess glyph) + status badge (top-right)
3. Title (13px, weight 700)
4. Description (11px, `#6B7280`, max 2 lines)
5. Progress: `X/Y steps` label + 4px progress bar
6. XP label: `+20 XP` (10px, muted)
7. CTA button (full width)

### Card states

| State       | Border color              | Accent stripe              | CTA text / style                        |
|-------------|---------------------------|----------------------------|-----------------------------------------|
| Completed   | `rgba(34,197,94,0.3)`     | green gradient             | `✓ Completed` — `cta-done` style        |
| In Progress | `rgba(59,130,246,0.3)`    | blue gradient              | `▶ Continue` — blue button              |
| Available   | `rgba(255,255,255,0.08)`  | white/transparent          | `▶ Start` — green button                |
| Locked      | `rgba(255,255,255,0.05)`  | gray                       | `🔒 Locked` — disabled style            |

### Hover behavior (available/in-progress only)
```css
transform: translateY(-3px);
box-shadow: 0 12px 32px rgba(0,0,0,0.5);
border-color: rgba(255,255,255,0.18);
transition: all 0.2s ease;
```
No glow on hover — elevation shadow only.

### Category accent colors (top stripe + border tint)
| Category      | Color     | Hex         |
|---------------|-----------|-------------|
| Basics        | Emerald   | `#22C55E`   |
| Special Moves | Amethyst  | `#8B5CF6`   |
| Checkmates    | Crimson   | `#EF4444`   |
| Openings      | Royal Blue| `#3B82F6`   |

---

## 7. Color System

### Semantic palette (CSS variables)
```css
:root {
  --bg-primary:    #0F172A;   /* page background */
  --bg-surface:    #1E293B;   /* cards, sidebar */
  --bg-elevated:   #334155;   /* hover surfaces, tooltips */
  --bg-topbar:     #020617;   /* sticky header */

  --accent-green:  #22C55E;
  --accent-blue:   #3B82F6;
  --accent-purple: #8B5CF6;
  --accent-red:    #EF4444;
  --accent-gold:   #FBBF24;

  --text-primary:   #F1F5F9;
  --text-secondary: #9CA3AF;
  --text-muted:     #6B7280;
  --text-disabled:  #374151;

  --border:         rgba(255,255,255,0.08);
  --border-subtle:  rgba(255,255,255,0.04);
}
```

**Remove** all existing `rgba(251,191,36,*)` neon box-shadows on card bodies. Keep gold only on the XP bar and Level number.

### Semantic aliases (for future light mode / theming)
```css
:root {
  --color-success: var(--accent-green);
  --color-info:    var(--accent-blue);
  --color-warning: var(--accent-gold);
  --color-danger:  var(--accent-red);
}
```

---

## 8. Typography

| Element         | Size  | Weight   | Color            |
|-----------------|-------|----------|------------------|
| Page title      | 28px  | 800      | `#F1F5F9`        |
| Section title   | 20px  | 800      | `#F3F4F6`        |
| Card title      | 13px  | 700      | `#F3F4F6`        |
| Card desc       | 11px  | 400      | `#6B7280`        |
| Sidebar chapter | 10px  | 800 caps | `#6B7280`        |
| Sidebar item    | 12px  | 500      | `#9CA3AF`        |
| Badge           | 9px   | 800 caps | per-state color  |
| XP / metadata   | 10px  | 600      | `#4B5563`        |

Font: `Inter, system-ui, sans-serif` (already loaded via Next.js).

---

## 9. Progress System (3 levels)

1. **Global** — top bar: total XP, lesson count, level, streak.
2. **Chapter** — sidebar: `X/Y ✓` badge + thin progress bar per chapter.
3. **Card** — per-card `X/Y steps` label + 4px fill bar.

Progress state is derived from the existing `status` field on lesson data objects (`'done' | 'active' | 'locked'`). No new data layer needed for MVP.

---

## 10. Microinteractions

| Trigger             | Effect                                                  | Duration |
|---------------------|---------------------------------------------------------|----------|
| Card hover          | `translateY(-3px)` + shadow elevation                   | 200ms    |
| Card click          | `scale(0.97)` press                                     | 150ms    |
| Lesson unlock       | `fadeInScale` on card + sidebar item                    | 300ms    |
| CTA hover (start)   | `scale(1.04) translateY(-1px)`                          | 180ms    |
| Sidebar item click  | Smooth scroll to section, highlight animates in         | 200ms    |
| Tab switch (mobile) | Section fades in                                        | 180ms    |

---

## 11. Accessibility

- All interactive elements: min 44×44px touch target.
- Contrast ratios: ≥ 4.5:1 for all text on backgrounds (Deep Navy palette passes).
- Color never used as the sole differentiator — every state has an icon or label.
- Chevrons and lock icons include `aria-label`.
- Locked card tooltips: `role="tooltip"` + `aria-describedby` on the lock button.
- Focus style:
  ```css
  :focus-visible {
    outline: 2px solid #3B82F6;
    outline-offset: 2px;
    border-radius: 4px;
  }
  ```
- Reduced motion: all animations/transitions disabled when `prefers-reduced-motion: reduce`.
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
  ```

---

## 12. Implementation Scope

**In scope**
- `src/app/lessons/page.tsx` — full rewrite.
- CSS variable definitions (inlined in the file or in `globals.css`).
- `localStorage` for sidebar collapse state.
- Unlock threshold logic (centralized `isChapterUnlocked` function).
- `prefers-reduced-motion` support.
- GPU-accelerated card transitions (`will-change: transform, opacity; backface-visibility: hidden`).

**Out of scope**
- Individual lesson content components (`/lessons/[id]/...`) — no changes.
- Backend / API — no server changes; all state is local.
- Light mode — CSS variables are structured for it, but only dark theme ships.
- Routing — no new routes.

---

## 13. Key Decisions Log

| Decision | Choice | Reason |
|---|---|---|
| Primary layout | Sidebar + grid | Scalable, Duolingo/Coursera pattern |
| Sidebar collapse | Auto-collapse completed, manual override, persisted | Reduces clutter, supports review |
| Unlock mechanism | Hybrid threshold (5/7, 2/3, 1/3) | Flexible but structured |
| Color theme | Deep Navy (`#0F172A`) | Professional, less harsh than pure black |
| Glow | Removed from cards; kept on XP bar only | Reduces noise |
| Path/Journey mode | Removed | Doesn't scale; adds complexity for no UX gain |
