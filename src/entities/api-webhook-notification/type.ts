import { Entity } from '../__entity/type';
import { ApiEventTypes } from '../api-event/type';

export type ApiWebhookNotification = Entity & {
  environment: ApiWebhookNotificationEnvironments;
  status: ApiWebhookNotificationStatuses;
  sendError: ApiWebhookNotificationSendErrors | null;
  eventId: string;
  eventType: ApiEventTypes;
  webhookId: string;
  source: ApiWebhookNotificationSources;
  retryCount: number;
  retryLimit: number | null;
  scheduledAt: string | null;
  method: string;
  url: string;
  bodyParams: string | null;
  responseStatus: number | null;
  responseData: string | null;
  responseDuration: number | null;
};

export enum ApiWebhookNotificationEnvironments {
  LIVE = 'live',
  SANDBOX = 'sandbox',
}

export enum ApiWebhookNotificationStatuses {
  PENDING = 'pending',
  ENQUEUED = 'enqueued',
  PROCESSING = 'processing',
  FAILED = 'failed',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
  ABANDONED = 'abandoned',
}

export enum ApiWebhookNotificationSources {
  AUTOMATIC = 'automatic',
  MANUAL = 'manual',
}

export enum ApiWebhookNotificationSendErrors {
  UNKNOWN = 'unknown',
  PROVIDER_UNAVAILABLE = 'provider_unavailable',
}
