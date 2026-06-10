import { createTheme } from '@mui/material'

export const theme = createTheme({
  // palette: {
  //   mode: 'dark',
  // },
  components: {
    MuiTableRow: {
      styleOverrides: {
        head: { height: 40 },
        root: { height: 64 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          paddingTop: 0,
          paddingBottom: 0,
        },
        head: {
          color: '#6A798D',
          backgroundColor: '#F4F5F7',
        },
        body: {
          color: '#1A1A1A',
          borderBottom: '1px solid #EDEEF1',
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          color: '#6A798D',
          '&.Mui-selected': {
            backgroundColor: '#F4F5F7',
            color: '#4F4F4F',
            '&:hover': {
              backgroundColor: '#E8E9EC',
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        outlined: {
          borderColor: '#EDEEF1',
          color: '#1A1A1A',
          borderRadius: 8,
          textTransform: 'none',
          '&:hover': {
            borderColor: '#C0C4CC',
            backgroundColor: 'transparent',
          },
          '&.Mui-disabled': {
            borderColor: '#EDEEF1',
            color: '#C0C4CC',
          },
        },
      },
    },
  },
})
