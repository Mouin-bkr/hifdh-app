import { HifzRepository } from './HifzRepository';
import { Scheduler } from './Scheduler';
import { Grade, HifzChunk, Proficiency } from '../lib/types';
import { DivisionType } from '../lib/quranDivisions';

export type DivisionInput = {
  divisionType: DivisionType;
  divisionNumber: number;
  proficiency: Proficiency;
};

export type GeneratePlanInput = {
  divisions: DivisionInput[];
  daily_sessions: number;
  plan_days: number;
};

const proficiencyToGrade = (proficiency: Proficiency): Grade => {
  if (proficiency === 'Strong') return 5;
  if (proficiency === 'Medium') return 4;
  return 3;
};

export async function generatePlan(inputs: GeneratePlanInput): Promise<HifzChunk[]> {
  const sessionsPerDay = Math.max(1, Math.floor(inputs.daily_sessions));
  const planDays = Math.max(1, Math.floor(inputs.plan_days));
  const now = new Date();
  const createdChunks: HifzChunk[] = [];

  for (let index = 0; index < inputs.divisions.length; index++) {
    const { divisionType, divisionNumber, proficiency } = inputs.divisions[index];

    const seedChunk: HifzChunk = {
      id: '0',
      divisionType,
      divisionNumber,
      proficiency,
      intervalDays: 0,
      lastReviewedAt: null,
      nextReviewDate: new Date(),
      easeFactor: 2.5,
    };

    const initialGrade = proficiencyToGrade(proficiency);
    const initialSchedule = Scheduler.calculateNextReview(seedChunk, initialGrade);

    // Spread chunks evenly across all plan days (not packed by sessionsPerDay)
    const totalChunks = inputs.divisions.length;
    const dayOffset = Math.min(
      Math.floor(index * planDays / totalChunks),
      planDays - 1,
    );
    const scheduledDate = new Date(now);
    scheduledDate.setHours(0, 0, 0, 0);
    scheduledDate.setDate(scheduledDate.getDate() + dayOffset);

    const originalScheduledDay = dayOffset + 1; // 1-indexed

    const insertedId = HifzRepository.addChunk(
      divisionType,
      divisionNumber,
      proficiency,
      originalScheduledDay,
    );

    if (!insertedId) {
      continue;
    }

    const intervalDays = initialSchedule.intervalDays ?? 1;
    const easeFactor = initialSchedule.easeFactor ?? 2.5;

    HifzRepository.updateChunk(String(insertedId), {
      intervalDays,
      easeFactor,
      nextReviewDate: scheduledDate,
      lastReviewedAt: null,
    });

    createdChunks.push({
      id: String(insertedId),
      divisionType,
      divisionNumber,
      proficiency,
      intervalDays,
      easeFactor,
      nextReviewDate: scheduledDate,
      lastReviewedAt: null,
      originalScheduledDay,
    });
  }

  return createdChunks;
}
