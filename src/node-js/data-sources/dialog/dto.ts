import { Dialog } from '@src/entities/dialog/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, UpdateDto } from '@src/types/dto';

export type DialogSearchDto = SearchDto<Dialog, 'lifecycle' | 'hasPin' | 'hasMute'> & {
  projectId?: SearchField<string>;
  visitId?: SearchField<string>;
  clientId?: SearchField<string>;
  clientTgId?: SearchField<string>;
  clientMaxId?: SearchField<string>;
  marketingProgramId?: SearchField<string>;
};

export type DialogCreateDto = CreateDto<Dialog, never, 'lifecycle' | 'hasPin' | 'hasMute'> & {
  visitId: string;
};

export type DialogUpdateDraftContentDto = UpdateDto<Content, 'title' | 'text'>;

export type DialogUpdateDto = UpdateDto<Dialog, 'lifecycle' | 'hasPin' | 'hasMute'> & {
  draftContent?: DialogUpdateDraftContentDto;
};
