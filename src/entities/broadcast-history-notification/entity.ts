import { EntityEntity } from '../__entity/entity';
import { BroadcastHistoryNotification } from './type';
import { EntityDto } from '../type';
import { broadcastHistoryNotificationSchema } from './entity.schema';
import { EnumBuilder } from '../__enum';
import { VisitBuilder } from '../visit/builder';
import { BroadcastHistoryBuilder } from '../broadcast-history/builder';
import { DateBuilder } from '../__date';

export class BroadcastHistoryNotificationEntity extends EntityEntity<BroadcastHistoryNotification> {
  constructor(entity?: Partial<BroadcastHistoryNotification>, entityDto: EntityDto = {}) {
    super(broadcastHistoryNotificationSchema, entity, entityDto);
  }

  getStatus() {
    return EnumBuilder.make(this.entity.status);
  }

  getSendError() {
    return EnumBuilder.make(this.entity.sendError);
  }

  getEditScheduledAt() {
    return DateBuilder.make(this.entity.editScheduledAt, this.dto);
  }

  getEditedAt() {
    return DateBuilder.make(this.entity.editedAt, this.dto);
  }

  hasEditError() {
    return !!this.entity.editError;
  }

  getVisit() {
    return VisitBuilder.make(this.entity.visit, this.dto);
  }

  getBroadcastHistory() {
    return BroadcastHistoryBuilder.make(this.entity.broadcastHistory, this.dto);
  }
}
