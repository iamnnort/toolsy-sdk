import { BillingPlanCycle } from '@src/entities/billing-plan-cycle/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type BillingPlanCycleSearchDto = SearchDto<BillingPlanCycle> & {
  projectId?: SearchField<string>;
  billingPlanId?: SearchField<string>;
  subscriptionPlanCycleId?: SearchField<string>;
  promoCodeId?: SearchField<string>;
};
