import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AppPreferencesProvider } from './src/context/AppPreferencesContext';

export default function App() {
  return (
    <AppPreferencesProvider>
      <AppNavigator />
    </AppPreferencesProvider>
  );
}
