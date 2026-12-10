import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { FilterConditions, FilterTypes } from './type';

export const filterSchema = entitySchema.extend({
  type: z.enum(FilterTypes).catch('' as FilterTypes),
  condition: z.enum(FilterConditions).catch(FilterConditions.EQUAL),
});
