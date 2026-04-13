'use client'
import { useState, useEffect } from 'react' // used in Tasks 2–6 components below
import Link from 'next/link'
import {
  ChevronDown, ChevronRight, Lock, Flame, Zap,
  CheckCircle, Play, RotateCcw, BookOpen,
} from 'lucide-react'

/* ─── Types ─────────────────────────────────────── */
type ChapterKey = 'basics' | 'specialMoves' | 'checkmates' | 'openings'
type LessonStatus = 'done' | 'active' | 'available' | 'locked'

interface Lesson {
  id: number
  title: string
  icon: string
  xp: number
  steps: number
  status: LessonStatus
  desc: string
  completedSteps?: number
}

interface Chapter {
  key: ChapterKey
  title: string
  accentColor: string
  accentRgb: string        // RGB components, e.g. "34,197,94"
  accentGradient: string
  lessons: Lesson[]
}

interface SidebarState {
  expandedChapters: Record<string, boolean>
  lastActiveChapter?: string
}

/* ─── Business Logic ────────────────────────────── */
const UNLOCK_THRESHOLDS: Record<ChapterKey, number> = {
  basics: 0, specialMoves: 5, checkmates: 2, openings: 1,
}
const CHAPTER_DEPS: Record<ChapterKey, ChapterKey> = {
  basics: 'basics', specialMoves: 'basics',
  checkmates: 'specialMoves', openings: 'checkmates',
}

function isChapterUnlocked(
  chapter: ChapterKey,
  completed: Record<ChapterKey, number>,
): boolean {
  if (chapter === 'basics') return true
  return completed[CHAPTER_DEPS[chapter]] >= UNLOCK_THRESHOLDS[chapter]
}

function getNextLesson(chapters: Chapter[]): Lesson | null {
  for (const ch of chapters) {
    const active = ch.lessons.find(l => l.status === 'active')
    if (active) return active
  }
  for (const ch of chapters) {
    const avail = ch.lessons.find(l => l.status === 'available')
    if (avail) return avail
  }
  const allDone = chapters.flatMap(ch => ch.lessons.filter(l => l.status === 'done'))
  return allDone[allDone.length - 1] ?? null
}

function getSidebarState(): SidebarState {
  if (typeof window === 'undefined') return { expandedChapters: {} }
  try {
    const stored = localStorage.getItem('lessons-sidebar-state')
    return stored ? (JSON.parse(stored) as SidebarState) : { expandedChapters: {} }
  } catch {
    return { expandedChapters: {} }
  }
}

function saveSidebarState(state: SidebarState): void {
  if (typeof window === 'undefined') return
  try { localStorage.setItem('lessons-sidebar-state', JSON.stringify(state)) } catch {}
}

function deriveCompletedCounts(chapters: Chapter[]): Record<ChapterKey, number> {
  const result = { basics: 0, specialMoves: 0, checkmates: 0, openings: 0 }
  for (const ch of chapters) {
    result[ch.key] = ch.lessons.filter(l => l.status === 'done').length
  }
  return result
}

/* ─── Data ──────────────────────────────────────── */
const CHAPTERS: Chapter[] = [
  {
    key: 'basics',
    title: 'Basics',
    accentColor: '#22C55E',
    accentRgb: '34,197,94',
    accentGradient: 'linear-gradient(135deg,#22c55e,#16a34a)',
    lessons: [
      { id: 11, title: 'Introduction',   icon: '♟', xp: 15, steps: 4, status: 'done',      desc: "A gentle intro to the world's greatest strategy game.", completedSteps: 4 },
      { id: 21, title: 'The Pawn',       icon: '♙', xp: 20, steps: 5, status: 'active',    desc: 'Learn how pawns move, capture, promote, and en passant.', completedSteps: 2 },
      { id: 22, title: 'The Rook',       icon: '♖', xp: 20, steps: 4, status: 'available', desc: "Master the rook's powerful straight-line movement." },
      { id: 23, title: 'The Knight',     icon: '♞', xp: 25, steps: 4, status: 'available', desc: "Understand the knight's unique L-shaped jump." },
      { id: 24, title: 'The Bishop',     icon: '♗', xp: 20, steps: 4, status: 'available', desc: 'Discover how bishops dominate the diagonals.' },
      { id: 25, title: 'The Queen',      icon: '♕', xp: 30, steps: 6, status: 'available', desc: 'Learn the most powerful piece — rook + bishop in one.' },
      { id: 26, title: 'The King',       icon: '♔', xp: 25, steps: 5, status: 'available', desc: 'Master the most important piece.' },
    ],
  },
  {
    key: 'specialMoves',
    title: 'Special Moves',
    accentColor: '#8B5CF6',
    accentRgb: '139,92,246',
    accentGradient: 'linear-gradient(135deg,#8b5cf6,#6d28d9)',
    lessons: [
      { id: 31, title: 'Castling',       icon: '♜', xp: 30, steps: 5, status: 'locked', desc: 'Move your king to safety while activating the rook.' },
      { id: 32, title: 'En Passant',     icon: '♙', xp: 35, steps: 6, status: 'locked', desc: 'The sneakiest rule — capture a pawn mid-flight on its first advance.' },
      { id: 33, title: 'Pawn Promotion', icon: '♕', xp: 30, steps: 5, status: 'locked', desc: 'March your pawn to the last rank and transform it.' },
    ],
  },
  {
    key: 'checkmates',
    title: 'Basic Checkmates',
    accentColor: '#EF4444',
    accentRgb: '239,68,68',
    accentGradient: 'linear-gradient(135deg,#ef4444,#b91c1c)',
    lessons: [
      { id: 41, title: 'Ladder Mate',       icon: '♖', xp: 35, steps: 5, status: 'locked', desc: 'Two rooks take turns cutting off ranks in a staircase.' },
      { id: 42, title: 'Queen & King Mate', icon: '♛', xp: 40, steps: 6, status: 'locked', desc: 'Force the enemy king to the edge with queen + king.' },
      { id: 43, title: 'Rook & King Mate',  icon: '♜', xp: 40, steps: 7, status: 'locked', desc: 'Cut off the enemy king rank by rank until checkmate.' },
    ],
  },
  {
    key: 'openings',
    title: 'Opening Principles',
    accentColor: '#3B82F6',
    accentRgb: '59,130,246',
    accentGradient: 'linear-gradient(135deg,#3b82f6,#1d4ed8)',
    lessons: [
      { id: 51, title: 'Control the Center',           icon: '♙', xp: 30, steps: 4, status: 'locked', desc: 'Control e4, d4, e5, d5 for maximum mobility.' },
      { id: 52, title: 'Develop Knights & Bishops',    icon: '♞', xp: 30, steps: 5, status: 'locked', desc: 'Bring your minor pieces into the game early.' },
      { id: 53, title: 'Castle for King Safety',       icon: '♔', xp: 30, steps: 4, status: 'locked', desc: 'Tuck your king away before launching any attack.' },
      { id: 54, title: 'Connect the Rooks',            icon: '♖', xp: 25, steps: 4, status: 'locked', desc: 'Clear the back rank so your rooks see each other.' },
      { id: 55, title: 'Avoid Moving Same Piece Twice',icon: '♟', xp: 25, steps: 4, status: 'locked', desc: 'Every repeated piece move wastes a tempo.' },
      { id: 56, title: 'Keep Pieces Defended',         icon: '♗', xp: 25, steps: 4, status: 'locked', desc: 'Undefended pieces invite tactics — always have backup.' },
      { id: 57, title: "Don't Bring Queen Out Early",  icon: '♛', xp: 30, steps: 5, status: 'locked', desc: 'An early queen is easily chased, losing tempos.' },
    ],
  },
]

/* ─── Derived globals ───────────────────────────── */
const COMPLETED_COUNTS = deriveCompletedCounts(CHAPTERS)
const TOTAL_LESSONS    = CHAPTERS.reduce((s, ch) => s + ch.lessons.length, 0)
const DONE_LESSONS     = CHAPTERS.reduce((s, ch) => s + ch.lessons.filter(l => l.status === 'done').length, 0)
const TOTAL_XP         = CHAPTERS.reduce((s, ch) => s + ch.lessons.filter(l => l.status === 'done').reduce((a, l) => a + l.xp, 0), 0)
const XP_TO_NEXT       = 200
const LEVEL            = 1
const STREAK           = 1

/* ─── Styles ────────────────────────────────────── */
const STYLES = `
  :root {
    --lp-bg:        #0F172A;
    --lp-surface:   #1E293B;
    --lp-elevated:  #334155;
    --lp-topbar:    #020617;
    --lp-green:     #22C55E;
    --lp-blue:      #3B82F6;
    --lp-purple:    #8B5CF6;
    --lp-red:       #EF4444;
    --lp-gold:      #FBBF24;
    --lp-text:      #F1F5F9;
    --lp-secondary: #9CA3AF;
    --lp-muted:     #6B7280;
    --lp-disabled:  #374151;
    --lp-border:    rgba(255,255,255,0.08);
    --lp-color-success: #22C55E;
    --lp-color-info:    #3B82F6;
    --lp-color-warning: #FBBF24;
    --lp-color-danger:  #EF4444;
  }
  @keyframes lp-fadeInScale {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes lp-fadeUp {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .lp-card {
    will-change: transform, opacity;
    backface-visibility: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
  .lp-card-interactive:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.5);
    border-color: rgba(255,255,255,0.18) !important;
  }
  .lp-card-interactive:active { transform: scale(0.97); }
  .lp-cta { transition: transform 0.18s ease; }
  .lp-cta:hover  { transform: scale(1.04) translateY(-1px); }
  .lp-cta:active { transform: scale(0.97); }
  .lp-sidebar-item { transition: background 0.15s ease, color 0.15s ease; }
  .lp-sidebar-item:hover { background: rgba(255,255,255,0.05) !important; }
  .lp-tab { transition: all 0.18s ease; }
  .lp-tab:hover { background: rgba(255,255,255,0.08) !important; }
  .lp-unlock-anim { animation: lp-fadeInScale 0.3s ease forwards; }
  /* Desktop: show sidebar, show all sections, hide tabs */
  .lp-mobile-tabs    { display: none; }
  .lp-desktop-sidebar { display: block; }
  .lp-desktop-title   { display: block; }
  .lp-section-basics, .lp-section-specialMoves,
  .lp-section-checkmates, .lp-section-openings { display: block; }
  /* Tablet: hide sidebar, show tabs, 2-col grid */
  @media (max-width: 1024px) and (min-width: 641px) {
    .lp-desktop-sidebar { display: none; }
    .lp-mobile-tabs     { display: block; }
    main { padding: 20px 0 !important; }
  }
  /* Mobile: hide sidebar, show tabs, single-col */
  @media (max-width: 640px) {
    .lp-desktop-sidebar { display: none; }
    .lp-desktop-title   { display: none; }
    .lp-mobile-tabs     { display: block; }
    main { padding: 16px 0 !important; }
  }
  /* Very small screens: shrink top bar */
  @media (max-width: 480px) {
    .lp-topbar-level, .lp-topbar-streak { display: none; }
    .lp-topbar-divider-side { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  .lp-sr-only {
    position: absolute; width: 1px; height: 1px;
    padding: 0; margin: -1px; overflow: hidden;
    clip: rect(0,0,0,0); white-space: nowrap; border: 0;
  }
  :focus-visible {
    outline: 2px solid #3B82F6;
    outline-offset: 2px;
    border-radius: 4px;
  }
`

/* ─── StickyTopBar ──────────────────────────────── */
function StickyTopBar({ nextLesson }: { nextLesson: Lesson | null }) {
  const xpPct = Math.min((TOTAL_XP / XP_TO_NEXT) * 100, 100)

  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--lp-topbar)',
      borderBottom: '1px solid var(--lp-border)',
      padding: '10px 20px',
      display: 'flex', alignItems: 'center', gap: 16,
    }}>
      {/* Level */}
      <div className="lp-topbar-level" style={{ textAlign: 'center', minWidth: 40 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--lp-gold)', lineHeight: 1 }}>{LEVEL}</div>
        <div style={{ fontSize: 10, color: 'var(--lp-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Level</div>
      </div>

      {/* Divider */}
      <div className="lp-topbar-divider-side" aria-hidden="true" style={{ width: 1, height: 32, background: 'var(--lp-border)' }} />

      {/* XP bar */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--lp-gold)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Zap size={11} /> {TOTAL_XP} / {XP_TO_NEXT} XP
          </span>
          <span style={{ fontSize: 11, color: 'var(--lp-muted)' }}>
            {DONE_LESSONS} / {TOTAL_LESSONS} lessons
          </span>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 99, height: 8, overflow: 'hidden' }}>
          <div style={{
            width: `${xpPct}%`, height: '100%', borderRadius: 99,
            background: 'linear-gradient(90deg,#fbbf24,#f97316)',
            transition: 'width 0.4s ease',
          }} />
        </div>
      </div>

      {/* Divider */}
      <div className="lp-topbar-divider-side" aria-hidden="true" style={{ width: 1, height: 32, background: 'var(--lp-border)' }} />

      {/* Streak */}
      <div className="lp-topbar-streak" style={{ textAlign: 'center' }}>
        <Flame size={16} color="#f97316" />
        <div style={{ fontSize: 14, fontWeight: 800, color: '#f97316', lineHeight: 1 }}>{STREAK}</div>
        <div style={{ fontSize: 10, color: 'var(--lp-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Streak</div>
      </div>

      {/* Continue Learning button */}
      {nextLesson && (
        <>
          <div aria-hidden="true" style={{ width: 1, height: 32, background: 'var(--lp-border)' }} />
          <Link
            href={`/lessons/${nextLesson.id}`}
            aria-label={`Continue: ${nextLesson.title}`}
            className="lp-cta"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 8,
              background: 'linear-gradient(135deg,#22c55e,#16a34a)',
              color: '#000', fontSize: 12, fontWeight: 800,
              whiteSpace: 'nowrap', textDecoration: 'none',
            }}
          >
            <Play size={11} fill="#000" /> Continue
          </Link>
        </>
      )}
    </div>
  )
}

/* ─── LessonCard ────────────────────────────────── */
function LessonCard({
  lesson,
  accentColor,
  accentGradient,
  unlockMsg,
}: {
  lesson: Lesson
  accentColor: string
  accentGradient: string
  unlockMsg?: string
}) {
  const isLocked    = lesson.status === 'locked'
  const isDone      = lesson.status === 'done'
  const isActive    = lesson.status === 'active'
  const isAvailable = lesson.status === 'available'
  const isInteractive = !isLocked

  const borderColor = isDone
    ? 'rgba(34,197,94,0.3)'
    : isActive
    ? 'rgba(59,130,246,0.3)'
    : isLocked
    ? 'rgba(255,255,255,0.05)'
    : 'rgba(255,255,255,0.08)'

  const stripeGrad = isDone
    ? 'linear-gradient(90deg,#22c55e,#16a34a)'
    : isActive
    ? 'linear-gradient(90deg,#3b82f6,#1d4ed8)'
    : isLocked
    ? 'rgba(255,255,255,0.06)'
    : accentGradient

  const progressColor = isActive
    ? 'linear-gradient(90deg,#3b82f6,#1d4ed8)'
    : 'linear-gradient(90deg,#22c55e,#16a34a)'

  const completedSteps = lesson.completedSteps ?? 0
  const progressPct    = lesson.steps > 0 ? (completedSteps / lesson.steps) * 100 : 0

  const cardContent = (
    <div
      className={`lp-card${isInteractive ? ' lp-card-interactive' : ''}`}
      style={{
        background: 'var(--lp-surface)',
        border: `1.5px solid ${borderColor}`,
        borderRadius: 14,
        padding: '16px 14px 14px',
        position: 'relative',
        overflow: 'hidden',
        opacity: isLocked ? 0.55 : 1,
        cursor: isLocked ? 'default' : 'pointer',
      }}
      title={isLocked && unlockMsg ? unlockMsg : undefined}
      aria-describedby={isLocked && unlockMsg ? `tooltip-${lesson.id}` : undefined}
    >
      {/* Accent stripe */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: stripeGrad, borderRadius: '14px 14px 0 0',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10, marginTop: 2 }}>
        <div aria-hidden="true" style={{ fontSize: 28, lineHeight: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>
          {lesson.icon}
        </div>
        <div style={{
          fontSize: 9, fontWeight: 800, letterSpacing: 0.8,
          textTransform: 'uppercase', padding: '3px 8px', borderRadius: 99,
          ...(isDone
            ? { background: 'rgba(34,197,94,0.2)', color: '#22c55e' }
            : isActive
            ? { background: 'rgba(59,130,246,0.2)', color: '#60a5fa' }
            : isLocked
            ? { background: 'rgba(107,114,128,0.15)', color: '#6b7280' }
            : { background: `${accentColor}1f`, color: accentColor }),
        }}>
          {isDone ? '✓ Done' : isActive ? 'Active' : isLocked ? 'Locked' : 'Start'}
        </div>
      </div>

      {/* Title */}
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--lp-text)', marginBottom: 3 }}>
        {lesson.title}
      </div>

      {/* Description */}
      <div style={{
        fontSize: 11, color: 'var(--lp-muted)', lineHeight: 1.4, marginBottom: 12,
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {lesson.desc}
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--lp-muted)', marginBottom: 4 }}>
          <span>{completedSteps}/{lesson.steps} steps</span>
          {isDone && <span style={{ color: '#22c55e' }}>✓</span>}
          {isActive && <span>{Math.round(progressPct)}%</span>}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 99, height: 4, overflow: 'hidden' }}>
          <div style={{ width: `${progressPct}%`, height: '100%', borderRadius: 99, background: progressColor }} />
        </div>
      </div>

      {/* XP */}
      <div style={{ fontSize: 10, color: 'var(--lp-disabled)', fontWeight: 600, marginBottom: 10 }}>
        +{lesson.xp} XP
      </div>

      {/* CTA */}
      <div>
        {isDone && (
          <div style={{
            width: '100%', padding: '8px', borderRadius: 8,
            fontSize: 11, fontWeight: 800, textAlign: 'center' as const,
            background: 'rgba(34,197,94,0.12)', color: '#22c55e',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          }}>
            <CheckCircle size={12} /> Completed
          </div>
        )}
        {isActive && (
          <div className="lp-cta" style={{
            width: '100%', padding: '8px', borderRadius: 8,
            fontSize: 11, fontWeight: 800,
            background: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          }}>
            <Play size={11} fill="#fff" /> Continue
          </div>
        )}
        {isAvailable && (
          <div className="lp-cta" style={{
            width: '100%', padding: '8px', borderRadius: 8,
            fontSize: 11, fontWeight: 800,
            background: accentGradient, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          }}>
            <Play size={11} fill="#fff" /> Start
          </div>
        )}
        {isLocked && (
          <div
            role="button"
            aria-disabled="true"
            aria-label={`${lesson.title} — locked`}
            style={{
              width: '100%', padding: '8px', borderRadius: 8,
              fontSize: 11, fontWeight: 800, textAlign: 'center' as const,
              background: 'rgba(107,114,128,0.1)', color: '#4b5563',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            }}
          >
            <Lock size={11} /> Locked
          </div>
        )}
      </div>

      {/* Hidden tooltip text for aria-describedby */}
      {isLocked && unlockMsg && (
        <div id={`tooltip-${lesson.id}`} role="tooltip" className="lp-sr-only">
          {unlockMsg}
        </div>
      )}
    </div>
  )

  if (isLocked) return cardContent
  return <Link href={`/lessons/${lesson.id}`} style={{ textDecoration: 'none', display: 'block' }}>{cardContent}</Link>
}

/* ─── Sidebar ───────────────────────────────────── */
function Sidebar({
  activeChapterKey,
  activeLessonId,
  completedCounts,
  unlocked,
  onChapterClick,
}: {
  activeChapterKey: ChapterKey
  activeLessonId: number | null
  completedCounts: Record<ChapterKey, number>
  unlocked: Record<ChapterKey, boolean>
  onChapterClick: (key: ChapterKey) => void
}) {
  // Load initial state from localStorage
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const stored = getSidebarState()
    // Always expand the active chapter; apply user overrides for others
    const result: Record<string, boolean> = {}
    for (const ch of CHAPTERS) {
      if (ch.key === activeChapterKey) {
        result[ch.key] = true
      } else {
        const completedAll = completedCounts[ch.key] === ch.lessons.length && ch.lessons.length > 0
        // User override wins; default: collapse completed + locked, expand in-progress
        result[ch.key] = stored.expandedChapters[ch.key] ?? (!completedAll && !!unlocked[ch.key])
      }
    }
    return result
  })

  const toggleChapter = (key: ChapterKey) => {
    if (key === activeChapterKey) return // active chapter always stays expanded
    setExpanded(prev => {
      const next = { ...prev, [key]: !prev[key] }
      saveSidebarState({ expandedChapters: next, lastActiveChapter: activeChapterKey })
      return next
    })
  }

  return (
    <nav
      aria-label="Course chapters"
      style={{
        width: 240, flexShrink: 0,
        background: '#020617',
        borderRight: '1px solid var(--lp-border)',
        padding: '16px 12px',
        position: 'sticky',
        top: 54,      // below the top bar (~54px tall)
        height: 'calc(100vh - 54px)',
        overflowY: 'auto',
      }}
    >
      {CHAPTERS.map(ch => {
        const isActive   = ch.key === activeChapterKey
        const isUnlocked = unlocked[ch.key]
        const done       = completedCounts[ch.key]
        const total      = ch.lessons.length
        const isComplete = done === total && total > 0
        const isOpen     = expanded[ch.key] ?? false

        return (
          <div key={ch.key} style={{ marginBottom: 18 }}>
            {/* Chapter header */}
            <button
              onClick={() => isUnlocked ? toggleChapter(ch.key) : undefined}
              aria-expanded={isOpen}
              aria-label={`${ch.title} chapter, ${done} of ${total} complete`}
              style={{
                width: '100%', background: 'none', border: 'none',
                cursor: isUnlocked ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 4px', borderRadius: 6,
                marginBottom: 4,
              }}
            >
              {/* Chevron */}
              <span style={{ color: isUnlocked ? 'var(--lp-secondary)' : 'var(--lp-disabled)', flexShrink: 0 }}>
                {isOpen
                  ? <ChevronDown size={12} aria-hidden />
                  : <ChevronRight size={12} aria-hidden />}
              </span>

              {/* Chapter title */}
              <span style={{
                fontSize: 10, fontWeight: 800, letterSpacing: 1.2,
                textTransform: 'uppercase',
                color: isActive ? ch.accentColor : isUnlocked ? 'var(--lp-secondary)' : 'var(--lp-disabled)',
                flex: 1, textAlign: 'left',
              }}>
                {ch.title}
              </span>

              {/* Progress badge */}
              <span style={{
                fontSize: 10, fontWeight: 700,
                color: isComplete ? '#22c55e' : 'var(--lp-disabled)',
                whiteSpace: 'nowrap',
              }}>
                {isComplete ? `${done}/${total} ✓` : `${done}/${total}`}
              </span>
            </button>

            {/* Chapter progress bar */}
            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 99, height: 3, marginBottom: 6, overflow: 'hidden' }}>
              <div style={{
                width: `${total > 0 ? (done / total) * 100 : 0}%`,
                height: '100%', borderRadius: 99,
                background: isComplete ? '#22c55e' : ch.accentColor,
                opacity: isUnlocked ? 1 : 0.3,
                transition: 'width 0.4s ease',
              }} />
            </div>

            {/* Lesson list (collapsible) */}
            {isOpen && (
              <div>
                {ch.lessons.map(lesson => {
                  const isLessonActive = lesson.id === activeLessonId
                  const isDone = lesson.status === 'done'
                  const isLocked = lesson.status === 'locked' || !isUnlocked

                  return (
                    <div
                      key={lesson.id}
                      className="lp-sidebar-item"
                      onClick={() => !isLocked && onChapterClick(ch.key)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '6px 8px', borderRadius: 7,
                        marginBottom: 2, cursor: isLocked ? 'default' : 'pointer',
                        borderLeft: isLessonActive ? `3px solid ${ch.accentColor}` : '3px solid transparent',
                        background: isLessonActive ? `rgba(${ch.accentRgb},0.1)` : 'transparent',
                      }}
                    >
                      {/* State icon */}
                      <span style={{ flexShrink: 0, fontSize: 10 }}>
                        {isLocked
                          ? <Lock size={10} color="var(--lp-disabled)" aria-label="locked" />
                          : isDone
                          ? <CheckCircle size={10} color="#22c55e" aria-label="completed" />
                          : isLessonActive
                          ? <Play size={10} color={ch.accentColor} aria-label="active" />
                          : <BookOpen size={10} color="var(--lp-muted)" aria-label="available" />}
                      </span>

                      {/* Lesson name */}
                      <span style={{
                        fontSize: 12, flex: 1,
                        color: isLocked
                          ? 'var(--lp-disabled)'
                          : isDone
                          ? '#4b5563'
                          : isLessonActive
                          ? 'var(--lp-text)'
                          : 'var(--lp-secondary)',
                        fontWeight: isLessonActive ? 600 : 400,
                      }}>
                        {lesson.title}
                      </span>
                    </div>
                  )
                })}

                {/* Review shortcut for completed chapters */}
                {isComplete && (
                  <div style={{ paddingLeft: 8, marginTop: 4 }}>
                    <button
                      onClick={() => onChapterClick(ch.key)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: 11, color: 'var(--lp-muted)',
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}
                    >
                      <RotateCcw size={10} /> Review ↗
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}

export default function LessonsPage() {
  const nextLesson = getNextLesson(CHAPTERS)
  return (
    <>
      <style>{STYLES}</style>
      <div style={{ background: 'var(--lp-bg)', minHeight: '100vh' }}>
        <StickyTopBar nextLesson={nextLesson} />
        <div style={{ color: 'var(--lp-text)', padding: 32 }}>Components loading…</div>
      </div>
    </>
  )
}
