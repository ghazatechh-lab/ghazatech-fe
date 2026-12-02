import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

// Fail closed: only the explicit ecommerce setting enables the original app.
const ecommerceEnabled = import.meta.env.VITE_SITE_MODE === 'ecommerce';
const Site = ecommerceEnabled
  ? lazy(() => import('./App.tsx'))
  : lazy(() => import('./pages/CompanyLanding'));

if (!ecommerceEnabled && (window.location.pathname !== '/' || window.location.search)) {
  window.history.replaceState(null, '', '/');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><Suspense fallback={null}><Site /></Suspense></StrictMode>
);
