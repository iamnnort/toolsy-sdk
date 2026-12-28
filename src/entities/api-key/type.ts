import { Entity } from '../__entity/type';

export type ApiKey = Entity & {
  type: ApiKeyTypes;
  mode: ApiKeyModes;
  value: string;
};

export enum ApiKeyTypes {
  PUBLISHABLE = 'publishable',
  SECRET = 'secret',
}

export enum ApiKeyModes {
  LIVE = 'live',
  SANDBOX = 'sandbox',
  WEBHOOK = 'webhook',
}
