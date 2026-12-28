import { EntityEntity } from '../__entity/entity';
import { ApiKey } from './type';
import { EntityDto } from '../type';
import { apiKeySchema } from './entity.schema';
import { EnumBuilder } from '../__enum';
import { StringBuilder } from '../__string';

export class ApiKeyEntity extends EntityEntity<ApiKey> {
  constructor(entity?: Partial<ApiKey>, entityDto: EntityDto = {}) {
    super(apiKeySchema, entity, entityDto);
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
