import { PaletteColorOptions } from '@mui/material';

/*
declare module '@mui/material/styles' {
  interface CustomPalette {
    bittersweet: PaletteColorOptions;
  }

  interface Palette extends CustomPalette {}

  interface PaletteOptions extends CustomPalette {}
}
*/

declare module '@mui/material/styles' {
  interface Palette {
    bittersweet: Palette['primary'];
  }

  interface PaletteOptions {
    bittersweet: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    bittersweet: true;
  }
}
