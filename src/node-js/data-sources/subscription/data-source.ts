import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { Subscription } from '@src/entities/subscription/type';
import { SubscriptionRescheduleDto, SubscriptionSearchDto } from './dto';

export class SubscriptionDataSource extends pickRequestDataSource<
  'search' | 'get' | 'common',
  Subscription,
  { params: SubscriptionSearchDto },
  PaginationResponse<Subscription>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.subscription.default,
    });
  }

  reschedule(id: string, dto: { data: SubscriptionRescheduleDto }) {
    return this.common<Subscription>({
      ...dto,
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.subscription.reschedule],
    });
  }
}
