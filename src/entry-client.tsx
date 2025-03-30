import { hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import createEmotionCache from './createEmotionCache';
import routes from './routes';
import { hydrate } from '@tanstack/react-query';
import { getQueryClient } from './utils/queryClient.ts';

declare global {
  interface Window {
    __REHYDRATED_STATE__?: unknown;
  }
}

const queryClient = getQueryClient();

if (window.__REHYDRATED_STATE__) {
  hydrate(queryClient, window.__REHYDRATED_STATE__);
}

const cache = createEmotionCache();

hydrateRoot(
  document.getElementById('root') as HTMLElement,
  <App emotionCache={cache} queryClient={queryClient}>
    <RouterProvider router={createBrowserRouter(routes)} fallbackElement={<h1>Loading...</h1>} />
  </App>,
);
