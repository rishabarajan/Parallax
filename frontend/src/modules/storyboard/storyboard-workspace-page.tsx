import { LayoutGrid, Plus, Table2 } from 'lucide-react'
import { useMemo } from 'react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCreateShot, useScenes, useShots } from '@/hooks/use-shots'
import { cn } from '@/lib/utils'
import { ALL_SCENES, useWorkspaceStore } from '@/stores/workspace-store'

import { ShotListView } from './shot-list-view'
import { StoryboardGridView } from './storyboard-grid-view'

export function StoryboardWorkspacePage() {
  const { data: scenes = [] } = useScenes()
  const { data: shots = [], isLoading, isError } = useShots()
  const createShot = useCreateShot()

  const view = useWorkspaceStore((s) => s.view)
  const setView = useWorkspaceStore((s) => s.setView)
  const sceneId = useWorkspaceStore((s) => (view === 'list' ? s.listSceneId : s.storyboardSceneId))
  const setSceneId = useWorkspaceStore((s) => (view === 'list' ? s.setListSceneId : s.setStoryboardSceneId))
  const openShot = useWorkspaceStore((s) => s.openShot)

  const filteredShots = useMemo(
    () => (sceneId === ALL_SCENES ? shots : shots.filter((s) => s.scene_id === sceneId)),
    [shots, sceneId],
  )

  function handleAddShot() {
    const targetScene = sceneId === ALL_SCENES ? scenes[0]?.id : sceneId
    if (!targetScene) return
    createShot.mutate(
      {
        title: 'Untitled shot',
        description: '',
        scene_id: targetScene,
        shot_type: '',
        camera_angle: '',
        camera_movement: '',
        equipment: '',
        cast: [],
        duration_seconds: null,
        status: 'draft',
        locked_instructions: '',
        flexible_instructions: '',
        image_url: null,
        image_approved: false,
      },
      { onSuccess: (shot) => openShot(shot.id, view) },
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-border bg-panel px-5 py-3">
        <div className="flex items-center rounded-md border border-border p-0.5">
          <button
            onClick={() => setView('list')}
            className={cn(
              'flex items-center gap-1.5 rounded px-2.5 py-1.5 text-sm transition-colors',
              view === 'list' ? 'bg-elevated font-medium text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Table2 className="h-4 w-4" /> Shot List
          </button>
          <button
            onClick={() => setView('storyboard')}
            className={cn(
              'flex items-center gap-1.5 rounded px-2.5 py-1.5 text-sm transition-colors',
              view === 'storyboard'
                ? 'bg-elevated font-medium text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <LayoutGrid className="h-4 w-4" /> Storyboard
          </button>
        </div>

        <Select value={sceneId} onValueChange={setSceneId}>
          <SelectTrigger className="w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_SCENES}>All scenes</SelectItem>
            {scenes.map((scene) => (
              <SelectItem key={scene.id} value={scene.id}>
                {scene.heading}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline" disabled title="Export is implemented in a later phase">
            Export PDF
          </Button>
          <Button size="sm" onClick={handleAddShot} disabled={createShot.isPending || scenes.length === 0}>
            <Plus className="h-4 w-4" /> Add Shot
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        {isLoading && <div className="p-6 text-sm text-muted-foreground">Loading shots…</div>}
        {isError && (
          <div className="p-6 text-sm text-warning">
            Could not reach the backend. Check that the API server is running.
          </div>
        )}
        {!isLoading && !isError && view === 'list' && <ShotListView shots={filteredShots} scenes={scenes} />}
        {!isLoading && !isError && view === 'storyboard' && <StoryboardGridView shots={filteredShots} scenes={scenes} />}
      </div>
    </div>
  )
}
