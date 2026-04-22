import { Link } from 'react-router-dom'
import { modulesData } from '../components/LessonView'
import { useProgress } from '../lib/progress'
import { challenges } from '../lib/challenges'
import { ChallengeCard } from '../components/ChallengeCard'
import { CheckCircle, Star, BookOpen, FlaskConical } from 'lucide-react'

export function Home() {
  const { totalPoints, completedLessons, completedChallenges } = useProgress()

  const recentChallenges = challenges.slice(0, 4)

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div
          className="p-4 rounded-xl border"
          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(206,67,32,0.15)' }}>
              <Star size={18} style={{ color: 'var(--color-rust-400)' }} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{totalPoints}</div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Total Points</div>
            </div>
          </div>
        </div>
        <div
          className="p-4 rounded-xl border"
          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.1)' }}>
              <CheckCircle size={18} className="text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{completedChallenges.size}</div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Challenges Solved</div>
            </div>
          </div>
        </div>
        <div
          className="p-4 rounded-xl border"
          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.1)' }}>
              <BookOpen size={18} className="text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{completedLessons.size}</div>
              <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Lessons Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Curriculum</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modulesData.map((mod) => {
            const completedCount = mod.lessons.filter(l => completedLessons.has(l.slug)).length
            const pct = Math.round((completedCount / mod.lessons.length) * 100)
            return (
              <Link
                key={mod.id}
                to={`/module/${mod.id}`}
                className="p-4 rounded-xl border transition-all hover:border-opacity-70"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl shrink-0">{mod.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white text-sm">{mod.title}</div>
                    <div className="text-xs mt-0.5 mb-2" style={{ color: 'var(--color-text-muted)' }}>
                      {mod.description}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-bg-hover)' }}>
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            background: 'linear-gradient(90deg, var(--color-rust-500), var(--color-rust-400))',
                          }}
                        />
                      </div>
                      <span className="text-xs shrink-0" style={{ color: 'var(--color-text-muted)' }}>
                        {completedCount}/{mod.lessons.length}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Sample Challenges */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <FlaskConical size={18} style={{ color: 'var(--color-rust-300)' }} />
          <h2 className="text-xl font-bold text-white">Practice Challenges</h2>
        </div>
        <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
          Challenges are validated using Rust's built-in <code
            className="text-xs px-1 py-0.5 rounded"
            style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-rust-300)' }}
          >#[test]</code> framework with <code
            className="text-xs px-1 py-0.5 rounded"
            style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-rust-300)' }}
          >assert_eq!</code> assertions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recentChallenges.map(c => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
        {challenges.length > 4 && (
          <p className="text-sm mt-4 text-center" style={{ color: 'var(--color-text-muted)' }}>
            More challenges available in each lesson module!
          </p>
        )}
      </div>
    </div>
  )
}
