import { Document } from '@src/entities/document/type';
import { CreateDto, SearchDto, SearchField, UpdateDto } from '@src/types/dto';

export type DocumentSearchDto = SearchDto<Document, 'type' | 'lifecycle'> & {
  projectId?: SearchField<string>;
};

export type DocumentCreateDto = CreateDto<Document, 'type', 'url' | 'lifecycle'> & {
  projectId: string;
};

export type DocumentUpdateDto = UpdateDto<Document, 'url' | 'lifecycle'>;
