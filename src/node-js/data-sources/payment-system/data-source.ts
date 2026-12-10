import { HttpMethods, PaginationDto, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { PaymentSystem, PaymentSystemProviderConfig } from '@src/entities/payment-system/type';
import { SubscriptionPlan } from '@src/entities/subscription-plan/type';
import { Donate } from '@src/entities/donate/type';
import {
  PaymentSystemCreateDto,
  PaymentSystemGetConfigDto,
  PaymentSystemSearchDto,
  PaymentSystemSyncDto,
  PaymentSystemToggleRecurringChargeDto,
  PaymentSystemUpdateDto,
} from './dto';

export class PaymentSystemDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'update' | 'remove' | 'common',
  PaymentSystem,
  { params: PaymentSystemSearchDto },
  PaginationResponse<PaymentSystem>,
  { data: PaymentSystemCreateDto },
  { data: PaymentSystemUpdateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.paymentSystem.default,
    });
  }

  getConfig(dto: { params: PaymentSystemGetConfigDto }) {
    return this.common<PaymentSystemProviderConfig>({
      ...dto,
      method: HttpMethods.GET,
      urlParts: [cfg.api.endpoints.paymentSystem.config],
    });
  }

  subscriptionPlans = {
    search: (id: string, dto: { params?: PaginationDto } = {}) => {
      return this.common<PaginationResponse<SubscriptionPlan>>({
        ...dto,
        method: HttpMethods.GET,
        urlParts: [id, cfg.api.endpoints.paymentSystem.subscriptionPlan],
      });
    },
    sync: (id: string, dto: { data: PaymentSystemSyncDto }) => {
      return this.common<void>({
        ...dto,
        method: HttpMethods.POST,
        urlParts: [id, cfg.api.endpoints.paymentSystem.subscriptionPlan],
      });
    },
  };

  donates = {
    search: (id: string, dto: { params?: PaginationDto } = {}) => {
      return this.common<PaginationResponse<Donate>>({
        ...dto,
        method: HttpMethods.GET,
        urlParts: [id, cfg.api.endpoints.paymentSystem.donate],
      });
    },
    sync: (id: string, dto: { data: PaymentSystemSyncDto }) => {
      return this.common<void>({
        ...dto,
        method: HttpMethods.POST,
        urlParts: [id, cfg.api.endpoints.paymentSystem.donate],
      });
    },
  };

  toggleRecurringCharge(id: string, dto: { data: PaymentSystemToggleRecurringChargeDto }) {
    return this.common<PaymentSystem>({
      ...dto,
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.paymentSystem.toggleRecurringCharge],
    });
  }
}
