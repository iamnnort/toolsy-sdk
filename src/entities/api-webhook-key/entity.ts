import { EntityEntity } from '../__entity/entity';
import { ApiWebhookKey } from './type';
import { EntityDto } from '../type';
import { apiWebhookKeySchema } from './entity.schema';
import { EnumBuilder } from '../__enum';
import { StringBuilder } from '../__string';

export class ApiWebhookKeyEntity extends EntityEntity<ApiWebhookKey> {
  constructor(entity?: Partial<ApiWebhookKey>, entityDto: EntityDto = {}) {
    super(apiWebhookKeySchema, entity, entityDto);
  }

  getType() {
    return EnumBuilder.make(this.entity.type);
  }

  getMode() {
    return EnumBuilder.make(this.entity.mode);
  }

  getValue() {
    return StringBuilder.make(this.entity.value);
  }
}
