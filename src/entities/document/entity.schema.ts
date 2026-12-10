import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { DocumentLifecycles, DocumentTypes } from './type';

export const documentSchema = entitySchema.extend({
  type: z.enum(DocumentTypes).catch('' as DocumentTypes),
  url: z.string().nullable().catch(null),
  lifecycle: z.enum(DocumentLifecycles).catch('' as DocumentLifecycles),
});
