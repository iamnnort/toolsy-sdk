import { Entity } from '../__entity/type';
import { Filter } from '../filter/type';
import { MarketingProgram } from '../marketing-program/type';
import { Product } from '../product/type';
import { PromoCode } from '../promo-code/type';
import { SubscriptionPlan } from '../subscription-plan/type';

export type FilterTarget = Entity & {
  filter: Filter;
  product: Product;
  subscriptionPlan: SubscriptionPlan;
  promoCode: PromoCode;
  marketingProgram: MarketingProgram;
};
