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
