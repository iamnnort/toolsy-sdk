import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { ApiEventTypes } from '../api-event/type';
import { ApiWebhookLifecycles } from './type';

export const apiWebhookSchema = entitySchema.extend({
  url: z.string().catch(''),
  lifecycle: z.enum(ApiWebhookLifecycles).catch('' as ApiWebhookLifecycles),
  abandonedAt: z.string().nullable().catch(null),
  eventTypes: z.array(z.enum(ApiEventTypes)).catch([]),
});
