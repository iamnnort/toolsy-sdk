import { EntityEntity } from '../__entity/entity';
import { FilterTarget } from './type';
import { EntityDto } from '../type';
import { filterTargetSchema } from './entity.schema';
import { ProductBuilder } from '../product/builder';
import { SubscriptionPlanBuilder } from '../subscription-plan/builder';
import { PromoCodeBuilder } from '../promo-code/builder';
import { MarketingProgramBuilder } from '../marketing-program/builder';

export class FilterTargetEntity extends EntityEntity<FilterTarget> {
  constructor(entity?: Partial<FilterTarget>, entityDto: EntityDto = {}) {
    super(filterTargetSchema, entity, entityDto);
  }

  getFilterId() {
    return this.entity.filter?.id || '';
  }

  getProduct() {
    return ProductBuilder.make(this.entity.product, this.dto);
  }

  getSubscriptionPlan() {
    return SubscriptionPlanBuilder.make(this.entity.subscriptionPlan, this.dto);
  }

  getPromoCode() {
    return PromoCodeBuilder.make(this.entity.promoCode, this.dto);
  }

  getMarketingProgram() {
    return MarketingProgramBuilder.make(this.entity.marketingProgram, this.dto);
  }
}
