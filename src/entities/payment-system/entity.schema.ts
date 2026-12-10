import { z } from 'zod';
import { entitySchema } from '../__entity/entity.schema';
import { currencySchema } from '../currency/entity.schema';
import { CryptoNetworks, PaymentSystemTargets, PaymentSystemProviders, Taxations, Vats } from './type';

export const paymentSystemSchema = entitySchema.extend({
  name: z.string().catch(''),
  provider: z.enum(PaymentSystemProviders).catch('' as PaymentSystemProviders),
  taxation: z.enum(Taxations).catch('' as Taxations),
  vat: z.enum(Vats).catch('' as Vats),
  priority: z.number().catch(0),
  providerSuccessUrl: z.string().catch(''),
  providerFailUrl: z.string().catch(''),
  providerHasRecurringMethodFilter: z.boolean().catch(true),
  providerTokenParameters: z.array(z.string()).catch([]),
  cryptoNetwork: z.enum(CryptoNetworks).catch('' as CryptoNetworks),
  target: z.enum(PaymentSystemTargets).catch(PaymentSystemTargets.URL),
  hasRecurringCharge: z.boolean().catch(false),
  currency: currencySchema.nullable().catch(null),
});
