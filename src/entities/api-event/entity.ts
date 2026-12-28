import { EntityEntity } from '../__entity/entity';
import { ApiEvent } from './type';
import { EntityDto } from '../type';
import { apiEventSchema } from './entity.schema';
import { EnumBuilder } from '../__enum';
import { StringBuilder } from '../__string';

export class ApiEventEntity extends EntityEntity<ApiEvent> {
  constructor(entity?: Partial<ApiEvent>, entityDto: EntityDto = {}) {
    super(apiEventSchema, entity, entityDto);
  }

  getEnvironment() {
    return EnumBuilder.make(this.entity.environment);
  }

  getType() {
    return EnumBuilder.make(this.entity.type);
  }

  getData() {
    return StringBuilder.make(this.entity.data ?? '');
  }
}
