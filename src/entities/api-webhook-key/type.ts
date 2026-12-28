import { ApiKeyModes, ApiKeyTypes } from '../api-key/type';
import { Entity } from '../__entity/type';

export type ApiWebhookKey = Entity & {
  type: ApiKeyTypes;
  mode: ApiKeyModes;
  value: string;
};
