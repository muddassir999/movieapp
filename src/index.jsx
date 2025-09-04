import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { CartProvider } from './CartContext.jsx';
import { AuthContextProvider } from './AutherContext.jsx';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';

const root = ReactDOM.createRoot(document.getElementById('root'));
const queryClient=new QueryClient();
root.render(

    <AuthContextProvider>
  <QueryClientProvider client={queryClient}>
 
  <CartProvider>
    
    <App />
  
  </CartProvider>
 
    </QueryClientProvider>
    </AuthContextProvider>
    
);
reportWebVitals();
