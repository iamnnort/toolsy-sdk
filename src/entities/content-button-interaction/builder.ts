import { EntityDto } from '@src/types';
import { ContentButtonInteractionEntity } from './entity';
import { ContentButtonInteraction } from './type';

export class ContentButtonInteractionBuilder {
  static make(entity?: Partial<ContentButtonInteraction>, entityDto: EntityDto = {}) {
    return new ContentButtonInteractionEntity(entity, entityDto);
  }
}
