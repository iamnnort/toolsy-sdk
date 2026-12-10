import { EntityEntity } from '../__entity/entity';
import { FilterVisitTarget } from './type';
import { EntityDto } from '../type';
import { filterVisitTargetSchema } from './entity.schema';
import { VisitBuilder } from '../visit/builder';

export class FilterVisitTargetEntity extends EntityEntity<FilterVisitTarget> {
  constructor(entity?: Partial<FilterVisitTarget>, entityDto: EntityDto = {}) {
    super(filterVisitTargetSchema, entity, entityDto);
  }

  getFilterId() {
    return this.entity.filter?.id || '';
  }

  getVisit() {
    return VisitBuilder.make(this.entity.visit, this.dto);
  }

  getVisitId() {
    return this.entity.visit?.id || '';
  }
}
