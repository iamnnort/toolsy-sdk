import { Entity } from '../__entity/type';
import { ContentButton } from '../content-button/type';
import { Visit } from '../visit/type';

export type ContentButtonInteraction = Entity & {
  contentButton: ContentButton;
  visit: Visit;
};
