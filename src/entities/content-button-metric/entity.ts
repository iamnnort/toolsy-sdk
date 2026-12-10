import { EntityEntity } from '../__entity/entity';
import { ContentButtonMetric } from './type';
import { EntityDto } from '../type';
import { contentButtonMetricSchema } from './entity.schema';
import { NumberBuilder } from '../__number';

export class ContentButtonMetricEntity extends EntityEntity<ContentButtonMetric> {
  constructor(entity?: Partial<ContentButtonMetric>, entityDto: EntityDto = {}) {
    super(contentButtonMetricSchema, entity, entityDto);
  }

  getInteraction() {
    return NumberBuilder.make(this.entity.interaction);
  }

  getContentButtonId() {
    return this.entity.contentButton?.id;
  }
}
