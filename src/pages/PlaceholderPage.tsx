import { useLocation } from 'react-router'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Layout } from '../components/layout'

function titleFromPath(pathname: string) {
  const last = pathname.split('/').filter(Boolean).at(-1) ?? ''
  return last.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export function PlaceholderPage() {
  const { pathname } = useLocation()
  const title = titleFromPath(pathname)

  return (
    <Layout title={title}>
      <Box>
        <Typography variant="h4">{title}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          This is the {title} page.
        </Typography>
      </Box>
    </Layout>
  )
}
