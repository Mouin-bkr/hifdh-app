// src/lib/types.ts
export type Proficiency = 'Strong' | 'Medium' | 'Weak' | 'New';

// 5 = Perfect, 4 = Good, 3 = Pass, 1 = Fail/Again
export type Grade = 5 | 4 | 3 | 1;

export interface HifzChunk {
  id: string;
  divisionType: 'juz' | 'hizb' | 'nisf' | 'rub';
  divisionNumber: number;
  proficiency: Proficiency;
  intervalDays: number;
  lastReviewedAt: Date | null;
  nextReviewDate: Date;
  easeFactor: number;
  originalScheduledDay?: number;
}
