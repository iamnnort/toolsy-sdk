import { Entity } from '../__entity/type';

export type ApiEvent = Entity & {
  environment: ApiEventEnvironments;
  type: ApiEventTypes;
  data: string | null;
};

export enum ApiEventEnvironments {
  LIVE = 'live',
  SANDBOX = 'sandbox',
}

export enum ApiEventTypes {
  VISIT_CREATED = 'visit.created',
  SUBSCRIPTION_CREATED = 'subscription.created',
  SUBSCRIPTION_UPDATED = 'subscription.updated',
  SUBSCRIPTION_CANCELED = 'subscription.canceled',
  PAYMENT_CREATED = 'payment.created',
  REFUND_CREATED = 'refund.created',
  BILLING_PLAN_CREATED = 'billingPlan.created',
  BILLING_PLAN_UPDATED = 'billingPlan.updated',
  BILLING_PLAN_CANCELED = 'billingPlan.canceled',
}
