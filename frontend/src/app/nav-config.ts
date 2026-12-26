import {
  Boxes,
  Camera,
  Clapperboard,
  Film,
  Gauge,
  Image,
  LayoutDashboard,
  Library,
  ListTree,
  MapPin,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  implemented: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, implemented: true },
      { label: 'My Films', path: '/my-films', icon: Film, implemented: false },
    ],
  },
  {
    label: 'Film Development',
    items: [
      { label: 'Screenplay Explorer', path: '/screenplay-explorer', icon: ListTree, implemented: false },
      { label: 'Film Brain', path: '/film-brain', icon: Sparkles, implemented: false },
      { label: 'Characters', path: '/characters', icon: Users, implemented: false },
      { label: 'Locations & Props', path: '/locations-props', icon: MapPin, implemented: false },
      { label: 'Scene Director', path: '/scene-director', icon: Clapperboard, implemented: false },
    ],
  },
  {
    label: 'Pre-production',
    items: [
      { label: 'Shot Designer', path: '/shot-designer', icon: Camera, implemented: false },
      { label: 'Storyboards', path: '/storyboard', icon: Image, implemented: true },
      { label: 'Reference Library', path: '/reference-library', icon: Library, implemented: false },
      { label: 'Continuity Manager', path: '/continuity', icon: ShieldCheck, implemented: false },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'AI Providers', path: '/ai-providers', icon: Boxes, implemented: false },
      { label: 'AI Usage', path: '/ai-usage', icon: Gauge, implemented: false },
      { label: 'Feature Management', path: '/feature-management', icon: SlidersHorizontal, implemented: false },
      { label: 'Settings', path: '/settings', icon: Settings, implemented: true },
    ],
  },
]
