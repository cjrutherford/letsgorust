import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { ChevronLeft, ChevronRight, CheckCircle, Circle, FlaskConical, Lock } from 'lucide-react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { CodePlayground } from './CodePlayground'
import { lessonContent } from '../lib/content'
import { getChallengesForLesson } from '../lib/challenges'
import { useProgress } from '../lib/progress'
import { ChallengeCard } from './ChallengeCard'

interface SubLesson {
  id: string
  title: string
  slug: string
}

interface Lesson {
  id: string
  module_id: string
  title: string
  slug: string
  order: number
  subLessons?: SubLesson[]
}

interface Module {
  id: string
  title: string
  description: string
  icon: string
  lessons: Lesson[]
}

export const modulesData: Module[] = [
  {
    id: 'basics',
    title: 'Rust Basics',
    description: 'Get started with fundamental Rust concepts',
    icon: '🦀',
    lessons: [
      { id: 'b-01', module_id: 'basics', title: 'Hello World', slug: 'hello-world', order: 1 },
      { id: 'b-02', module_id: 'basics', title: 'Variables & Types', slug: 'variables-types', order: 2 },
      { id: 'b-03', module_id: 'basics', title: 'Functions', slug: 'functions', order: 3 },
      { id: 'b-04', module_id: 'basics', title: 'Control Flow', slug: 'control-flow', order: 4 },
    ],
  },
  {
    id: 'ownership',
    title: 'Ownership',
    description: "Rust's unique memory management model",
    icon: '🔒',
    lessons: [
      { id: 'o-01', module_id: 'ownership', title: 'Ownership Rules', slug: 'ownership-rules', order: 1 },
      { id: 'o-02', module_id: 'ownership', title: 'Borrowing & References', slug: 'borrowing', order: 2 },
      { id: 'o-03', module_id: 'ownership', title: 'Lifetimes', slug: 'lifetimes', order: 3 },
    ],
  },
  {
    id: 'structs',
    title: 'Structs & Enums',
    description: 'Custom data types and pattern matching',
    icon: '🏗️',
    lessons: [
      { id: 's-01', module_id: 'structs', title: 'Structs', slug: 'structs', order: 1 },
      { id: 's-02', module_id: 'structs', title: 'Enums', slug: 'enums', order: 2 },
      { id: 's-03', module_id: 'structs', title: 'Pattern Matching', slug: 'pattern-matching', order: 3 },
    ],
  },
  {
    id: 'error-handling',
    title: 'Error Handling',
    description: 'Robust error handling with Result and Option',
    icon: '⚠️',
    lessons: [
      { id: 'e-01', module_id: 'error-handling', title: 'Result & Option', slug: 'result-option', order: 1 },
      { id: 'e-02', module_id: 'error-handling', title: 'Propagating Errors', slug: 'propagating-errors', order: 2 },
    ],
  },
  {
    id: 'traits',
    title: 'Traits & Generics',
    description: 'Polymorphism and zero-cost abstractions',
    icon: '🧬',
    lessons: [
      { id: 't-01', module_id: 'traits', title: 'Traits', slug: 'traits', order: 1 },
      { id: 't-02', module_id: 'traits', title: 'Generics', slug: 'generics', order: 2 },
    ],
  },
  {
    id: 'collections',
    title: 'Collections',
    description: 'Vectors, HashMaps, and Iterators',
    icon: '📚',
    lessons: [
      { id: 'c-01', module_id: 'collections', title: 'Vectors', slug: 'vectors', order: 1 },
      { id: 'c-02', module_id: 'collections', title: 'HashMaps', slug: 'hashmaps', order: 2 },
      { id: 'c-03', module_id: 'collections', title: 'Iterators', slug: 'iterators', order: 3 },
    ],
  },
  {
    id: 'concurrency',
    title: 'Concurrency',
    description: 'Fearless concurrency with threads and channels',
    icon: '⚡',
    lessons: [
      { id: 'co-01', module_id: 'concurrency', title: 'Threads', slug: 'threads', order: 1 },
      { id: 'co-02', module_id: 'concurrency', title: 'Channels', slug: 'channels', order: 2 },
      { id: 'co-03', module_id: 'concurrency', title: 'Shared State', slug: 'shared-state', order: 3 },
    ],
  },
  {
    id: 'testing',
    title: 'Testing in Rust',
    description: "Write and run tests using Rust's built-in test framework",
    icon: '🧪',
    lessons: [
      { id: 'te-01', module_id: 'testing', title: 'Unit Tests', slug: 'unit-tests', order: 1 },
      { id: 'te-02', module_id: 'testing', title: 'Integration Tests', slug: 'integration-tests', order: 2 },
      { id: 'te-03', module_id: 'testing', title: 'Test-Driven Development', slug: 'test-driven-dev', order: 3 },
    ],
  },
]

export function ModuleView() {
  const { moduleId } = useParams()
  const navigate = useNavigate()
  const { isLessonComplete } = useProgress()

  const mod = modulesData.find(m => m.id === moduleId)
  if (!mod) {
    return (
      <div className="p-8 text-center">
        <p style={{ color: 'var(--color-text-muted)' }}>Module not found.</p>
        <Link to="/dashboard" className="text-sm mt-2 block" style={{ color: 'var(--color-rust-300)' }}>
          ← Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/dashboard" className="text-sm flex items-center gap-1 mb-6" style={{ color: 'var(--color-text-muted)' }}>
        <ChevronLeft size={14} /> Back to Dashboard
      </Link>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-4xl">{mod.icon}</div>
        <div>
          <h1 className="text-2xl font-bold text-white">{mod.title}</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>{mod.description}</p>
        </div>
      </div>
      <div className="space-y-2">
        {mod.lessons.map((lesson, idx) => {
          const completed = isLessonComplete(lesson.slug)
          const locked = idx > 0 && !isLessonComplete(mod.lessons[idx - 1].slug)
          return (
            <div
              key={lesson.id}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-opacity-70'}`}
              style={{
                background: completed ? 'rgba(16,185,129,0.05)' : 'var(--color-bg-card)',
                borderColor: completed ? 'rgba(16,185,129,0.3)' : 'var(--color-bg-hover)',
              }}
              onClick={() => !locked && navigate(`/module/${moduleId}/${lesson.slug}`)}
            >
              <div className="shrink-0">
                {completed ? (
                  <CheckCircle size={20} className="text-green-400" />
                ) : locked ? (
                  <Lock size={20} style={{ color: 'var(--color-text-muted)' }} />
                ) : (
                  <Circle size={20} style={{ color: 'var(--color-rust-300)' }} />
                )}
              </div>
              <div className="flex-1">
                <div className="font-medium text-white text-sm">{lesson.title}</div>
              </div>
              <ChevronRight size={16} style={{ color: 'var(--color-text-muted)' }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function LessonView() {
  const { moduleId, lessonSlug } = useParams()
  const navigate = useNavigate()
  const { markLessonComplete } = useProgress()
  const [showPlayground, setShowPlayground] = useState(false)

  const mod = modulesData.find(m => m.id === moduleId)
  const lesson = mod?.lessons.find(l => l.slug === lessonSlug)
  const content = lessonSlug ? lessonContent[lessonSlug] : null
  const challenges = lessonSlug ? getChallengesForLesson(lessonSlug) : []

  useEffect(() => {
    if (content && lessonSlug) {
      markLessonComplete(lessonSlug)
    }
  }, [content, lessonSlug, markLessonComplete])

  if (!mod || !lesson || !content) {
    return (
      <div className="p-8 text-center">
        <p style={{ color: 'var(--color-text-muted)' }}>Lesson not found.</p>
        <Link to={`/module/${moduleId}`} className="text-sm mt-2 block" style={{ color: 'var(--color-rust-300)' }}>
          ← Back to module
        </Link>
      </div>
    )
  }

  // Find prev/next lessons
  const lessonIdx = mod.lessons.findIndex(l => l.slug === lessonSlug)
  const prevLesson = lessonIdx > 0 ? mod.lessons[lessonIdx - 1] : null
  const nextLesson = lessonIdx < mod.lessons.length - 1 ? mod.lessons[lessonIdx + 1] : null

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <span>/</span>
        <Link to={`/module/${moduleId}`} className="hover:underline">{mod.title}</Link>
        <span>/</span>
        <span className="text-white">{lesson.title}</span>
      </div>

      {/* Lesson content */}
      <article className="markdown-content prose prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '')
              const isBlock = !!(node?.position && (node.position.start.line !== node.position.end.line))
              if (isBlock && match) {
                return (
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                )
              }
              return <code className={className} {...props}>{children}</code>
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </article>

      {/* Playground Button */}
      <div className="mt-8 p-4 rounded-xl border" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white text-sm">Try it in the Playground</h3>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
              Experiment with Rust code in an interactive editor.
            </p>
          </div>
          <button
            onClick={() => setShowPlayground(true)}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            Open Playground
          </button>
        </div>
      </div>

      {/* Challenges */}
      {challenges.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical size={18} style={{ color: 'var(--color-rust-300)' }} />
            <h2 className="text-lg font-bold text-white">Challenges</h2>
          </div>
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
            Complete these challenges to earn points. Each challenge is validated using Rust's built-in{' '}
            <code
              className="text-xs px-1 py-0.5 rounded"
              style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-rust-300)' }}
            >
              #[test]
            </code>{' '}
            framework.
          </p>
          <div className="space-y-3">
            {challenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t" style={{ borderColor: 'var(--color-bg-hover)' }}>
        {prevLesson ? (
          <button
            onClick={() => navigate(`/module/${moduleId}/${prevLesson.slug}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
            style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}
          >
            <ChevronLeft size={14} />
            {prevLesson.title}
          </button>
        ) : <div />}
        {nextLesson ? (
          <button
            onClick={() => navigate(`/module/${moduleId}/${nextLesson.slug}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            {nextLesson.title}
            <ChevronRight size={14} />
          </button>
        ) : (
          <button
            onClick={() => navigate(`/module/${moduleId}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            Module Complete! 🎉
          </button>
        )}
      </div>

      {showPlayground && (
        <CodePlayground
          lessonSlug={lessonSlug}
          onClose={() => setShowPlayground(false)}
        />
      )}
    </div>
  )
}
