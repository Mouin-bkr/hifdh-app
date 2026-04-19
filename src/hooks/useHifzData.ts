import { useCallback, useEffect, useState } from 'react';
import type { Grade } from '@Mouin-bkr/hifdh-core';
import { ChunkRepo } from '../services/db/repositories/ChunkRepo';
import { StateRepo } from '../services/db/repositories/StateRepo';
import { PlanRepo } from '../services/db/repositories/PlanRepo';
import { ReviewService } from '../services/reviews/ReviewService';
import { useAuth } from '../context/AuthContext';
import type { HifzChunk } from '../lib/types';

const buildChunkView = (userId: string): HifzChunk[] => {
  const chunks = ChunkRepo.getAllForUser(userId);
  const states = new Map(StateRepo.getAll().map((s) => [s.chunkId, s]));
  return chunks.map((c) => {
    const s = states.get(c.id);
    return {
      id: c.id,
      divisionType: c.divisionType,
      divisionNumber: c.divisionNumber,
      proficiency: s?.proficiency ?? c.initialProficiency,
      intervalDays: s?.intervalDays ?? 0,
      easeFactor: s?.easeFactor ?? 2.5,
      lastReviewedAt: s?.lastReviewedAt ?? null,
      nextReviewDate: s?.nextReviewDate ?? new Date(),
    };
  });
};

export const useHifzData = () => {
  const { userId } = useAuth();
  const [allChunks, setAllChunks] = useState<HifzChunk[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(() => {
    if (!userId) {
      setAllChunks([]);
      setLoading(false);
      return;
    }
    setAllChunks(buildChunkView(userId));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const submitReview = async (chunk: HifzChunk, grade: Grade) => {
    if (!userId) return;
    await ReviewService.record(userId, chunk.id, grade);
    refreshData();
  };

  const getChunksForDay = useCallback(
    (day: number): HifzChunk[] => {
      if (!userId) return [];
      const plan = PlanRepo.getActiveForUser(userId);
      if (!plan) return [];
      const assignments = PlanRepo.getAssignments(plan.id).filter(
        (a) => a.scheduledDay === day,
      );
      const ids = new Set(assignments.map((a) => a.chunkId));
      return buildChunkView(userId).filter((c) => ids.has(c.id));
    },
    [userId],
  );

  const getActivePlanDays = useCallback((): number => {
    if (!userId) return 0;
    const plan = PlanRepo.getActiveForUser(userId);
    return plan?.planDays ?? 0;
  }, [userId]);

  return {
    allChunks,
    loading,
    submitReview,
    refreshData,
    getChunksForDay,
    getActivePlanDays,
  };
};
