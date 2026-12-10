import { EntityDto } from '@src/types';
import { BroadcastHistoryEntity } from './entity';
import { BroadcastHistory } from './type';

export class BroadcastHistoryBuilder {
  static make(entity?: Partial<BroadcastHistory>, entityDto: EntityDto = {}) {
    return new BroadcastHistoryEntity(entity, entityDto);
  }
}
