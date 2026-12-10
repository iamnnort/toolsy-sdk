import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { BroadcastHistoryNotificationSendErrors, BroadcastHistoryNotificationStatuses } from './type';

export const broadcastHistoryNotificationSchema = entitySchema.extend({
  status: z.enum(BroadcastHistoryNotificationStatuses).catch('' as BroadcastHistoryNotificationStatuses),
  sendError: z.enum(BroadcastHistoryNotificationSendErrors).nullable().catch(null),
  editScheduledAt: z.string().catch(''),
  editedAt: z.string().catch(''),
  editError: z.string().nullable().catch(null),
});
