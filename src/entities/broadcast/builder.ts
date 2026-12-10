import { EntityDto } from '@src/types';
import { BroadcastEntity } from './entity';
import { Broadcast } from './type';

export class BroadcastBuilder {
  static make(entity?: Partial<Broadcast>, entityDto: EntityDto = {}) {
    return new BroadcastEntity(entity, entityDto);
  }
}
