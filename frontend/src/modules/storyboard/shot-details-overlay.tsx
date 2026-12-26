import { ChevronRight, ImageOff, LayoutGrid, Table2, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogCloseButton, DialogOverlayContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useDeleteShot, useScenes, useShots, useUpdateShot } from '@/hooks/use-shots'
import { cn } from '@/lib/utils'
import { ALL_SCENES, useWorkspaceStore } from '@/stores/workspace-store'
import { SHOT_STATUS_LABELS, type Shot, type ShotStatus } from '@/types/shot'

import { statusBadgeVariant } from './status'

const STATUS_OPTIONS = Object.keys(SHOT_STATUS_LABELS) as ShotStatus[]

function useDebouncedShotSave(shot: Shot | undefined) {
  const updateShot = useUpdateShot()
  const [draft, setDraft] = useState<Shot | null>(null)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setDraft(shot ?? null)
    setSaveState('idle')
  }, [shot?.id])

  function patch(fields: Partial<Shot>) {
    if (!draft) return
    const next = { ...draft, ...fields }
    setDraft(next)
    setSaveState('saving')
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      updateShot.mutate(
        { id: next.id, data: fields },
        { onSuccess: () => setSaveState('saved') },
      )
    }, 500)
  }

  return { draft, patch, saveState }
}

export function ShotDetailsOverlay() {
  const activeShotId = useWorkspaceStore((s) => s.activeShotId)
  const closeShot = useWorkspaceStore((s) => s.closeShot)
  const openShot = useWorkspaceStore((s) => s.openShot)
  const view = useWorkspaceStore((s) => s.view)
  const setView = useWorkspaceStore((s) => s.setView)
  const setListSceneId = useWorkspaceStore((s) => s.setListSceneId)
  const setStoryboardSceneId = useWorkspaceStore((s) => s.setStoryboardSceneId)

  const { data: shots = [] } = useShots()
  const { data: scenes = [] } = useScenes()
  const deleteShot = useDeleteShot()

  const orderedShots = useMemo(() => [...shots].sort((a, b) => a.order_index - b.order_index), [shots])
  const currentIndex = orderedShots.findIndex((s) => s.id === activeShotId)
  const shot = currentIndex >= 0 ? orderedShots[currentIndex] : undefined
  const prevShot = currentIndex > 0 ? orderedShots[currentIndex - 1] : undefined
  const nextShot = currentIndex >= 0 && currentIndex < orderedShots.length - 1 ? orderedShots[currentIndex + 1] : undefined

  const { draft, patch, saveState } = useDebouncedShotSave(shot)
  const scene = scenes.find((s) => s.id === draft?.scene_id)

  function setScopedScene(sceneId: string) {
    if (view === 'list') setListSceneId(sceneId)
    else setStoryboardSceneId(sceneId)
  }

  function handleDelete() {
    if (!shot) return
    if (!window.confirm(`Delete shot ${shot.shot_number}? This cannot be undone.`)) return
    deleteShot.mutate(shot.id, {
      onSuccess: () => {
        if (nextShot) openShot(nextShot.id, view)
        else if (prevShot) openShot(prevShot.id, view)
        else closeShot()
      },
    })
  }

  return (
    <Dialog open={!!activeShotId} onOpenChange={(open) => !open && closeShot()}>
      {activeShotId && draft && (
        <DialogOverlayContent>
          <div className="flex shrink-0 flex-col gap-2 border-b border-border px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                <button className="hover:text-foreground" onClick={() => setScopedScene(ALL_SCENES)}>
                  All Shots
                </button>
                {scene && (
                  <>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <button className="hover:text-foreground" onClick={() => setScopedScene(scene.id)}>
                      {scene.heading}
                    </button>
                  </>
                )}
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="truncate font-medium text-foreground">
                  Shot {draft.shot_number} — {draft.title || 'Untitled'}
                </span>
              </div>
              <DialogCloseButton />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-md border border-border p-0.5">
                <button
                  onClick={() => setView('list')}
                  className={cn(
                    'flex items-center gap-1.5 rounded px-2 py-1 text-xs',
                    view === 'list' ? 'bg-elevated font-medium' : 'text-muted-foreground',
                  )}
                >
                  <Table2 className="h-3.5 w-3.5" /> List
                </button>
                <button
                  onClick={() => setView('storyboard')}
                  className={cn(
                    'flex items-center gap-1.5 rounded px-2 py-1 text-xs',
                    view === 'storyboard' ? 'bg-elevated font-medium' : 'text-muted-foreground',
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" /> Storyboard
                </button>
              </div>

              <Button size="sm" variant="outline" disabled title="Export is implemented in a later phase">
                Export Current View
              </Button>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved' : ''}
                </span>
                <Button size="sm" variant="outline" disabled={!prevShot} onClick={() => prevShot && openShot(prevShot.id, view)}>
                  Previous
                </Button>
                <Button size="sm" variant="outline" disabled={!nextShot} onClick={() => nextShot && openShot(nextShot.id, view)}>
                  Next
                </Button>
                <Button size="sm" variant="destructive" onClick={handleDelete}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[1.1fr_1fr] overflow-hidden">
            <div className="flex items-center justify-center overflow-auto bg-elevated/40 p-6">
              {draft.image_url ? (
                <img src={draft.image_url} alt={draft.title} className="max-h-full max-w-full rounded-md object-contain" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <ImageOff className="h-10 w-10" />
                  <span className="text-sm">No image attached yet</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 overflow-y-auto p-6">
              <div className="flex items-center gap-2">
                <Badge variant={statusBadgeVariant(draft.status)}>{SHOT_STATUS_LABELS[draft.status]}</Badge>
                <Select value={draft.status} onValueChange={(v) => patch({ status: v as ShotStatus })}>
                  <SelectTrigger className="w-56">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {SHOT_STATUS_LABELS[s]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Field label="Title">
                <Input value={draft.title} onChange={(e) => patch({ title: e.target.value })} />
              </Field>

              <Field label="Description">
                <Textarea value={draft.description} onChange={(e) => patch({ description: e.target.value })} rows={3} />
              </Field>

              <Field label="Scene">
                <Select value={draft.scene_id} onValueChange={(v) => patch({ scene_id: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {scenes.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.heading}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Shot type">
                  <Input value={draft.shot_type} onChange={(e) => patch({ shot_type: e.target.value })} />
                </Field>
                <Field label="Camera angle">
                  <Input value={draft.camera_angle} onChange={(e) => patch({ camera_angle: e.target.value })} />
                </Field>
                <Field label="Camera movement">
                  <Input value={draft.camera_movement} onChange={(e) => patch({ camera_movement: e.target.value })} />
                </Field>
                <Field label="Equipment">
                  <Input value={draft.equipment} onChange={(e) => patch({ equipment: e.target.value })} />
                </Field>
                <Field label="Duration (seconds)">
                  <Input
                    type="number"
                    value={draft.duration_seconds ?? ''}
                    onChange={(e) => patch({ duration_seconds: e.target.value === '' ? null : Number(e.target.value) })}
                  />
                </Field>
                <Field label="Cast (comma separated)">
                  <Input
                    value={draft.cast.join(', ')}
                    onChange={(e) =>
                      patch({ cast: e.target.value.split(',').map((c) => c.trim()).filter(Boolean) })
                    }
                  />
                </Field>
              </div>

              <Field label="Locked instructions" hint="Mandatory requirements — must not be silently changed by AI.">
                <Textarea
                  value={draft.locked_instructions}
                  onChange={(e) => patch({ locked_instructions: e.target.value })}
                  rows={2}
                />
              </Field>

              <Field label="Flexible instructions" hint="Preferences that may be adjusted through suggestions.">
                <Textarea
                  value={draft.flexible_instructions}
                  onChange={(e) => patch({ flexible_instructions: e.target.value })}
                  rows={2}
                />
              </Field>
            </div>
          </div>
        </DialogOverlayContent>
      )}
    </Dialog>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  )
}
