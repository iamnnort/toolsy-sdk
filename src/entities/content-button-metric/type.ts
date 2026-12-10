import { Entity } from '../__entity/type';
import { ContentButton } from '../content-button/type';

export type ContentButtonMetric = Entity & {
  interaction: number;
  contentButton: ContentButton;
};
