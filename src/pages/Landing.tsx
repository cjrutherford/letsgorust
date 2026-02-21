import { Link } from 'react-router-dom'
import { useState } from 'react'
import { CodePlayground } from '../components/CodePlayground'
import { Terminal, BookOpen, FlaskConical, Zap, Shield, Package } from 'lucide-react'

const FEATURES = [
  {
    icon: Terminal,
    title: 'Interactive Playground',
    desc: 'Write and run Rust code directly in your browser, powered by rustc.',
  },
  {
    icon: FlaskConical,
    title: 'Test-Driven Challenges',
    desc: "Challenges use Rust's built-in #[test] framework — pass all assertions to succeed.",
  },
  {
    icon: BookOpen,
    title: 'Structured Curriculum',
    desc: 'Progress through Basics → Ownership → Structs → Error Handling → Traits → Collections → Concurrency → Testing.',
  },
  {
    icon: Shield,
    title: 'Ownership & Safety',
    desc: 'Deep dives into ownership, borrowing, and lifetimes — the heart of Rust.',
  },
  {
    icon: Zap,
    title: 'Zero-Cost Abstractions',
    desc: 'Learn traits, generics, and iterators — powerful without sacrificing performance.',
  },
  {
    icon: Package,
    title: 'Progress Tracking',
    desc: 'Earn points, track completed lessons and challenges, and monitor your growth.',
  },
]

export function Landing() {
  const [showPlayground, setShowPlayground] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg-deep)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-bg-hover)' }}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🦀</span>
          <span className="font-bold text-white">Let's Go Rust</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPlayground(true)}
            className="px-3 py-1.5 rounded-lg text-sm"
            style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}
          >
            Playground
          </button>
          <Link
            to="/dashboard"
            className="px-4 py-1.5 rounded-lg text-sm font-medium text-white"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            Start Learning
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-24 text-center max-w-4xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs mb-6 border"
          style={{ background: 'rgba(206,67,32,0.1)', borderColor: 'rgba(206,67,32,0.3)', color: 'var(--color-rust-300)' }}
        >
          <FlaskConical size={12} />
          Challenges validated with Rust's built-in test framework
        </div>
        <h1 className="text-5xl font-black text-white mb-4">
          Learn <span style={{ color: 'var(--color-rust-400)' }}>Rust</span> Interactively
        </h1>
        <p className="text-lg mb-8" style={{ color: '#c9b8b3' }}>
          Master ownership, borrowing, traits, and more with hands-on coding challenges validated
          by real Rust tests using <code
            className="text-sm px-1.5 py-0.5 rounded"
            style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-rust-300)' }}
          >#[test]</code> and <code
            className="text-sm px-1.5 py-0.5 rounded"
            style={{ background: 'var(--color-bg-elevated)', color: 'var(--color-rust-300)' }}
          >assert_eq!</code>.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl text-base font-semibold text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            Start Learning for Free →
          </Link>
          <button
            onClick={() => setShowPlayground(true)}
            className="px-6 py-3 rounded-xl text-base font-medium transition-all hover:opacity-90"
            style={{ background: 'var(--color-bg-card)', color: 'var(--color-text-primary)', border: '1px solid var(--color-bg-hover)' }}
          >
            Open Playground
          </button>
        </div>
      </section>

      {/* Code Example */}
      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{ background: 'var(--color-bg-elevated)', borderColor: 'var(--color-bg-hover)' }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>challenge.rs</span>
            <span
              className="ml-auto text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}
            >
              ✓ All tests passed
            </span>
          </div>
          <pre
            className="p-4 text-sm overflow-x-auto font-mono leading-relaxed"
            style={{ fontFamily: 'var(--font-mono)', color: '#c9b8b3' }}
          >{`fn fibonacci(n: u64) -> u64 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_fibonacci() {
        assert_eq!(fibonacci(0), 0);
        assert_eq!(fibonacci(1), 1);
        assert_eq!(fibonacci(10), 55);
    }
}`}</pre>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-16 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Why Let's Go Rust?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-xl border"
              style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ background: 'rgba(206,67,32,0.1)' }}
              >
                <f.icon size={18} style={{ color: 'var(--color-rust-400)' }} />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 text-center">
        <div
          className="max-w-2xl mx-auto p-8 rounded-2xl border"
          style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div className="text-4xl mb-3">🦀</div>
          <h2 className="text-2xl font-bold text-white mb-2">Ready to Rust?</h2>
          <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
            Join the journey to mastering Rust with interactive lessons and test-driven challenges.
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-8 py-3 rounded-xl text-base font-semibold text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            Start Learning →
          </Link>
        </div>
      </section>

      {showPlayground && (
        <CodePlayground onClose={() => setShowPlayground(false)} />
      )}
    </div>
  )
}
