import { EntityDto } from '@src/types';
import { DocumentEntity } from './entity';
import { Document } from './type';

export class DocumentBuilder {
  static make(entity?: Partial<Document>, entityDto: EntityDto = {}) {
    return new DocumentEntity(entity, entityDto);
  }
}
