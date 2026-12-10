import { FilterVisitTarget } from '@src/entities/filter-visit-target/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type FilterVisitTargetSearchDto = SearchDto<FilterVisitTarget> & {
  filterId: SearchField<string>;
  visitId?: SearchField<string>;
  clientId?: SearchField<string>;
  clientTgId?: SearchField<string>;
  clientMaxId?: SearchField<string>;
  marketingProgramId?: SearchField<string>;
};

export type FilterVisitTargetCreateDto = {
  filterId: string;
  visitId: string;
};
