import { createTheme } from '@mui/material/styles';
import { palette } from './palette';
import { typography } from './typography';
import { shadows } from './shadows';
import { breakpoints } from './breakpoints';

const theme = createTheme({
  palette,
  typography,
  shadows,
  breakpoints,
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
          fontWeight: 500,
          textTransform: 'none',
          boxShadow: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          backgroundColor: '#111111',
          color: '#FFFFFF',
          border: '1px solid #111111',
          '&:hover': {
            backgroundColor: 'transparent',
            color: '#D4AF37',
            borderColor: '#D4AF37',
            transform: 'translateY(-2px)',
          },
        },
        outlinedPrimary: {
          borderColor: '#111111',
          color: '#111111',
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: '#111111',
            color: '#FFFFFF',
            borderColor: '#111111',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 12px rgba(0,0,0,0.05)',
          border: '1px solid #ECECEC',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#ECECEC',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#111111',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#D4AF37',
          },
        },
      },
    },
  },
});

export default theme;
