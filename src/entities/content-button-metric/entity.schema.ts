import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';

export const contentButtonMetricSchema = entitySchema.extend({
  interaction: z.number().catch(0),
});
