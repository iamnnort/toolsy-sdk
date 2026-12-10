import { Entity } from '../__entity/type';
import { Content } from '../content/type';
import { ContentButtonMetric } from '../content-button-metric/type';
import { Product } from '../product/type';
import { Space } from '../space/type';
import { SubscriptionPlan } from '../subscription-plan/type';

export type ContentButton = Entity & {
  type: ContentButtonTypes;
  style: ContentButtonStyles;
  priority: number;
  title: string;
  url: string;
  redirectUrl: string;
  joinUrl: string;
  isProtectedLink: boolean;
  isDirectLink: boolean;
  isCorrect: boolean;
  product: Product;
  subscriptionPlan: SubscriptionPlan;
  space: Space;
  sourceContentButton: ContentButton;
  content: Content;
  contentButtonMetric: ContentButtonMetric;
};

export enum ContentButtonTypes {
  ACTION = 'action',
  LINK = 'link',
  PAYMENT = 'payment',
  ACCESS = 'access',
  OPTION = 'option',
  SUBMIT = 'submit',
}

export enum ContentButtonStyles {
  DEFAULT = 'default',
  PRIMARY = 'primary',
  DANGER = 'danger',
  SUCCESS = 'success',
}
