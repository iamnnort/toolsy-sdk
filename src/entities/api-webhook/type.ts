import { Entity } from '../__entity/type';
import { ApiEventTypes } from '../api-event/type';

export type ApiWebhook = Entity & {
  url: string;
  lifecycle: ApiWebhookLifecycles;
  abandonedAt: string | null;
  eventTypes: ApiEventTypes[];
};

export enum ApiWebhookLifecycles {
  ENABLED = 'enabled',
  DISABLED = 'disabled',
}
