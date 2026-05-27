import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import StripeProvider from './features/payments/StripeProvider.jsx';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StripeProvider>
      <App />
    </StripeProvider>
  </StrictMode>
);
