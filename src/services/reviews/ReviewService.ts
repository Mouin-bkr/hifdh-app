import { v4 as uuid } from 'uuid';
import {
  replayEvents,
  type Grade,
  type Proficiency,
} from '@Mouin-bkr/hifdh-core';
import { EventRepo } from '../db/repositories/EventRepo';
import { StateRepo } from '../db/repositories/StateRepo';
import { ChunkRepo } from '../db/repositories/ChunkRepo';
import { triggerSync } from '../sync/triggers';

export const ReviewService = {
  record(userId: string, chunkId: string, grade: Grade): void {
    const chunk = ChunkRepo.getById(chunkId);
    if (!chunk) throw new Error(`Chunk not found: ${chunkId}`);

    EventRepo.insert({
      id: uuid(),
      userId,
      chunkId,
      grade,
      reviewedAt: new Date(),
      createdAt: new Date(),
      source: 'app',
    });

    const events = EventRepo.getForChunk(chunkId);
    const newState = replayEvents(
      chunk.initialProficiency as Proficiency,
      chunkId,
      events,
    );
    StateRepo.upsert(newState);

    triggerSync('after-review');
  },
};
