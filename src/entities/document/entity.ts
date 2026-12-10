import { EntityEntity } from '../__entity/entity';
import { Document } from './type';
import { EntityDto } from '../type';
import { documentSchema } from './entity.schema';
import { StringBuilder } from '../__string';
import { EnumBuilder } from '../__enum';

export class DocumentEntity extends EntityEntity<Document> {
  constructor(entity?: Partial<Document>, entityDto: EntityDto = {}) {
    super(documentSchema, entity, entityDto);
  }

  getType() {
    return EnumBuilder.make(this.entity.type);
  }

  getUrl() {
    return StringBuilder.make(this.entity.url);
  }

  getLifecycle() {
    return EnumBuilder.make(this.entity.lifecycle);
  }

  getProjectId() {
    return this.entity.project?.id;
  }
}
