import { Film, Image, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useScenes, useShots } from '@/hooks/use-shots'

function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof Film }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-panel p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-elevated text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-2xl font-semibold">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const { data: shots = [] } = useShots()
  const { data: scenes = [] } = useScenes()
  const approved = shots.filter((s) => s.image_approved || s.status === 'image_approved').length

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">Think deeper. See differently. Tell better stories.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Scenes" value={scenes.length} icon={Film} />
        <StatCard label="Shots" value={shots.length} icon={Layers} />
        <StatCard label="Images approved" value={approved} icon={Image} />
      </div>

      <div className="mt-8 rounded-lg border border-border bg-panel p-6">
        <h2 className="text-sm font-semibold">Continue your storyboard</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Jump into the shot-management workspace to review the shot list or storyboard grid.
        </p>
        <Link
          to="/storyboard"
          className="mt-4 inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90"
        >
          Open Storyboards
        </Link>
      </div>
    </div>
  )
}
