import { EntityEntity } from '../__entity/entity';
import { Broadcast } from './type';
import { EntityDto } from '../type';
import { broadcastSchema } from './entity.schema';
import { StringBuilder } from '../__string';
import { NumberBuilder } from '../__number';
import { EnumBuilder } from '../__enum';
import { ContentBuilder } from '../content';
import { ProjectBuilder } from '../project/builder';

export class BroadcastEntity extends EntityEntity<Broadcast> {
  constructor(entity?: Partial<Broadcast>, entityDto: EntityDto = {}) {
    super(broadcastSchema, entity, entityDto);
  }

  getName() {
    return StringBuilder.make(this.entity.name);
  }

  getEditInterval() {
    return EnumBuilder.make(this.entity.editInterval);
  }

  getEditIntervalCount() {
    return NumberBuilder.make(this.entity.editIntervalCount);
  }

  getPriority() {
    return NumberBuilder.make(this.entity.priority);
  }

  hasContentProtection() {
    return this.entity.hasContentProtection;
  }

  hasLinkPreview() {
    return this.entity.hasLinkPreview;
  }

  getProjectId() {
    return this.entity.project?.id;
  }

  getContentId() {
    return this.entity.content?.id;
  }

  getContent() {
    return ContentBuilder.make(this.entity.content, this.dto);
  }

  getProject() {
    return ProjectBuilder.make(this.entity.project, this.dto);
  }
}
