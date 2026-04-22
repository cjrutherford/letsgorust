import { type ReactNode, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Menu, X, Star } from 'lucide-react'
import { useProgress } from '../lib/progress'

interface LayoutProps {
  children: ReactNode
}

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/module/basics', label: 'Basics', icon: BookOpen },
  { path: '/module/ownership', label: 'Ownership', icon: BookOpen },
  { path: '/module/structs', label: 'Structs & Enums', icon: BookOpen },
  { path: '/module/error-handling', label: 'Error Handling', icon: BookOpen },
  { path: '/module/traits', label: 'Traits & Generics', icon: BookOpen },
  { path: '/module/collections', label: 'Collections', icon: BookOpen },
  { path: '/module/concurrency', label: 'Concurrency', icon: BookOpen },
  { path: '/module/testing', label: 'Testing', icon: BookOpen },
]

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { totalPoints } = useProgress()

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg-deep)' }}>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ width: '240px', background: 'var(--color-bg-primary)', borderRight: '1px solid var(--color-bg-hover)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'var(--color-bg-hover)' }}>
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
            style={{ background: 'linear-gradient(135deg, var(--color-rust-500) 0%, var(--color-rust-400) 100%)' }}
          >
            🦀
          </div>
          <div>
            <div className="font-bold text-white text-sm">Let's Go Rust</div>
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Learn Rust interactively</div>
          </div>
        </div>

        {/* Points display */}
        <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-bg-hover)' }}>
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-rust-300)' }}>
            <Star size={14} />
            <span>{totalPoints} points earned</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg mb-1 text-sm transition-colors"
                style={{
                  background: active ? 'rgba(206,67,32,0.15)' : 'transparent',
                  color: active ? 'var(--color-rust-300)' : 'var(--color-text-muted)',
                }}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--color-bg-hover)' }}>
          <a
            href="https://www.rust-lang.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:underline"
            style={{ color: 'var(--color-text-muted)' }}
          >
            rust-lang.org ↗
          </a>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-4 py-3 border-b lg:hidden"
          style={{ background: 'var(--color-bg-primary)', borderColor: 'var(--color-bg-hover)' }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🦀</span>
            <span className="font-bold text-white text-sm">Let's Go Rust</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
