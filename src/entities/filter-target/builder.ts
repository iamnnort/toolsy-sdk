import { EntityDto } from '@src/types';
import { FilterTargetEntity } from './entity';
import { FilterTarget } from './type';

export class FilterTargetBuilder {
  static make(entity?: Partial<FilterTarget>, entityDto: EntityDto = {}) {
    return new FilterTargetEntity(entity, entityDto);
  }
}
