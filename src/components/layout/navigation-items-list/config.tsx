import InboxIcon from '@mui/icons-material/MoveToInbox'
import MailIcon from '@mui/icons-material/Mail'
import StarIcon from '@mui/icons-material/Star'
import SendIcon from '@mui/icons-material/Send'
import DraftsIcon from '@mui/icons-material/Drafts'
import FolderIcon from '@mui/icons-material/Folder'
import SettingsIcon from '@mui/icons-material/Settings'
import PersonIcon from '@mui/icons-material/Person'
import NotificationsIcon from '@mui/icons-material/Notifications'
import type { NavItem } from './types'

export const sx = { fontSize: 20 }

export const navItems: NavItem[] = [
  {
    label: 'Inbox',
    path: '/inbox',
    icon: <InboxIcon sx={sx} />,
    children: [
      { label: 'Starred', path: '/inbox/starred', icon: <StarIcon sx={sx} /> },
      { label: 'Drafts', path: '/inbox/drafts', icon: <DraftsIcon sx={sx} /> },
    ],
  },
  {
    label: 'Send email',
    path: '/send-email',
    icon: <SendIcon sx={sx} />,
  },
  {
    label: 'Mail',
    path: '/mail',
    icon: <MailIcon sx={sx} />,
    children: [
      {
        label: 'Folders',
        path: '/mail/folders',
        icon: <FolderIcon sx={sx} />,
        children: [
          {
            label: 'Drafts',
            path: '/mail/folders/drafts',
            icon: <DraftsIcon sx={sx} />,
            children: [
              {
                label: 'Auto-saved',
                path: '/mail/folders/drafts/auto-saved',
                icon: <DraftsIcon sx={sx} />,
              },
              {
                label: 'Templates',
                path: '/mail/folders/drafts/templates',
                icon: <DraftsIcon sx={sx} />,
              },
            ],
          },
          { label: 'Sent', path: '/mail/folders/sent', icon: <SendIcon sx={sx} /> },
        ],
      },
    ],
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: <SettingsIcon sx={sx} />,
    children: [
      { label: 'Profile', path: '/settings/profile', icon: <PersonIcon sx={sx} /> },
      {
        label: 'Notifications',
        path: '/settings/notifications',
        icon: <NotificationsIcon sx={sx} />,
      },
    ],
  },
  {
    label: 'Starred',
    path: '/starred',
    icon: <StarIcon sx={sx} />,
  },
  {
    label: 'Sent',
    path: '/sent',
    icon: <SendIcon sx={sx} />,
  },
]

export const settingsNavItems: NavItem[] = [
  { label: 'Settings', icon: <SettingsIcon sx={sx} /> },
]
