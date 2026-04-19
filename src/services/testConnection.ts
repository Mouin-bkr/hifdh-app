// Quick test to verify database works
import { initDatabase } from './Database';
import { HifzRepository } from './HifzRepository';
import { seedDemoData } from './seedData';

export const testDatabaseConnection = () => {
  try {
    console.log('🧪 Testing database connection...');
    
    // 1. Initialize
    initDatabase();
    console.log('✅ Database initialized');
    
    // 2. Seed data
    seedDemoData();
    console.log('✅ Seed data added');
    
    // 3. Fetch all
    const chunks = HifzRepository.getAllChunks();
    console.log(`✅ Retrieved ${chunks.length} chunks from database`);
    
    console.log('🎉 Database connection test PASSED');
    return true;
  } catch (error) {
    console.error('❌ Database connection test FAILED:', error);
    return false;
  }
};
