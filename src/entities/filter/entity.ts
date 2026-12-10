import { EntityEntity } from '../__entity/entity';
import { EnumBuilder } from '../__enum';
import { Filter, FilterConditions } from './type';
import { EntityDto } from '../type';
import { filterSchema } from './entity.schema';

export class FilterEntity extends EntityEntity<Filter> {
  constructor(entity?: Partial<Filter>, entityDto: EntityDto = {}) {
    super(filterSchema, entity, entityDto);
  }

  getType() {
    return EnumBuilder.make(this.entity.type);
  }

  getCondition() {
    return EnumBuilder.make(this.entity.condition);
  }

  isEqual() {
    return this.entity.condition === FilterConditions.EQUAL;
  }

  getBroadcastId() {
    return this.entity.broadcast?.id || '';
  }

  getBroadcastHistoryId() {
    return this.entity.broadcastHistory?.id || '';
  }
}
