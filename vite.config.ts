import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isProduction = process.env.NODE_ENV === 'production';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  ssr: {
    noExternal: [
      'react-helmet-async',
      '@ant-design/react-slick',
      '@mui/icons-material',
      ...(isProduction ? ['@mui/material', '@mui/utils', '@mui/system', '@mui/styled-engine'] : []),
    ],
  },
  server: {
    hmr: {
      port: 54321,
      protocol: 'ws',
    },
  },
});
