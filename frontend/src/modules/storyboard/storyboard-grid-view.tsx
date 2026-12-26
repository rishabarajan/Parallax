import { ImageOff } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import { useWorkspaceStore } from '@/stores/workspace-store'
import { SHOT_STATUS_LABELS, type Scene, type Shot } from '@/types/shot'

import { statusBadgeVariant } from './status'

export function StoryboardGridView({ shots, scenes }: { shots: Shot[]; scenes: Scene[] }) {
  const scrollTop = useWorkspaceStore((s) => s.storyboardScrollTop)
  const setScrollTop = useWorkspaceStore((s) => s.setStoryboardScrollTop)
  const openShot = useWorkspaceStore((s) => s.openShot)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = scrollTop
  }, [scrollTop])

  const sceneById = useMemo(() => new Map(scenes.map((s) => [s.id, s])), [scenes])
  const ordered = useMemo(() => [...shots].sort((a, b) => a.order_index - b.order_index), [shots])

  return (
    <div
      ref={containerRef}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className="h-full overflow-auto p-5"
    >
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {ordered.map((shot) => (
          <button
            key={shot.id}
            onClick={() => openShot(shot.id, 'storyboard')}
            className="flex flex-col overflow-hidden rounded-lg border border-border bg-panel text-left transition-colors hover:border-accent"
          >
            <div className="flex aspect-video items-center justify-center bg-elevated">
              {shot.image_url ? (
                <img src={shot.image_url} alt={shot.title} className="h-full w-full object-cover" />
              ) : (
                <ImageOff className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div className="flex flex-col gap-1.5 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">{shot.shot_number}</span>
                <Badge variant={statusBadgeVariant(shot.status)}>{SHOT_STATUS_LABELS[shot.status]}</Badge>
              </div>
              <div className="truncate text-sm font-medium">{shot.title || 'Untitled shot'}</div>
              <div className="line-clamp-2 text-xs text-muted-foreground">{shot.description || 'No description yet.'}</div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span>{shot.shot_type || 'Type —'}</span>
                <span>·</span>
                <span>{shot.camera_angle || 'Angle —'}</span>
                <span>·</span>
                <span>{sceneById.get(shot.scene_id)?.heading ?? ''}</span>
              </div>
            </div>
          </button>
        ))}
        {ordered.length === 0 && (
          <div className="col-span-full py-16 text-center text-muted-foreground">No shots in this scene yet.</div>
        )}
      </div>
    </div>
  )
}
