import { FilterTarget } from '@src/entities/filter-target/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type FilterTargetSearchDto = SearchDto<FilterTarget> & {
  filterId: SearchField<string>;
};

export type FilterTargetCreateDto = {
  filterId: string;
  productId?: string;
  subscriptionPlanId?: string;
  promoCodeId?: string;
  marketingProgramId?: string;
};
