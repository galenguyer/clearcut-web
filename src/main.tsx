import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider, DEFAULT_THEME } from '@mantine/core';
import App from './App.tsx';
import '@mantine/core/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MantineProvider theme={DEFAULT_THEME}>
        <App />
      </MantineProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
