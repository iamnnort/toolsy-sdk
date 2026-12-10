import { EntityEntity } from '../__entity/entity';
import { BroadcastHistory } from './type';
import { EntityDto } from '../type';
import { broadcastHistorySchema } from './entity.schema';
import { NumberBuilder } from '../__number';
import { EnumBuilder } from '../__enum';
import { DateBuilder } from '../__date';
import { ContentBuilder } from '../content';
import { BroadcastBuilder } from '../broadcast/builder';
import { BroadcastHistoryMetricBuilder } from '../broadcast-history-metric/builder';

export class BroadcastHistoryEntity extends EntityEntity<BroadcastHistory> {
  constructor(entity?: Partial<BroadcastHistory>, entityDto: EntityDto = {}) {
    super(broadcastHistorySchema, entity, entityDto);
  }

  getStatus() {
    return EnumBuilder.make(this.entity.status);
  }

  getScheduledAt() {
    return DateBuilder.make(this.entity.scheduledAt, this.dto);
  }

  getEditInterval() {
    return EnumBuilder.make(this.entity.editInterval);
  }

  getEditIntervalCount() {
    return NumberBuilder.make(this.entity.editIntervalCount);
  }

  hasContentProtection() {
    return this.entity.hasContentProtection;
  }

  hasLinkPreview() {
    return this.entity.hasLinkPreview;
  }

  getBroadcastId() {
    return this.entity.broadcast?.id;
  }

  getContentId() {
    return this.entity.content?.id;
  }

  getContent() {
    return ContentBuilder.make(this.entity.content, this.dto);
  }

  getBroadcast() {
    return BroadcastBuilder.make(this.entity.broadcast, this.dto);
  }

  getBroadcastHistoryMetric() {
    return BroadcastHistoryMetricBuilder.make(this.entity.broadcastHistoryMetric, this.dto);
  }
}
