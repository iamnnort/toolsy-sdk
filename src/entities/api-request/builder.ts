import { EntityDto } from '@src/types';
import { ApiRequestEntity } from './entity';
import { ApiRequest } from './type';

export class ApiRequestBuilder {
  static make(entity?: Partial<ApiRequest>, entityDto: EntityDto = {}) {
    return new ApiRequestEntity(entity, entityDto);
  }
}
