import { EntityDto } from '@src/types';
import { ApiWebhookNotificationEntity } from './entity';
import { ApiWebhookNotification } from './type';

export class ApiWebhookNotificationBuilder {
  static make(entity?: Partial<ApiWebhookNotification>, entityDto: EntityDto = {}) {
    return new ApiWebhookNotificationEntity(entity, entityDto);
  }
}
