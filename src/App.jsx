import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';

import { store } from './redux/store';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { SearchProvider } from './context/SearchContext';
import { ThemeProvider as AppThemeProvider } from './context/ThemeContext';
import muiTheme from './theme';
import AppRoutes from './routes/AppRoutes';

import './styles/globals.css';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <HelmetProvider>
        <AppThemeProvider>
          <MuiThemeProvider theme={muiTheme}>
            <CssBaseline />
            <SearchProvider>
              <CartProvider>
                <WishlistProvider>
                  <AuthProvider>
                    <BrowserRouter>
                      {/* Global Notifications */}
                      <Toaster position="top-right" reverseOrder={false} />
                      
                      {/* Storefront Routing */}
                      <AppRoutes />
                    </BrowserRouter>
                  </AuthProvider>
                </WishlistProvider>
              </CartProvider>
            </SearchProvider>
          </MuiThemeProvider>
        </AppThemeProvider>
      </HelmetProvider>
    </ReduxProvider>
  );
}
