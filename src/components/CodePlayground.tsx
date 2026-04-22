import { useState, useCallback, useRef } from 'react'
import Editor, { type OnMount } from '@monaco-editor/react'
import { Play, RotateCcw, Copy, Check, Loader2, X, CheckCircle, Terminal, Trophy, Star, Lightbulb, BookOpen, ChevronDown, ChevronUp, FlaskConical } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { compileRust } from '../lib/rustCompiler'
import { extractExcerpt, lessonContent } from '../lib/content'
import { buildTestableCode, type CodeChallenge } from '../lib/challenges'

interface CodePlaygroundProps {
  initialCode?: string
  challenge?: CodeChallenge
  lessonSlug?: string
  onClose?: () => void
  onSuccess?: () => void
  code?: string
  onCodeChange?: (code: string) => void
  isEmbedded?: boolean
}

const DEFAULT_CODE = `fn main() {
    println!("Hello, Rust! 🦀");
}`

export function CodePlayground({
  initialCode = DEFAULT_CODE,
  challenge,
  lessonSlug,
  onClose,
  onSuccess,
  code: controlledCode,
  onCodeChange,
  isEmbedded = false,
}: CodePlaygroundProps) {
  const [internalCode, setInternalCode] = useState(initialCode)
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const [challengeSolved, setChallengeSolved] = useState(false)
  const [currentHint, setCurrentHint] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [showLesson, setShowLesson] = useState(false)
  const editorRef = useRef<unknown>(null)

  const code = controlledCode ?? internalCode
  const setCode = onCodeChange ?? setInternalCode

  const isChallengeMode = !!challenge

  const runCode = useCallback(async () => {
    setLoading(true)
    setErrors([])
    setOutput('')

    try {
      let codeToRun = code

      if (isChallengeMode && challenge) {
        // For challenges that already contain #[cfg(test)], run in test mode
        // For challenges without tests in starter code, append test code
        codeToRun = buildTestableCode({ ...challenge, starterCode: code })
        const result = await compileRust(codeToRun, 'test')
        if (result.errors.length > 0) {
          setErrors(result.errors)
        } else {
          setOutput(result.output)
          if (result.testsPassed) {
            setChallengeSolved(true)
            onSuccess?.()
          }
        }
      } else {
        const result = await compileRust(codeToRun, 'run')
        if (result.errors.length > 0) {
          setErrors(result.errors)
        } else {
          setOutput(result.output)
        }
      }
    } catch (err) {
      setErrors([`Failed to execute: ${err instanceof Error ? err.message : 'Unknown error'}`])
    } finally {
      setLoading(false)
    }
  }, [code, isChallengeMode, challenge, onSuccess])

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor
  }

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  const resetCode = useCallback(() => {
    setCode(initialCode)
    setOutput('')
    setErrors([])
    setChallengeSolved(false)
  }, [initialCode, setCode])

  const hints = challenge?.hints ?? []

  const containerClass = isEmbedded
    ? 'h-full flex flex-col rounded-xl border overflow-hidden'
    : 'fixed inset-0 z-50 overflow-y-auto'

  const containerStyle = isEmbedded
    ? { background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }
    : { background: 'rgba(10, 6, 5, 0.97)', backdropFilter: 'blur(20px)' }

  const slug = lessonSlug ?? challenge?.lessonSlug
  const relatedContent = slug ? lessonContent[slug] : null

  return (
    <div className={containerClass} style={containerStyle}>
      <div className={isEmbedded ? 'flex-1 flex flex-col overflow-hidden' : 'max-w-7xl mx-auto p-3 lg:p-6'}>

        {/* Header */}
        <div
          className={`flex items-center justify-between ${isEmbedded ? 'px-4 py-2.5 border-b shrink-0' : 'mb-4'}`}
          style={isEmbedded ? { borderColor: 'var(--color-bg-hover)', background: 'var(--color-bg-card)' } : {}}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)', color: 'white' }}
            >
              <Terminal size={18} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {isChallengeMode ? 'Challenge' : 'Rust Playground'}
              </h2>
              {isChallengeMode && challenge.points > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs flex items-center gap-1" style={{ color: 'var(--color-rust-300)' }}>
                    <Star size={10} />
                    {challenge.points} points
                  </span>
                  {challengeSolved && (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <CheckCircle size={10} />
                      All tests passed!
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 rounded-lg" style={{ color: 'var(--color-text-muted)' }}>
              <X size={20} />
            </button>
          )}
        </div>

        {/* Challenge Info */}
        {isChallengeMode && challenge && (
          <div
            className="mb-4 p-4 rounded-xl border mx-4 mt-4"
            style={{
              background: challengeSolved ? 'rgba(16, 185, 129, 0.1)' : 'var(--color-bg-card)',
              borderColor: challengeSolved ? 'rgba(16, 185, 129, 0.3)' : 'var(--color-bg-hover)',
            }}
          >
            {challengeSolved ? (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                  <Trophy size={24} className="text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-green-400">All Tests Passed! 🦀</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    You earned {challenge.points} points!
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical size={14} style={{ color: 'var(--color-rust-300)' }} />
                  <h3 className="text-base font-semibold text-white">{challenge.title}</h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: challenge.difficulty === 'easy' ? 'rgba(16,185,129,0.15)' : challenge.difficulty === 'medium' ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)',
                      color: challenge.difficulty === 'easy' ? '#10b981' : challenge.difficulty === 'medium' ? '#f59e0b' : '#ef4444',
                    }}
                  >
                    {challenge.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-2">{challenge.description}</p>
                <p className="text-xs" style={{ color: 'var(--color-rust-300)' }}>
                  <FlaskConical size={10} className="inline mr-1" />
                  This challenge is validated using Rust's built-in test framework (cargo test).
                </p>
              </div>
            )}
          </div>
        )}

        {/* Related Lesson */}
        {!isEmbedded && relatedContent && (
          <div
            className="mb-4 p-4 rounded-xl border"
            style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
          >
            <button
              onClick={() => setShowLesson(!showLesson)}
              className="w-full flex items-center justify-between mb-2"
            >
              <div className="flex items-center gap-2">
                <BookOpen size={14} style={{ color: 'var(--color-rust-300)' }} />
                <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--color-rust-300)' }}>Related Topic</span>
              </div>
              {showLesson ? <ChevronUp size={16} style={{ color: 'var(--color-text-muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--color-text-muted)' }} />}
            </button>
            {showLesson ? (
              <div className="text-sm text-gray-300 leading-relaxed markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{relatedContent}</ReactMarkdown>
              </div>
            ) : (
              <p className="text-sm text-gray-300">{extractExcerpt(relatedContent, 300)}</p>
            )}
          </div>
        )}

        <div className={`grid ${isEmbedded ? 'flex-1 gap-0' : 'lg:grid-cols-3 gap-3 lg:gap-4'} overflow-hidden`}>
          {/* Code Editor */}
          <div
            className={isEmbedded ? 'flex flex-col min-h-0' : 'lg:col-span-2 rounded-xl overflow-hidden border'}
            style={isEmbedded ? {} : { background: 'var(--color-bg-elevated)', borderColor: 'var(--color-bg-hover)' }}
          >
            <div
              className="flex items-center justify-between px-4 py-2.5 border-b shrink-0"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: '#10b981' }} />
                </div>
                <span className="text-sm font-mono" style={{ color: 'var(--color-text-muted)' }}>main.rs</span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={copyCode} className="p-1.5 rounded" style={{ color: 'var(--color-text-muted)' }} title="Copy">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <button onClick={resetCode} className="p-1.5 rounded" style={{ color: 'var(--color-text-muted)' }} title="Reset">
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>

            <div className={isEmbedded ? 'flex-1 min-h-0' : ''} style={isEmbedded ? {} : { height: '400px' }}>
              <Editor
                height="100%"
                defaultLanguage="rust"
                value={code}
                onChange={(value) => setCode(value || '')}
                onMount={handleEditorMount}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 4,
                  wordWrap: 'on',
                  padding: { top: 12, bottom: 12 },
                  scrollbar: { vertical: 'auto', horizontal: 'auto' },
                  cursorBlinking: 'smooth',
                  smoothScrolling: true,
                }}
              />
            </div>
          </div>

          {/* Output & Hints */}
          <div className={`space-y-3 lg:space-y-4 ${isEmbedded ? 'overflow-y-auto' : ''}`}>
            {/* Hints */}
            {isChallengeMode && hints.length > 0 && !challengeSolved && (
              <div
                className="rounded-xl overflow-hidden border"
                style={{ background: 'var(--color-bg-elevated)', borderColor: 'var(--color-bg-hover)' }}
              >
                <div
                  className="flex items-center justify-between px-4 py-2.5 border-b"
                  style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
                >
                  <span className="text-sm font-medium text-white flex items-center gap-2">
                    <Lightbulb size={14} style={{ color: 'var(--color-rust-300)' }} />
                    Hints
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {currentHint + 1}/{hints.length}
                  </span>
                </div>
                <div className="p-3">
                  {showHint ? (
                    <p className="text-sm text-gray-300">{hints[currentHint]}</p>
                  ) : (
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      Stuck? Show a hint.
                    </p>
                  )}
                  <div className="flex gap-2 mt-2">
                    {!showHint && (
                      <button
                        onClick={() => setShowHint(true)}
                        className="text-xs hover:underline"
                        style={{ color: 'var(--color-rust-300)' }}
                      >
                        Show hint
                      </button>
                    )}
                    {showHint && currentHint < hints.length - 1 && (
                      <button
                        onClick={() => setCurrentHint(h => h + 1)}
                        className="text-xs hover:underline"
                        style={{ color: 'var(--color-rust-300)' }}
                      >
                        Next hint
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Output */}
            <div
              className="rounded-xl overflow-hidden border flex flex-col"
              style={isEmbedded ? { minHeight: '200px' } : { background: 'var(--color-bg-elevated)', borderColor: 'var(--color-bg-hover)' }}
            >
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b shrink-0"
                style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
              >
                <span className="text-sm font-medium text-white">
                  {isChallengeMode ? 'Test Results' : 'Output'}
                </span>
                <button
                  onClick={runCode}
                  disabled={loading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 disabled:opacity-50"
                  style={{
                    background: challengeSolved
                      ? 'rgba(16, 185, 129, 0.2)'
                      : 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)',
                    color: challengeSolved ? '#10b981' : 'white',
                  }}
                >
                  {loading ? <Loader2 size={12} className="animate-spin" /> : <Play size={12} />}
                  {isChallengeMode ? 'Run Tests' : 'Run'}
                </button>
              </div>
              <div className="flex-1 p-4 overflow-auto min-h-0">
                {errors.length > 0 ? (
                  <div style={{ color: '#ef4444' }}>
                    <p className="text-sm font-medium mb-2">Compilation failed</p>
                    <pre className="font-mono text-xs whitespace-pre-wrap" style={{ fontFamily: 'var(--font-mono)' }}>
                      {errors.join('\n')}
                    </pre>
                  </div>
                ) : output ? (
                  <div>
                    <pre
                      className="font-mono text-sm whitespace-pre-wrap"
                      style={{ fontFamily: 'var(--font-mono)', color: '#10b981' }}
                    >
                      {output}
                    </pre>
                    {isChallengeMode && challengeSolved && (
                      <div className="mt-3 p-2 rounded-lg bg-green-500/10 border border-green-500/30">
                        <p className="text-sm text-green-400 flex items-center gap-2">
                          <CheckCircle size={14} />
                          All tests passed! +{challenge?.points} points
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    Click <strong>Run{isChallengeMode ? ' Tests' : ''}</strong> to execute your code.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {!isEmbedded && (
          <div className="mt-4 text-center">
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Powered by rustc {isChallengeMode ? '• Challenges use Rust\'s built-in #[test] framework' : '• Edition 2021'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
