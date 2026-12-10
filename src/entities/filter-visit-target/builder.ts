import { EntityDto } from '@src/types';
import { FilterVisitTargetEntity } from './entity';
import { FilterVisitTarget } from './type';

export class FilterVisitTargetBuilder {
  static make(entity?: Partial<FilterVisitTarget>, entityDto: EntityDto = {}) {
    return new FilterVisitTargetEntity(entity, entityDto);
  }
}
