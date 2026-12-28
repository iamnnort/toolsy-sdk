import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { ApiEventEnvironments, ApiEventTypes } from './type';

export const apiEventSchema = entitySchema.extend({
  environment: z.enum(ApiEventEnvironments).catch('' as ApiEventEnvironments),
  type: z.enum(ApiEventTypes).catch('' as ApiEventTypes),
  data: z.string().nullable().catch(null),
});
