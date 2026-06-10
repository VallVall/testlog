import { createBrowserRouter } from 'react-router'
import { App } from './App'
import { PlaceholderPage } from './pages/PlaceholderPage'

export const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/inbox', element: <PlaceholderPage /> },
  { path: '/inbox/starred', element: <PlaceholderPage /> },
  { path: '/inbox/drafts', element: <PlaceholderPage /> },
  { path: '/send-email', element: <PlaceholderPage /> },
  { path: '/mail', element: <PlaceholderPage /> },
  { path: '/mail/folders', element: <PlaceholderPage /> },
  { path: '/mail/folders/drafts', element: <PlaceholderPage /> },
  { path: '/mail/folders/drafts/auto-saved', element: <PlaceholderPage /> },
  { path: '/mail/folders/drafts/templates', element: <PlaceholderPage /> },
  { path: '/mail/folders/sent', element: <PlaceholderPage /> },
  { path: '/settings', element: <PlaceholderPage /> },
  { path: '/settings/profile', element: <PlaceholderPage /> },
  { path: '/settings/notifications', element: <PlaceholderPage /> },
  { path: '/starred', element: <PlaceholderPage /> },
  { path: '/sent', element: <PlaceholderPage /> },
])
