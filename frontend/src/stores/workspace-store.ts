import { create } from 'zustand'

export type ShotView = 'list' | 'storyboard'
export type SortKey = 'order_index' | 'shot_number' | 'status' | 'duration_seconds'
export type SortDir = 'asc' | 'desc'

interface WorkspaceState {
  view: ShotView
  setView: (view: ShotView) => void

  activeShotId: string | null
  openedFromView: ShotView | null
  openShot: (id: string, fromView: ShotView) => void
  closeShot: () => void
  setActiveShotId: (id: string | null) => void

  listSearch: string
  setListSearch: (value: string) => void
  listSceneId: string
  setListSceneId: (value: string) => void
  listSortKey: SortKey
  listSortDir: SortDir
  setListSort: (key: SortKey, dir: SortDir) => void
  listScrollTop: number
  setListScrollTop: (value: number) => void

  storyboardSceneId: string
  setStoryboardSceneId: (value: string) => void
  storyboardScrollTop: number
  setStoryboardScrollTop: (value: number) => void
}

export const ALL_SCENES = 'all'

export const useWorkspaceStore = create<WorkspaceState>()((set) => ({
  view: 'storyboard',
  setView: (view) => set({ view }),

  activeShotId: null,
  openedFromView: null,
  openShot: (id, fromView) => set({ activeShotId: id, openedFromView: fromView }),
  closeShot: () => set({ activeShotId: null, openedFromView: null }),
  setActiveShotId: (id) => set({ activeShotId: id }),

  listSearch: '',
  setListSearch: (value) => set({ listSearch: value }),
  listSceneId: ALL_SCENES,
  setListSceneId: (value) => set({ listSceneId: value }),
  listSortKey: 'order_index',
  listSortDir: 'asc',
  setListSort: (key, dir) => set({ listSortKey: key, listSortDir: dir }),
  listScrollTop: 0,
  setListScrollTop: (value) => set({ listScrollTop: value }),

  storyboardSceneId: ALL_SCENES,
  setStoryboardSceneId: (value) => set({ storyboardSceneId: value }),
  storyboardScrollTop: 0,
  setStoryboardScrollTop: (value) => set({ storyboardScrollTop: value }),
}))
