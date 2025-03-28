import { createTheme, responsiveFontSizes } from '@mui/material';

export function pxToRem(value: number) {
  return `${value / 16}rem`;
}

const { palette } = createTheme();
// A custom theme for this app
const theme = responsiveFontSizes(
  createTheme({
    palette: {
      mode: 'light',
      bittersweet: palette.augmentColor({
        color: {
          main: '#FF5D5D',
        },
        name: 'bittersweet',
      }),
      primary: {
        main: '#161616',
      },
      secondary: {
        main: '#161616',
      },
      error: {
        main: '#ff1744',
      },
    },
    typography: {
      fontSize: 12.5,
      fontFamily: '"Hanken Grotesk", sans-serif',
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 600,
      fontWeightBold: 700,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            zIndex: 0,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            minHeight: 40,
            borderRadius: 6,
            boxShadow: 'none',
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: 'inherit',
            textDecorationColor: 'transparent',
          },
        },
      },
    },
  }),
);

export default theme;
