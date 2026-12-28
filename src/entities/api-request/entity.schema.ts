import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { ApiRequestMethods } from './type';

export const apiRequestSchema = entitySchema.extend({
  method: z.enum(ApiRequestMethods).catch('' as ApiRequestMethods),
  url: z.string().catch(''),
  status: z.number().catch(0),
  duration: z.number().catch(0),
  ip: z.string().nullable().catch(null),
  urlParams: z.string().nullable().catch(null),
  queryParams: z.string().nullable().catch(null),
  bodyParams: z.string().nullable().catch(null),
  data: z.string().nullable().catch(null),
});
