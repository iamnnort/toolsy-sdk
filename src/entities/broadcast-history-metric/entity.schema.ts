import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';

export const broadcastHistoryMetricSchema = entitySchema.extend({
  total: z.number().catch(0),
  sent: z.number().catch(0),
  completed: z.number().catch(0),
  failed: z.number().catch(0),
  failedUserBlocked: z.number().catch(0),
  failedUserRemoved: z.number().catch(0),
  failedUserNotFound: z.number().catch(0),
  skipped: z.number().catch(0),
  skippedUserBlocked: z.number().catch(0),
  skippedUserRemoved: z.number().catch(0),
  skippedUserNotFound: z.number().catch(0),
  skippedUserBanned: z.number().catch(0),
});
