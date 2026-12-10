import { Filter } from '@src/entities/filter/type';
import { SearchDto, SearchField, UpdateDto } from '@src/types/dto';

export type FilterSearchDto = SearchDto<Filter, 'type'> & {
  automationId?: SearchField<string>;
  broadcastId?: SearchField<string>;
  broadcastHistoryId?: SearchField<string>;
};

export type FilterCreateDto = Pick<Filter, 'type' | 'condition'> & {
  broadcastId: string;
};

export type FilterUpdateDto = UpdateDto<Filter, 'condition'>;
