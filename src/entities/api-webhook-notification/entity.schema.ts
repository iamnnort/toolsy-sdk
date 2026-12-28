import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { ApiEventTypes } from '../api-event/type';
import {
  ApiWebhookNotificationEnvironments,
  ApiWebhookNotificationSendErrors,
  ApiWebhookNotificationSources,
  ApiWebhookNotificationStatuses,
} from './type';

export const apiWebhookNotificationSchema = entitySchema.extend({
  environment: z.enum(ApiWebhookNotificationEnvironments).catch('' as ApiWebhookNotificationEnvironments),
  status: z.enum(ApiWebhookNotificationStatuses).catch('' as ApiWebhookNotificationStatuses),
  sendError: z.enum(ApiWebhookNotificationSendErrors).nullable().catch(null),
  eventId: z.string().catch(''),
  eventType: z.enum(ApiEventTypes).catch('' as ApiEventTypes),
  webhookId: z.string().catch(''),
  source: z.enum(ApiWebhookNotificationSources).catch(ApiWebhookNotificationSources.AUTOMATIC),
  retryCount: z.number().catch(0),
  retryLimit: z.number().nullable().catch(null),
  scheduledAt: z.string().nullable().catch(null),
  method: z.string().catch(''),
  url: z.string().catch(''),
  bodyParams: z.string().nullable().catch(null),
  responseStatus: z.number().nullable().catch(null),
  responseData: z.string().nullable().catch(null),
  responseDuration: z.number().nullable().catch(null),
});
