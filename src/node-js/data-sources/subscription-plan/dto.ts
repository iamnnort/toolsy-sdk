import { SubscriptionPlan } from '@src/entities/subscription-plan/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, SyncDto, UpdateDto, UpdateField } from '@src/types/dto';

export type SubscriptionPlanSearchDto = SearchDto<
  SubscriptionPlan,
  'isInfinite' | 'access' | 'visibility' | 'fixation'
> & {
  projectId?: SearchField<string>;
  productId?: SearchField<string>;
  promoCodeId?: SearchField<string>;
};

export type SubscriptionPlanCreateDto = CreateDto<
  SubscriptionPlan,
  'name' | 'price',
  | 'isInfinite'
  | 'interval'
  | 'intervalCount'
  | 'access'
  | 'visibility'
  | 'fixation'
  | 'closesAt'
  | 'subscriberLimit'
  | 'retryLimit'
  | 'retryInterval'
  | 'retryIntervalCount'
> & {
  productId: string;
  currencyId: string;
};

export type SubscriptionPlanUpdateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type SubscriptionPlanUpdateDto = UpdateDto<
  SubscriptionPlan,
  | 'name'
  | 'price'
  | 'isInfinite'
  | 'interval'
  | 'intervalCount'
  | 'access'
  | 'visibility'
  | 'fixation'
  | 'closesAt'
  | 'subscriberLimit'
  | 'retryLimit'
  | 'retryInterval'
  | 'retryIntervalCount'
  | 'priority'
> & {
  currencyId?: UpdateField<string>;
  content?: SubscriptionPlanUpdateContentDto;
};

export type SubscriptionPlanSyncDto = SyncDto;
