import { EntityDto } from '@src/types';
import { ApiKeyEntity } from './entity';
import { ApiKey } from './type';

export class ApiKeyBuilder {
  static make(entity?: Partial<ApiKey>, entityDto: EntityDto = {}) {
    return new ApiKeyEntity(entity, entityDto);
  }
}
