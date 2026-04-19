import { db } from './Database';

export const clearAllData = () => {
  try {
    console.log('🗑️ Clearing all data...');
    db.runSync('DELETE FROM hifz_chunks');
    db.runSync('DELETE FROM review_history');
    console.log('✅ All data cleared');
  } catch (e) {
    console.error('❌ Failed to clear data:', e);
  }
};

export const resetToDemo = () => {
  clearAllData();
  console.log('🔄 Database reset. Restart app to see demo data again.');
};
