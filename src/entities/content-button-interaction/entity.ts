import { EntityEntity } from '../__entity/entity';
import { ContentButtonInteraction } from './type';
import { EntityDto } from '../type';
import { contentButtonInteractionSchema } from './entity.schema';
import { ContentButtonBuilder } from '../content-button/builder';
import { VisitBuilder } from '../visit/builder';

export class ContentButtonInteractionEntity extends EntityEntity<ContentButtonInteraction> {
  constructor(entity?: Partial<ContentButtonInteraction>, entityDto: EntityDto = {}) {
    super(contentButtonInteractionSchema, entity, entityDto);
  }

  getContentButton() {
    return ContentButtonBuilder.make(this.entity.contentButton, this.dto);
  }

  getVisit() {
    return VisitBuilder.make(this.entity.visit, this.dto);
  }
}
