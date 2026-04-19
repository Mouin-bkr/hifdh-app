import { v4 as uuid } from 'uuid';
import NetInfo from '@react-native-community/netinfo';
import { PlanApi, type GeneratePlanRequest } from '../api/plan.api';
import { ChunkRepo } from '../db/repositories/ChunkRepo';
import { EventRepo } from '../db/repositories/EventRepo';
import { StateRepo } from '../db/repositories/StateRepo';
import { PlanRepo } from '../db/repositories/PlanRepo';
import {
  replayEvents,
  PROFICIENCY_GRADE_MAP,
  type Proficiency,
  type Grade,
} from '@Mouin-bkr/hifdh-core';

export class OfflineError extends Error {
  constructor() {
    super('Plan creation requires internet');
    this.name = 'OfflineError';
  }
}

export const PlanService = {
  async generate(userId: string, input: GeneratePlanRequest) {
    const net = await NetInfo.fetch();
    if (!net.isConnected) throw new OfflineError();

    const res = await PlanApi.generate(input);

    PlanRepo.deactivateAllForUser(userId);

    PlanRepo.insertPlan({
      id: res.plan.id,
      userId,
      divisionType: res.plan.divisionType,
      dailySessions: res.plan.dailySessions,
      planDays: res.plan.planDays,
      createdAt: res.plan.createdAt,
      isActive: true,
    });

    for (const chunk of res.chunks) {
      ChunkRepo.insert({
        id: chunk.id,
        userId,
        divisionType: chunk.divisionType,
        divisionNumber: chunk.divisionNumber,
        initialProficiency: chunk.initialProficiency,
        createdAt: new Date().toISOString(),
      });

      if (chunk.initialProficiency !== 'New') {
        const grade = PROFICIENCY_GRADE_MAP[chunk.initialProficiency as Proficiency] as Grade;
        EventRepo.insert({
          id: uuid(),
          userId,
          chunkId: chunk.id,
          grade,
          reviewedAt: new Date(),
          createdAt: new Date(),
          source: 'app',
        });
        const events = EventRepo.getForChunk(chunk.id);
        const state = replayEvents(
          chunk.initialProficiency as Proficiency,
          chunk.id,
          events,
        );
        StateRepo.upsert(state);
      }
    }

    for (const a of res.assignments) {
      PlanRepo.insertAssignment({
        id: a.id,
        planId: res.plan.id,
        chunkId: a.chunkId,
        scheduledDay: a.scheduledDay,
      });
    }

    return res;
  },

  getCurrent(userId: string) {
    const plan = PlanRepo.getActiveForUser(userId);
    if (!plan) return null;
    const assignments = PlanRepo.getAssignments(plan.id);
    return { plan, assignments };
  },
};
