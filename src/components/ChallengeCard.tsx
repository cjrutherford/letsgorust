import { useState } from 'react'
import { FlaskConical, CheckCircle, Star, Lock } from 'lucide-react'
import { type CodeChallenge } from '../lib/challenges'
import { useProgress } from '../lib/progress'
import { CodePlayground } from './CodePlayground'
import { buildTestableCode } from '../lib/challenges'

interface ChallengeCardProps {
  challenge: CodeChallenge
  locked?: boolean
}

export function ChallengeCard({ challenge, locked = false }: ChallengeCardProps) {
  const [showPlayground, setShowPlayground] = useState(false)
  const { isChallengeComplete, markChallengeComplete } = useProgress()
  const completed = isChallengeComplete(challenge.id)

  const handleSuccess = () => {
    markChallengeComplete(challenge.id, challenge.points)
    setTimeout(() => setShowPlayground(false), 2000)
  }

  const difficultyColor = {
    easy: { bg: 'rgba(16,185,129,0.1)', text: '#10b981', border: 'rgba(16,185,129,0.2)' },
    medium: { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b', border: 'rgba(245,158,11,0.2)' },
    hard: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.2)' },
  }[challenge.difficulty]

  return (
    <>
      <div
        className={`rounded-xl border p-4 transition-all ${locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-opacity-70'}`}
        style={{
          background: completed ? 'rgba(16,185,129,0.05)' : 'var(--color-bg-card)',
          borderColor: completed ? 'rgba(16,185,129,0.3)' : 'var(--color-bg-hover)',
        }}
        onClick={() => !locked && setShowPlayground(true)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{
                background: completed
                  ? 'rgba(16,185,129,0.15)'
                  : 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)',
              }}
            >
              {locked ? (
                <Lock size={16} className="text-gray-500" />
              ) : completed ? (
                <CheckCircle size={16} className="text-green-400" />
              ) : (
                <FlaskConical size={16} className="text-white" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">{challenge.title}</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                {challenge.description.length > 80
                  ? challenge.description.substring(0, 80) + '...'
                  : challenge.description}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <div
              className="text-xs px-2 py-0.5 rounded-full border"
              style={{ background: difficultyColor.bg, color: difficultyColor.text, borderColor: difficultyColor.border }}
            >
              {challenge.difficulty}
            </div>
            <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-rust-300)' }}>
              <Star size={10} />
              {challenge.points}
            </div>
          </div>
        </div>
      </div>

      {showPlayground && (
        <CodePlayground
          initialCode={buildTestableCode(challenge)}
          challenge={challenge}
          onClose={() => setShowPlayground(false)}
          onSuccess={handleSuccess}
        />
      )}
    </>
  )
}
