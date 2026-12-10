import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { Intervals } from '../../types/common';
import { BroadcastHistoryStatuses } from './type';

export const broadcastHistorySchema = entitySchema.extend({
  status: z.enum(BroadcastHistoryStatuses).catch('' as BroadcastHistoryStatuses),
  scheduledAt: z.string().catch(''),
  hasContentProtection: z.boolean().catch(false),
  hasLinkPreview: z.boolean().catch(true),
  editInterval: z.enum(Intervals).catch('' as Intervals),
  editIntervalCount: z.number().nullable().catch(null),
});
