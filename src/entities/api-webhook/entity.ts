import { EntityEntity } from '../__entity/entity';
import { ApiWebhook } from './type';
import { EntityDto } from '../type';
import { apiWebhookSchema } from './entity.schema';
import { DateBuilder } from '../__date';
import { EnumBuilder } from '../__enum';
import { StringBuilder } from '../__string';

export class ApiWebhookEntity extends EntityEntity<ApiWebhook> {
  constructor(entity?: Partial<ApiWebhook>, entityDto: EntityDto = {}) {
    super(apiWebhookSchema, entity, entityDto);
  }

  getUrl() {
    return StringBuilder.make(this.entity.url);
  }

  getLifecycle() {
    return EnumBuilder.make(this.entity.lifecycle);
  }

  getAbandonedAt() {
    return DateBuilder.make(this.entity.abandonedAt, this.dto);
  }

  getEventTypes() {
    return this.entity.eventTypes.map((eventType) => EnumBuilder.make(eventType));
  }
}
