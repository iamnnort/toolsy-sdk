import { EntityDto } from '@src/types';
import { ApiWebhookKeyEntity } from './entity';
import { ApiWebhookKey } from './type';

export class ApiWebhookKeyBuilder {
  static make(entity?: Partial<ApiWebhookKey>, entityDto: EntityDto = {}) {
    return new ApiWebhookKeyEntity(entity, entityDto);
  }
}
