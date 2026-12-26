export type ShotStatus = 'draft' | 'awaiting_image' | 'image_approved' | 'details_complete' | 'ready_for_production'

export type ShotOrigin = 'manual' | 'ai_suggested' | 'natural_language'

export interface Scene {
  id: string
  order_index: number
  heading: string
  location: string
  time_of_day: string
}

export interface Shot {
  id: string
  shot_number: string
  order_index: number
  origin: ShotOrigin
  title: string
  description: string
  scene_id: string
  shot_type: string
  camera_angle: string
  camera_movement: string
  equipment: string
  cast: string[]
  duration_seconds: number | null
  status: ShotStatus
  locked_instructions: string
  flexible_instructions: string
  image_url: string | null
  image_approved: boolean
}

export type ShotUpdateInput = Partial<Omit<Shot, 'id' | 'shot_number' | 'order_index' | 'origin'>>

export type ShotCreateInput = Omit<Shot, 'id' | 'shot_number' | 'order_index' | 'origin'>

export const SHOT_STATUS_LABELS: Record<ShotStatus, string> = {
  draft: 'Draft',
  awaiting_image: 'Awaiting Image',
  image_approved: 'Image Approved',
  details_complete: 'Details Complete',
  ready_for_production: 'Ready for Production',
}
