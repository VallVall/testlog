import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import CssBaseline from '@mui/material/CssBaseline'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import MenuIcon from '@mui/icons-material/Menu'
import { AppBar } from './app-bar'
import { Drawer } from './drawer'
import { DrawerHeader } from './drawer-header'
import { NavigationItemsList, navItems, settingsNavItems } from './navigation-items-list'
import { useLayoutStore } from './layout-store'

interface LayoutProps {
  title?: string
  children: React.ReactNode
}

export function Layout({ title = 'App', children }: LayoutProps) {
  const theme = useTheme()
  const { drawerOpen, openDrawer, closeDrawer } = useLayoutStore()

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={drawerOpen}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={openDrawer}
            edge="start"
            sx={[{ marginRight: 5 }, drawerOpen && { display: 'none' }]}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {title}
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={drawerOpen}>
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          <DrawerHeader>
            <IconButton onClick={closeDrawer}>
              {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          </DrawerHeader>
          <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
            <NavigationItemsList navItems={navItems} />
          </Box>
          <Divider />
          <NavigationItemsList navItems={settingsNavItems} />
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        {children}
      </Box>
    </Box>
  )
}
