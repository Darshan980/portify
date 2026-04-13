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

/* ─── Placeholder page (replace in later tasks) ─── */
export default function LessonsPage() {
  return <div style={{ color: '#fff', padding: 32 }}>Lessons page — in progress</div>
}
