import { AppState, AppStateStatus } from 'react-native';
import { SyncManager } from './SyncManager';

let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let intervalHandle: ReturnType<typeof setInterval> | null = null;
let appStateSub: { remove: () => void } | null = null;

export function triggerSync(
  reason: 'after-review' | 'manual' | 'foreground' | 'interval',
): void {
  if (reason === 'after-review') {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      SyncManager.sync();
    }, 2000);
    return;
  }
  SyncManager.sync();
}

export function startSyncTriggers(): void {
  appStateSub = AppState.addEventListener('change', (next: AppStateStatus) => {
    if (next === 'active') triggerSync('foreground');
  });
  intervalHandle = setInterval(() => triggerSync('interval'), 5 * 60 * 1000);
  triggerSync('foreground');
}

export function stopSyncTriggers(): void {
  if (appStateSub) {
    appStateSub.remove();
    appStateSub = null;
  }
  if (intervalHandle) {
    clearInterval(intervalHandle);
    intervalHandle = null;
  }
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
}
