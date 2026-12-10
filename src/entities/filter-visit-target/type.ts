import { Entity } from '../__entity/type';
import { Filter } from '../filter/type';
import { Visit } from '../visit/type';

export type FilterVisitTarget = Entity & {
  filter: Filter;
  visit: Visit;
};
