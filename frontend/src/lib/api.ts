import type { Scene, Shot, ShotCreateInput, ShotUpdateInput } from '@/types/shot'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Request failed (${res.status}): ${body || res.statusText}`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  health: () => request<{ status: string }>('/health'),
  getScenes: () => request<Scene[]>('/api/scenes'),
  getShots: () => request<Shot[]>('/api/shots'),
  getShot: (id: string) => request<Shot>(`/api/shots/${id}`),
  createShot: (data: ShotCreateInput) =>
    request<Shot>('/api/shots', { method: 'POST', body: JSON.stringify(data) }),
  updateShot: (id: string, data: ShotUpdateInput) =>
    request<Shot>(`/api/shots/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteShot: (id: string) => request<void>(`/api/shots/${id}`, { method: 'DELETE' }),
}
