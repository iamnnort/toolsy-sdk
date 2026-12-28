import { EntityEntity } from '../__entity/entity';
import { ApiRequest } from './type';
import { EntityDto } from '../type';
import { apiRequestSchema } from './entity.schema';
import { EnumBuilder } from '../__enum';
import { NumberBuilder } from '../__number';
import { StringBuilder } from '../__string';

export class ApiRequestEntity extends EntityEntity<ApiRequest> {
  constructor(entity?: Partial<ApiRequest>, entityDto: EntityDto = {}) {
    super(apiRequestSchema, entity, entityDto);
  }

  getMethod() {
    return EnumBuilder.make(this.entity.method);
  }

  getUrl() {
    return StringBuilder.make(this.entity.url);
  }

  getStatus() {
    return NumberBuilder.make(this.entity.status);
  }

  getDuration() {
    return NumberBuilder.make(this.entity.duration);
  }

  getIp() {
    return StringBuilder.make(this.entity.ip ?? '');
  }

  getUrlParams() {
    return StringBuilder.make(this.entity.urlParams ?? '');
  }

  getQueryParams() {
    return StringBuilder.make(this.entity.queryParams ?? '');
  }

  getBodyParams() {
    return StringBuilder.make(this.entity.bodyParams ?? '');
  }

  getData() {
    return StringBuilder.make(this.entity.data ?? '');
  }
}
