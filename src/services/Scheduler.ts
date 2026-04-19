// src/services/Scheduler.ts
import { Proficiency, Grade, HifzChunk } from '../lib/types';

export { Proficiency, Grade, HifzChunk };

export class Scheduler {
  static readonly MAX_INTERVAL = 30; // Hard cap
  
  static calculateNextReview(chunk: HifzChunk, grade: Grade): Partial<HifzChunk> {
    let newInterval = 0;
    let newEaseFactor = chunk.easeFactor;

    if (grade === 1) {
      // FORGOT: Always 1 day
      newInterval = 1; 
      newEaseFactor = Math.max(1.3, chunk.easeFactor - 0.2); 
    } else {
      // SUCCESS (Grades 3, 4, 5)
      
      // 1. Update Ease Factor
      const gradeImpact = (5 - grade);
      newEaseFactor = chunk.easeFactor + (0.1 - gradeImpact * (0.08 + gradeImpact * 0.02));
      if (newEaseFactor < 1.3) newEaseFactor = 1.3;

      // 2. Calculate Raw Interval
      if (chunk.intervalDays === 0) {
        // Initial launch
        if (grade === 5) newInterval = 7; // Strong start
        else if (grade === 4) newInterval = 3; // Good start
        else newInterval = 1; // Weak start
      } else if (chunk.intervalDays === 1) {
        // Second step
        if (grade === 5) newInterval = 6;
        else if (grade === 4) newInterval = 3;
        else newInterval = 2;
      } else {
        // Growth
        newInterval = Math.ceil(chunk.intervalDays * newEaseFactor);
      }


      // Rule: "3 days min ONLY if Strong"
      // If user graded "Perfect" (5), ensure at least 3 days.
      // If user graded "Pass" (3) or "Good" (4), allow 1 or 2 days if the math says so.
      if (grade === 5 && newInterval < 3) {
        newInterval = 3;
      }

      // Rule: Global Cap
      if (newInterval > Scheduler.MAX_INTERVAL) {
        newInterval = Scheduler.MAX_INTERVAL;
      }
    }

    // Update Proficiency Label
    let newProficiency: Proficiency = chunk.proficiency;
    if (grade === 5) newProficiency = 'Strong';
    if (grade === 4) newProficiency = 'Medium';
    if (grade <= 3) newProficiency = 'Weak';

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + newInterval);

    return {
      intervalDays: newInterval,
      easeFactor: Number(newEaseFactor.toFixed(2)),
      nextReviewDate: nextDate,
      proficiency: newProficiency,
      lastReviewedAt: new Date(),
    };
  }
}
