import { useState, useEffect, useCallback } from 'react';
import { HifzRepository } from '../services/HifzRepository';
import { Scheduler, HifzChunk, Grade } from '../services/Scheduler';
import { initDatabase } from '../services/Database';
import { seedDemoData } from '../services/seedData';
import { generatePlan, GeneratePlanInput } from '../services/PlanGenerator';

export const useHifzData = () => {
  const [allChunks, setAllChunks] = useState<HifzChunk[]>([]);
  const [dueItems, setDueItems] = useState<HifzChunk[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(async () => {
    try {
      console.log('🔄 Refreshing data...');
      const chunks = HifzRepository.getAllChunks();
      console.log('📊 Loaded chunks:', chunks.length, chunks);
      setAllChunks(chunks);

      const due = await HifzRepository.getDueChunks();
      console.log('📝 Due items:', due.length);
      setDueItems(due);
    } catch (e) {
      console.error("❌ Failed to load hifz data", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      console.log('🚀 Initializing useHifzData...');
      try {
        initDatabase();
        seedDemoData();
        await refreshData();
      } catch (error) {
        console.error('❌ Init failed:', error);
      }
    };
    init();
  }, [refreshData]);

  const submitReview = async (chunk: HifzChunk, grade: Grade) => {
    const result = Scheduler.calculateNextReview(chunk, grade);
    await HifzRepository.insertReview(Number(chunk.id), grade);

    if (result.nextReviewDate) {
      HifzRepository.updateChunk(chunk.id, result);
    }

    await refreshData();
  };

  const generateFromOnboarding = async (inputs: GeneratePlanInput) => {
    const generated = await generatePlan(inputs);
    await refreshData();
    return generated;
  };

  return {
    allChunks,
    dueItems,
    loading,
    submitReview,
    generateFromOnboarding,
  };
};
