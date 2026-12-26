import type { ShotStatus } from '@/types/shot'

export function statusBadgeVariant(status: ShotStatus): 'default' | 'accent' | 'success' | 'warning' {
  switch (status) {
    case 'ready_for_production':
      return 'success'
    case 'image_approved':
    case 'details_complete':
      return 'accent'
    case 'awaiting_image':
      return 'warning'
    default:
      return 'default'
  }
}
