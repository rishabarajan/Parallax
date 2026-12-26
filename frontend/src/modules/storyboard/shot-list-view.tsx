import { ArrowDown, ArrowUp, Search } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'

import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useWorkspaceStore, type SortKey } from '@/stores/workspace-store'
import type { Scene, Shot } from '@/types/shot'

import { statusBadgeVariant } from './status'
import { SHOT_STATUS_LABELS } from '@/types/shot'

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'shot_number', label: '#' },
  { key: 'order_index', label: 'Description' },
  { key: 'status', label: 'Status' },
  { key: 'duration_seconds', label: 'Duration' },
]

export function ShotListView({ shots, scenes }: { shots: Shot[]; scenes: Scene[] }) {
  const search = useWorkspaceStore((s) => s.listSearch)
  const setSearch = useWorkspaceStore((s) => s.setListSearch)
  const sortKey = useWorkspaceStore((s) => s.listSortKey)
  const sortDir = useWorkspaceStore((s) => s.listSortDir)
  const setSort = useWorkspaceStore((s) => s.setListSort)
  const scrollTop = useWorkspaceStore((s) => s.listScrollTop)
  const setScrollTop = useWorkspaceStore((s) => s.setListScrollTop)
  const openShot = useWorkspaceStore((s) => s.openShot)

  const sceneById = useMemo(() => new Map(scenes.map((s) => [s.id, s])), [scenes])

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = scrollTop
  }, [scrollTop])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let result = shots
    if (q) {
      result = result.filter(
        (shot) =>
          shot.title.toLowerCase().includes(q) ||
          shot.description.toLowerCase().includes(q) ||
          shot.shot_number.includes(q),
      )
    }
    const sorted = [...result].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return sorted
  }, [shots, search, sortKey, sortDir])

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSort(key, sortDir === 'asc' ? 'desc' : 'asc')
    else setSort(key, 'asc')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-5 py-2.5">
        <div className="relative w-72">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shots…"
            className="pl-8"
          />
        </div>
        <span className="text-xs text-muted-foreground">{filtered.length} shots</span>
      </div>

      <div
        ref={containerRef}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        className="min-h-0 flex-1 overflow-auto"
      >
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-panel">
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              {COLUMNS.map((col) => (
                <th key={col.key} className="px-5 py-2 font-medium">
                  <button className="flex items-center gap-1" onClick={() => toggleSort(col.key)}>
                    {col.label}
                    {sortKey === col.key &&
                      (sortDir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </button>
                </th>
              ))}
              <th className="px-5 py-2 font-medium">Scene</th>
              <th className="px-5 py-2 font-medium">Cast</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((shot) => (
              <tr
                key={shot.id}
                onClick={() => openShot(shot.id, 'list')}
                className="cursor-pointer border-b border-border transition-colors hover:bg-elevated"
              >
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{shot.shot_number}</td>
                <td className="px-5 py-3">
                  <div className="font-medium">{shot.title || 'Untitled shot'}</div>
                  <div className="line-clamp-1 text-xs text-muted-foreground">{shot.description}</div>
                </td>
                <td className="px-5 py-3">
                  <Badge variant={statusBadgeVariant(shot.status)}>{SHOT_STATUS_LABELS[shot.status]}</Badge>
                </td>
                <td className="px-5 py-3 text-muted-foreground">
                  {shot.duration_seconds != null ? `${shot.duration_seconds}s` : '—'}
                </td>
                <td className={cn('px-5 py-3 text-muted-foreground')}>
                  {sceneById.get(shot.scene_id)?.heading ?? '—'}
                </td>
                <td className="px-5 py-3 text-muted-foreground">{shot.cast.join(', ') || '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">
                  No shots match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
