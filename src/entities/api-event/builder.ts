import { EntityDto } from '@src/types';
import { ApiEventEntity } from './entity';
import { ApiEvent } from './type';

export class ApiEventBuilder {
  static make(entity?: Partial<ApiEvent>, entityDto: EntityDto = {}) {
    return new ApiEventEntity(entity, entityDto);
  }
}
