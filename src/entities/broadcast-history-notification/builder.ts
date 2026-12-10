import { EntityDto } from '@src/types';
import { BroadcastHistoryNotificationEntity } from './entity';
import { BroadcastHistoryNotification } from './type';

export class BroadcastHistoryNotificationBuilder {
  static make(entity?: Partial<BroadcastHistoryNotification>, entityDto: EntityDto = {}) {
    return new BroadcastHistoryNotificationEntity(entity, entityDto);
  }
}
