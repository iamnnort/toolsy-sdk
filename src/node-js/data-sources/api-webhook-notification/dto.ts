import { ApiEventTypes } from '@src/entities/api-event/type';
import { ApiWebhookNotification } from '@src/entities/api-webhook-notification/type';
import { SearchDto } from '@src/types/dto';

export type ApiWebhookNotificationSearchDto = SearchDto<ApiWebhookNotification> & {
  apiWebhookId?: string;
  apiEventId?: string;
};

export type ApiWebhookNotificationCreateDto = {
  apiWebhookId: string;
  eventType: ApiEventTypes;
};
