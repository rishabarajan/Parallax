import type { LucideIcon } from 'lucide-react'

export function PlaceholderPage({
  title,
  icon: Icon,
  phaseNote,
}: {
  title: string
  icon: LucideIcon
  phaseNote: string
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-elevated">
        <Icon className="h-8 w-8 text-accent" />
      </div>
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="max-w-md text-sm text-muted-foreground">{phaseNote}</p>
    </div>
  )
}
