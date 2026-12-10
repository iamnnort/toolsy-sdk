import { EntityEntity } from '../__entity/entity';
import { BroadcastHistoryMetric } from './type';
import { EntityDto } from '../type';
import { broadcastHistoryMetricSchema } from './entity.schema';
import { NumberBuilder } from '../__number';

export class BroadcastHistoryMetricEntity extends EntityEntity<BroadcastHistoryMetric> {
  constructor(entity?: Partial<BroadcastHistoryMetric>, entityDto: EntityDto = {}) {
    super(broadcastHistoryMetricSchema, entity, entityDto);
  }

  getTotal() {
    return NumberBuilder.make(this.entity.total);
  }

  getSent() {
    return NumberBuilder.make(this.entity.sent);
  }

  getCompleted() {
    return NumberBuilder.make(this.entity.completed);
  }

  getFailed() {
    return NumberBuilder.make(this.entity.failed);
  }

  getFailedUserBlocked() {
    return NumberBuilder.make(this.entity.failedUserBlocked);
  }

  getFailedUserRemoved() {
    return NumberBuilder.make(this.entity.failedUserRemoved);
  }

  getFailedUserNotFound() {
    return NumberBuilder.make(this.entity.failedUserNotFound);
  }

  getSkipped() {
    return NumberBuilder.make(this.entity.skipped);
  }

  getSkippedUserBlocked() {
    return NumberBuilder.make(this.entity.skippedUserBlocked);
  }

  getSkippedUserRemoved() {
    return NumberBuilder.make(this.entity.skippedUserRemoved);
  }

  getSkippedUserNotFound() {
    return NumberBuilder.make(this.entity.skippedUserNotFound);
  }

  getSkippedUserBanned() {
    return NumberBuilder.make(this.entity.skippedUserBanned);
  }

  getBroadcastHistoryId() {
    return this.entity.broadcastHistory?.id;
  }
}
