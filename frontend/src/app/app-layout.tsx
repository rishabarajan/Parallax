import { useQuery } from '@tanstack/react-query'
import { Moon, Sun } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

import { ShotDetailsOverlay } from '@/modules/storyboard/shot-details-overlay'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import { useThemeStore } from '@/stores/theme-store'

import { NAV_GROUPS } from './nav-config'

function HealthIndicator() {
  const { data, isError } = useQuery({
    queryKey: ['health'],
    queryFn: api.health,
    retry: 1,
    refetchInterval: 15000,
  })

  const ok = !isError && data?.status === 'ok'

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className={cn('h-2 w-2 rounded-full', ok ? 'bg-success' : 'bg-warning')} />
      {ok ? 'Backend connected' : 'Backend unreachable'}
    </div>
  )
}

function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)
  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

export function AppLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-panel">
        <div className="px-5 py-6">
          <div className="text-lg font-semibold tracking-wide text-foreground">PARALLAX</div>
          <div className="text-[11px] uppercase tracking-widest text-accent">Studio</div>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors',
                        isActive
                          ? 'bg-elevated text-foreground font-medium'
                          : 'text-muted-foreground hover:bg-elevated hover:text-foreground',
                      )
                    }
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-border px-4 py-3">
          <HealthIndicator />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-end border-b border-border bg-panel px-4">
          <ThemeToggle />
        </header>
        <main className="min-h-0 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>

      <ShotDetailsOverlay />
    </div>
  )
}
