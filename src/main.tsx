import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ImageLightboxProvider } from './context/ImageLightboxContext';
import { enforceProductionHttps } from './utils/httpsGuard';
import './index.css';

enforceProductionHttps();
document.documentElement.classList.remove('dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ImageLightboxProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </ImageLightboxProvider>
    </ErrorBoundary>
  </StrictMode>
);
