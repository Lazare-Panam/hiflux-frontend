'use client';

import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BLUE, BLUE_DARK } from './brand';

const theme = createTheme({
  palette: {
    primary: {
      main: BLUE,
      dark: BLUE_DARK,
      light: '#4A9FD8',
      contrastText: '#fff',
    },
    secondary: {
      main: '#1A1A1A',
      contrastText: '#fff',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F5F7FA',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#5A5A5A',
    },
  },
  typography: {
    // Barlow everywhere (loaded in app/layout.tsx as --font-heading).
    fontFamily: 'var(--font-heading), sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    // Global rule: capitalize the first letter of every word across the whole
    // site, visually. A plain `body { capitalize }` loses to nested per-section
    // rules like `.mui-xxx .MuiTypography-root { text-transform: none }` (higher
    // specificity), so we force it with !important on every element. Form fields
    // (input/textarea/select) are excluded so typed-in text isn't transformed.
    MuiCssBaseline: {
      styleOverrides: {
        'body, body *:not(input):not(textarea):not(select)': {
          textTransform: 'capitalize !important',
        },
        // Exception: email addresses keep their real (lowercase) spelling.
        // Covers any mailto link and anything marked with the no-caps class;
        // these selectors are more specific than the rule above, so they win.
        // Native buttons and form fields use the site font (Barlow) too.
        'button, input, textarea, select': { fontFamily: 'inherit' },
        'a[href^="mailto:"], a[href^="mailto:"] *, .no-caps, .no-caps *': {
          textTransform: 'none !important',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          textTransform: 'capitalize',
        },
      },
    },
    // Modern defaults: white rounded cards with a hairline border, rounded buttons.
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 14,
          border: '1px solid rgba(15,40,70,0.08)',
          boxShadow: '0 1px 2px rgba(15,40,70,0.04)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        label: {
          textTransform: 'capitalize',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'capitalize',
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: false }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}