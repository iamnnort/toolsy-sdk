import { EntityDto } from '@src/types';
import { ContentButtonMetricEntity } from './entity';
import { ContentButtonMetric } from './type';

export class ContentButtonMetricBuilder {
  static make(entity?: Partial<ContentButtonMetric>, entityDto: EntityDto = {}) {
    return new ContentButtonMetricEntity(entity, entityDto);
  }
}
