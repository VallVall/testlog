import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Popover from '@mui/material/Popover'
import Tooltip from '@mui/material/Tooltip'
import ExpandLess from '@mui/icons-material/ExpandLess'
import ExpandMore from '@mui/icons-material/ExpandMore'
import { useLayoutStore } from '../layout-store'
import { sx } from './config'
import { mergeNavigationItems } from './merge-navigation-items'
import { useSent } from './use-sent'
import { useSendEmail } from './use-send-email'
import type { NavItem } from './types'

function NavigationPopoverItem({
  item,
  depth = 0,
  onClose,
}: {
  item: NavItem
  depth?: number
  onClose?: () => void
}) {
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(false)
  const hasChildren = !!item.children?.length

  const handleClick = () => {
    if (hasChildren) {
      setExpanded((p) => !p)
    } else {
      if (item.path) {
        navigate(item.path)
        onClose?.()
      }
      item.onClick?.()
    }
  }

  return (
    <>
      <ListItem disablePadding sx={{ display: 'block' }}>
        <ListItemButton onClick={handleClick} sx={{ minHeight: 40, pl: 2 + depth * 2, pr: 2 }}>
          {item.icon && <ListItemIcon sx={{ minWidth: 0, mr: 2 }}>{item.icon}</ListItemIcon>}
          <ListItemText primary={item.label} />
          {hasChildren && (expanded ? <ExpandLess /> : <ExpandMore />)}
        </ListItemButton>
      </ListItem>
      {hasChildren && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {item.children!.map((child) => (
              <NavigationPopoverItem
                key={child.label}
                item={child}
                depth={depth + 1}
                onClose={onClose}
              />
            ))}
          </List>
        </Collapse>
      )}
    </>
  )
}

export function NavigationItem({ item, depth }: { item: NavItem; depth: number }) {
  const navigate = useNavigate()
  const location = useLocation()
  const drawerOpen = useLayoutStore((s) => s.drawerOpen)
  const [expanded, setExpanded] = useState(false)
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const hasChildren = !!item.children?.length
  const isActive = !!item.path && location.pathname === item.path

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (hasChildren && !drawerOpen) {
      setAnchorEl(e.currentTarget)
    } else if (hasChildren && drawerOpen) {
      setExpanded((p) => !p)
      if (item.path) navigate(item.path)
    } else {
      if (item.path) navigate(item.path)
      item.onClick?.()
    }
  }

  return (
    <>
      <ListItem disablePadding sx={{ display: 'block', pl: drawerOpen ? depth * 3.5 : 0 }}>
        <Tooltip
          title={item.label}
          placement="right"
          disableHoverListener={drawerOpen}
          disableFocusListener={drawerOpen}
          disableTouchListener={drawerOpen}
        >
          <ListItemButton
            onClick={handleClick}
            sx={[
              {
                height: 36,
                px: 1.5,
                py: 0,
                backgroundColor: isActive ? '#84D300' : 'transparent',
                borderRadius: 1,
                '&:hover': { backgroundColor: isActive ? '#84D300' : '#262626' },
              },
              drawerOpen ? { justifyContent: 'initial' } : { justifyContent: 'center' },
            ]}
          >
            <ListItemIcon
              sx={[
                { minWidth: 0, justifyContent: 'center', color: isActive ? '#1A1A1A' : '#888888' },
                drawerOpen ? { mr: 1 } : { mr: 'auto' },
              ]}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              sx={[
                { color: isActive ? '#1A1A1A' : '#E7E7E7' },
                drawerOpen ? { opacity: 1 } : { opacity: 0 },
              ]}
            />
            {hasChildren &&
              drawerOpen &&
              (expanded ? (
                <ExpandLess sx={[sx, { color: isActive ? '#1A1A1A' : '#888888' }]} />
              ) : (
                <ExpandMore sx={[sx, { color: isActive ? '#1A1A1A' : '#888888' }]} />
              ))}
          </ListItemButton>
        </Tooltip>
      </ListItem>

      {hasChildren && drawerOpen && (
        <Box sx={{ position: 'relative' }}>
          <Box
            sx={{
              position: 'absolute',
              left: `${depth * 28 + 22}px`,
              top: 0,
              bottom: 0,
              width: '1px',
              bgcolor: expanded ? '#262626' : 'transparent',
              borderRadius: 1,
              transition: 'background-color 300ms',
            }}
          />
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {item.children!.map((child) => (
                <NavigationItem key={child.label} item={child} depth={depth + 1} />
              ))}
            </List>
          </Collapse>
        </Box>
      )}

      {hasChildren && !drawerOpen && (
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          disableRestoreFocus
          slotProps={{ paper: { sx: { minWidth: 200 } } }}
        >
          <List disablePadding>
            {item.children!.map((child) => (
              <NavigationPopoverItem
                key={child.label}
                item={child}
                onClose={() => setAnchorEl(null)}
              />
            ))}
          </List>
        </Popover>
      )}
    </>
  )
}

export function NavigationItemsList({ navItems }: { navItems: NavItem[] }) {
  const sent = useSent()
  const sendEmail = useSendEmail()

  const items = useMemo(
    () =>
      mergeNavigationItems(navItems, [
        {
          path: '/sent',
          children: sent.data.map((item) => ({ label: item.title, path: `/sent/${item.id}` })),
        },
        {
          path: '/send-email',
          children: sendEmail.data.map((item) => ({
            label: item.message,
            path: `/send-email/${item.id}`,
          })),
        },
      ]),
    [navItems, sent.data, sendEmail.data],
  )

  return (
    <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1, py: 1.5, px: 2 }}>
      {items.map((item) => (
        <NavigationItem key={item.label} item={item} depth={0} />
      ))}
    </List>
  )
}
