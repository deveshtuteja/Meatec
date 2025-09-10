import React, { useEffect } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { MockAPIService } from './services/mockApi';

function AppContent() {
  const { state, dispatch } = useAppContext();

  // Check if user is already authenticated on app load
  useEffect(() => {
    if (MockAPIService.isAuthenticated()) {
      dispatch({ 
        type: 'AUTH_LOGIN', 
        payload: { 
          id: '1', 
          username: 'test', 
          token: localStorage.getItem('mockAuthToken') || '' 
        } 
      });
    }
  }, [dispatch]);

  // Handle dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', state.darkMode.toString());
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  return (
    <div className={state.darkMode ? 'dark' : ''}>
      {state.auth.isAuthenticated ? <Dashboard /> : <LoginPage />}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;