import { PaginationDto } from '@iamnnort/request';
import { Broadcast } from '@src/entities/broadcast/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, SortDto, UpdateDto } from '@src/types/dto';

export type BroadcastSearchDto = SearchDto<Broadcast> & {
  projectId?: SearchField<string>;
};

export type BroadcastCreateContentDto = {
  text?: string;
};

export type BroadcastCreateDto = CreateDto<
  Broadcast,
  'name',
  'editInterval' | 'editIntervalCount' | 'hasContentProtection' | 'hasLinkPreview'
> & {
  projectId: string;
  content?: BroadcastCreateContentDto;
};

export type BroadcastUpdateContentDto = UpdateDto<Content, 'text'>;

export type BroadcastUpdateDto = UpdateDto<
  Broadcast,
  'name' | 'editInterval' | 'editIntervalCount' | 'hasContentProtection' | 'hasLinkPreview' | 'priority'
> & {
  content?: BroadcastUpdateContentDto;
};

export type BroadcastPreviewDto = {
  clientId: string;
};

export type BroadcastAudienceSearchDto = PaginationDto & {
  sort?: SortDto;
};
