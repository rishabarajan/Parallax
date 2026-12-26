import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { api } from '@/lib/api'
import type { ShotCreateInput, ShotUpdateInput } from '@/types/shot'

export const shotsQueryKey = ['shots'] as const
export const scenesQueryKey = ['scenes'] as const

export function useScenes() {
  return useQuery({ queryKey: scenesQueryKey, queryFn: api.getScenes })
}

export function useShots() {
  return useQuery({ queryKey: shotsQueryKey, queryFn: api.getShots })
}

export function useCreateShot() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ShotCreateInput) => api.createShot(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shotsQueryKey }),
  })
}

export function useUpdateShot() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ShotUpdateInput }) => api.updateShot(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shotsQueryKey }),
  })
}

export function useDeleteShot() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.deleteShot(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: shotsQueryKey }),
  })
}
