import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface ProgressState {
  completedChallenges: Set<string>
  completedLessons: Set<string>
  totalPoints: number
}

interface ProgressContextType extends ProgressState {
  markChallengeComplete: (challengeId: string, points: number) => void
  markLessonComplete: (lessonSlug: string) => void
  isChallengeComplete: (challengeId: string) => boolean
  isLessonComplete: (lessonSlug: string) => boolean
}

const ProgressContext = createContext<ProgressContextType | null>(null)

const STORAGE_KEY = 'letsgorust-progress'

function loadProgress(): ProgressState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        completedChallenges: new Set(parsed.completedChallenges || []),
        completedLessons: new Set(parsed.completedLessons || []),
        totalPoints: parsed.totalPoints || 0,
      }
    }
  } catch {}
  return { completedChallenges: new Set(), completedLessons: new Set(), totalPoints: 0 }
}

function saveProgress(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completedChallenges: Array.from(state.completedChallenges),
      completedLessons: Array.from(state.completedLessons),
      totalPoints: state.totalPoints,
    }))
  } catch {}
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadProgress)

  useEffect(() => {
    saveProgress(state)
  }, [state])

  const markChallengeComplete = (challengeId: string, points: number) => {
    setState(prev => {
      if (prev.completedChallenges.has(challengeId)) return prev
      const next = {
        completedChallenges: new Set([...prev.completedChallenges, challengeId]),
        completedLessons: prev.completedLessons,
        totalPoints: prev.totalPoints + points,
      }
      return next
    })
  }

  const markLessonComplete = (lessonSlug: string) => {
    setState(prev => ({
      ...prev,
      completedLessons: new Set([...prev.completedLessons, lessonSlug]),
    }))
  }

  const isChallengeComplete = (challengeId: string) =>
    state.completedChallenges.has(challengeId)

  const isLessonComplete = (lessonSlug: string) =>
    state.completedLessons.has(lessonSlug)

  return (
    <ProgressContext.Provider value={{
      ...state,
      markChallengeComplete,
      markLessonComplete,
      isChallengeComplete,
      isLessonComplete,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
