import { EntityDto } from '@src/types';
import { ApiWebhookEntity } from './entity';
import { ApiWebhook } from './type';

export class ApiWebhookBuilder {
  static make(entity?: Partial<ApiWebhook>, entityDto: EntityDto = {}) {
    return new ApiWebhookEntity(entity, entityDto);
  }
}
