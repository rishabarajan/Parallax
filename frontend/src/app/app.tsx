import { Navigate, Route, Routes } from 'react-router-dom'

import { PlaceholderPage } from '@/components/placeholder-page'
import { DashboardPage } from '@/modules/dashboard/dashboard-page'
import { SettingsPage } from '@/modules/settings/settings-page'
import { StoryboardWorkspacePage } from '@/modules/storyboard/storyboard-workspace-page'

import { AppLayout } from './app-layout'
import { NAV_GROUPS } from './nav-config'

const placeholderItems = NAV_GROUPS.flatMap((g) => g.items).filter((item) => !item.implemented)

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/storyboard" element={<StoryboardWorkspacePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        {placeholderItems.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={
              <PlaceholderPage
                title={item.label}
                icon={item.icon}
                phaseNote="This module is on the PARALLAX roadmap and hasn't been built yet. It will arrive in a later development phase."
              />
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
