import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { AppPreferencesProvider } from './src/context/AppPreferencesContext';
import { AuthProvider } from './src/context/AuthContext';
import { SyncProvider } from './src/context/SyncContext';
import { initDatabase } from './src/services/db/Database';
import { detectAndStashLegacy } from './src/services/db/migrations';

export default function App() {
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    try {
      initDatabase();
      detectAndStashLegacy();
    } catch (e) {
      console.error('DB init failed', e);
    } finally {
      setDbReady(true);
    }
  }, []);

  if (!dbReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#10b981" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <SyncProvider>
        <AppPreferencesProvider>
          <AppNavigator />
        </AppPreferencesProvider>
      </SyncProvider>
    </AuthProvider>
  );
}
