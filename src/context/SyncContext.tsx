import React, { createContext, useContext, useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { SyncManager } from '../services/sync/SyncManager';
import { startSyncTriggers, stopSyncTriggers } from '../services/sync/triggers';
import { SyncMetaRepo } from '../services/db/repositories/SyncMetaRepo';
import { useAuth } from './AuthContext';

interface SyncContextValue {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncAt: string | null;
  syncNow: () => Promise<void>;
}

const SyncContext = createContext<SyncContextValue | null>(null);

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const { userId } = useAuth();
  const [isOnline, setIsOnline] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncAt, setLastSyncAt] = useState<string | null>(
    SyncMetaRepo.get('last_sync_at'),
  );

  useEffect(() => {
    const unsub = NetInfo.addEventListener((s) => setIsOnline(!!s.isConnected));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!userId) return;
    startSyncTriggers();
    return () => stopSyncTriggers();
  }, [userId]);

  const syncNow = async () => {
    setIsSyncing(true);
    await SyncManager.sync();
    setLastSyncAt(SyncMetaRepo.get('last_sync_at'));
    setIsSyncing(false);
  };

  return (
    <SyncContext.Provider value={{ isOnline, isSyncing, lastSyncAt, syncNow }}>
      {children}
    </SyncContext.Provider>
  );
}

export const useSync = (): SyncContextValue => {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error('useSync outside SyncProvider');
  return ctx;
};
