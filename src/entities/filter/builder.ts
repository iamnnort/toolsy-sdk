import { EntityDto } from '@src/types';
import { FilterEntity } from './entity';
import { Filter } from './type';

export class FilterBuilder {
  static make(entity?: Partial<Filter>, entityDto: EntityDto = {}) {
    return new FilterEntity(entity, entityDto);
  }
}
