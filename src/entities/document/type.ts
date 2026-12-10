import { Entity } from '../__entity/type';
import { Project } from '../project/type';

export type Document = Entity & {
  type: DocumentTypes;
  url: string;
  lifecycle: DocumentLifecycles;
  project: Project;
};

export enum DocumentTypes {
  PRIVACY_POLICY = 'privacy_policy',
  PUBLIC_OFFER = 'public_offer',
  PUBLIC_OFFER_RECURRING = 'public_offer_recurring',
  TERMS_AND_CONDITIONS = 'terms_and_conditions',
}

export enum DocumentLifecycles {
  DISABLED = 'disabled',
  ENABLED = 'enabled',
}
