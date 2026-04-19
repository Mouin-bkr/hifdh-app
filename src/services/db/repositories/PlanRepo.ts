import { db } from '../Database';
import type { DivisionType } from '@Mouin-bkr/hifdh-core';

export interface PlanRow {
  id: string;
  userId: string;
  divisionType: DivisionType;
  dailySessions: number;
  planDays: number;
  createdAt: string;
  isActive: boolean;
}

export interface PlanAssignmentRow {
  id: string;
  planId: string;
  chunkId: string;
  scheduledDay: number;
}

const rowToPlan = (r: any): PlanRow => ({
  id: r.id,
  userId: r.user_id,
  divisionType: r.division_type,
  dailySessions: r.daily_sessions,
  planDays: r.plan_days,
  createdAt: r.created_at,
  isActive: r.is_active === 1,
});

export const PlanRepo = {
  insertPlan(p: PlanRow): void {
    db.runSync(
      `INSERT OR REPLACE INTO plans (id, user_id, division_type, daily_sessions,
                                     plan_days, created_at, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        p.id,
        p.userId,
        p.divisionType,
        p.dailySessions,
        p.planDays,
        p.createdAt,
        p.isActive ? 1 : 0,
      ],
    );
  },

  insertAssignment(a: PlanAssignmentRow): void {
    db.runSync(
      `INSERT OR REPLACE INTO plan_assignments (id, plan_id, chunk_id, scheduled_day)
       VALUES (?, ?, ?, ?)`,
      [a.id, a.planId, a.chunkId, a.scheduledDay],
    );
  },

  deactivateAllForUser(userId: string): void {
    db.runSync(`UPDATE plans SET is_active = 0 WHERE user_id = ?`, [userId]);
  },

  getActiveForUser(userId: string): PlanRow | null {
    const r = db.getFirstSync<any>(
      `SELECT * FROM plans WHERE user_id = ? AND is_active = 1 ORDER BY created_at DESC LIMIT 1`,
      [userId],
    );
    return r ? rowToPlan(r) : null;
  },

  getAssignments(planId: string): PlanAssignmentRow[] {
    return db
      .getAllSync<any>(
        `SELECT * FROM plan_assignments WHERE plan_id = ? ORDER BY scheduled_day ASC`,
        [planId],
      )
      .map((r) => ({
        id: r.id,
        planId: r.plan_id,
        chunkId: r.chunk_id,
        scheduledDay: r.scheduled_day,
      }));
  },
};
