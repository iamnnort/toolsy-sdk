import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { ApiKeyModes, ApiKeyTypes } from './type';

export const apiKeySchema = entitySchema.extend({
  type: z.enum(ApiKeyTypes).catch('' as ApiKeyTypes),
  mode: z.enum(ApiKeyModes).catch('' as ApiKeyModes),
  value: z.string().catch(''),
});
