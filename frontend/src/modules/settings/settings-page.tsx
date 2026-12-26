import { useThemeStore, type Theme } from '@/stores/theme-store'
import { cn } from '@/lib/utils'

const OPTIONS: { value: Theme; label: string }[] = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

export function SettingsPage() {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)

  return (
    <div className="max-w-xl p-8">
      <h1 className="text-xl font-semibold">Settings</h1>

      <div className="mt-6 rounded-lg border border-border bg-panel p-5">
        <h2 className="text-sm font-semibold">Appearance</h2>
        <p className="mt-1 text-xs text-muted-foreground">Choose how PARALLAX looks. Your preference is saved on this device.</p>
        <div className="mt-4 flex gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              className={cn(
                'rounded-md border px-4 py-2 text-sm transition-colors',
                theme === opt.value
                  ? 'border-accent bg-elevated font-medium text-foreground'
                  : 'border-border text-muted-foreground hover:bg-elevated',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
