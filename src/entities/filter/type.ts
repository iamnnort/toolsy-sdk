import { Entity } from '../__entity/type';
import { Broadcast } from '../broadcast/type';
import { BroadcastHistory } from '../broadcast-history/type';

export type Filter = Entity & {
  type: FilterTypes;
  condition: FilterConditions;
  broadcast: Broadcast;
  broadcastHistory: BroadcastHistory;
};

export enum FilterTypes {
  VISIT = 'visit',
  PRODUCT = 'product',
  PRODUCT_ACCESS = 'product_access',
  SUBSCRIPTION_PLAN = 'subscription_plan',
  SUBSCRIPTION_PLAN_ACCESS = 'subscription_plan_access',
  PROMO_CODE = 'promo_code',
  MARKETING_PROGRAM = 'marketing_program',
}

export enum FilterConditions {
  EQUAL = 'equal',
  NOT_EQUAL = 'not_equal',
}
