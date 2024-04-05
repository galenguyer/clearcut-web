import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider, DEFAULT_THEME } from '@mantine/core';
import App from './App.tsx';
import '@mantine/core/styles.css';

import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en';
import { HeaderProvider } from './hooks/useHeader.tsx';
import { SystemsProvider } from './hooks/useSystems.tsx';

TimeAgo.addDefaultLocale(en);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MantineProvider theme={DEFAULT_THEME}>
        <SystemsProvider>
          <HeaderProvider>
            <App />
          </HeaderProvider>
        </SystemsProvider>
      </MantineProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
