import { PaymentSystem, PaymentSystemProviders } from '@src/entities/payment-system/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, SyncDto, UpdateDto } from '@src/types/dto';

export type PaymentSystemSearchDto = SearchDto<PaymentSystem, 'provider' | 'taxation' | 'vat'> & {
  projectId?: SearchField<string>;
  subscriptionPlanId?: SearchField<string>;
};

export type PaymentSystemGetConfigDto = {
  provider: PaymentSystemProviders;
};

export type PaymentSystemCreateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type PaymentSystemCreateDto = CreateDto<
  PaymentSystem,
  'name',
  | 'taxation'
  | 'vat'
  | 'priority'
  | 'providerSuccessUrl'
  | 'providerFailUrl'
  | 'providerHasRecurringMethodFilter'
  | 'cryptoNetwork'
  | 'target'
  | 'hasRecurringCharge'
> & {
  projectId: string;
  currencyId: string;
  allocatePaymentSystems?: boolean;
  content?: PaymentSystemCreateContentDto;
  requestReceiptContent?: PaymentSystemCreateContentDto;
  submitReceiptContent?: PaymentSystemCreateContentDto;
} & (
    | {
        provider: PaymentSystemProviders.SEMIAUTO_PAYMENTS | PaymentSystemProviders.TELEGRAM_STARS;
        providerTokenParameters?: never;
      }
    | {
        provider: Exclude<
          PaymentSystemProviders,
          PaymentSystemProviders.SEMIAUTO_PAYMENTS | PaymentSystemProviders.TELEGRAM_STARS
        >;
        providerTokenParameters: string[];
      }
  );

export type PaymentSystemUpdateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type PaymentSystemUpdateDto = UpdateDto<
  PaymentSystem,
  | 'name'
  | 'taxation'
  | 'vat'
  | 'priority'
  | 'providerSuccessUrl'
  | 'providerFailUrl'
  | 'providerHasRecurringMethodFilter'
  | 'cryptoNetwork'
  | 'target'
> & {
  currencyId?: string;
  content?: PaymentSystemUpdateContentDto;
  requestReceiptContent?: PaymentSystemUpdateContentDto;
  submitReceiptContent?: PaymentSystemUpdateContentDto;
};

export type PaymentSystemToggleRecurringChargeDto = {
  force?: boolean;
};

export type PaymentSystemSyncDto = SyncDto;
