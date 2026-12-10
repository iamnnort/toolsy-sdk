import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { Intervals } from '../../types/common';

export const broadcastSchema = entitySchema.extend({
  name: z.string().catch(''),
  hasContentProtection: z.boolean().catch(false),
  hasLinkPreview: z.boolean().catch(true),
  editInterval: z.enum(Intervals).catch('' as Intervals),
  editIntervalCount: z.number().nullable().catch(null),
  priority: z.number().catch(0),
});
