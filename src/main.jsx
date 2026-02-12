import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ProductsProvider } from './context/ProductsContext.jsx'; 
import { AuthProvider } from './context/AuthContext.jsx'; 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductsProvider>
     <AuthProvider>
        <App />
      </AuthProvider>
    </ProductsProvider>
  </StrictMode>
);