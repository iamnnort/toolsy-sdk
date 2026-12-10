import { Entity } from '../__entity/type';
import { BillingPlan } from '../billing-plan/type';
import { BroadcastHistory } from '../broadcast-history/type';
import { Client } from '../client/type';
import { Invoice } from '../invoice/type';
import { Payment } from '../payment/type';
import { Project } from '../project/type';
import { Refund } from '../refund/type';
import { Visit } from '../visit/type';

export type Activity = Entity & {
  type: ActivityTypes;
  status: string;
  prevStatus: string;
  value: string;
  prevValue: string;
  project: Project;
  visit: Visit;
  client: Client;
  invoice: Invoice;
  payment: Payment;
  refund: Refund;
  billingPlan: BillingPlan;
  broadcastHistory: BroadcastHistory;
};

export enum ActivityTypes {
  VISIT_CREATED = 'visit_created',
  VISIT_STATUS_UPDATED = 'visit_status_updated',
  INVOICE_CREATED = 'invoice_created',
  INVOICE_STATUS_UPDATED = 'invoice_status_updated',
  PAYMENT_CREATED = 'payment_created',
  REFUND_CREATED = 'refund_created',
  BILLING_PLAN_CREATED = 'billing_plan_created',
  BILLING_PLAN_STATUS_UPDATED = 'billing_plan_status_updated',
  BILLING_PLAN_RESCHEDULED = 'billing_plan_rescheduled',
  BROADCAST_HISTORY_CREATED = 'broadcast_history_created',
  BROADCAST_HISTORY_STATUS_UPDATED = 'broadcast_history_status_updated',
  BROADCAST_HISTORY_RESCHEDULED = 'broadcast_history_rescheduled',
}
