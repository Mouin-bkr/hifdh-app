import { HifzRepository } from './HifzRepository';

export const seedDemoData = () => {
  try {
    // Check if DB already has data
    const existing = HifzRepository.getAllChunks();
    if (existing.length > 0) {
      console.log("📱 Database already has data. Skipping seed.");
      return;
    }

    // Insert demo data using Islamic divisions
    console.log("🌱 Seeding demo data...");

    HifzRepository.addChunk('juz', 1, 'Strong');
    HifzRepository.addChunk('juz', 2, 'Medium');
    HifzRepository.addChunk('hizb', 3, 'New');
    HifzRepository.addChunk('hizb', 4, 'Weak');

    console.log("✅ Seed complete!");
  } catch (e) {
    console.error("Seed failed:", e);
  }
};
