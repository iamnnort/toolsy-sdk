import { EntityDto } from '@src/types';
import { BroadcastHistoryMetricEntity } from './entity';
import { BroadcastHistoryMetric } from './type';

export class BroadcastHistoryMetricBuilder {
  static make(entity?: Partial<BroadcastHistoryMetric>, entityDto: EntityDto = {}) {
    return new BroadcastHistoryMetricEntity(entity, entityDto);
  }
}
