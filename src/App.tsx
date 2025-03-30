import { CacheProvider, EmotionCache } from '@emotion/react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import React, { FC, PropsWithChildren } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import theme from './theme';
import GlobalStyles from './GlobalStyles.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Works also with SSR as expected

const App: FC<
  PropsWithChildren<{
    emotionCache: EmotionCache;
    queryClient: QueryClient;
    helmetContext?: any;
  }>
> = (props) => {
  const { emotionCache, helmetContext } = props;
  return (
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <QueryClientProvider client={props.queryClient}>
          <CacheProvider value={emotionCache}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <GlobalStyles />
              <Helmet>
                <title>MUI + VITE</title>
              </Helmet>
              {props.children}
              <ReactQueryDevtools initialIsOpen={false} />
            </ThemeProvider>
          </CacheProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </React.StrictMode>
  );
};

export default App;
