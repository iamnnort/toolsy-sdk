import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiWebhookNotification } from '@src/entities/api-webhook-notification/type';
import { ApiWebhookNotificationCreateDto, ApiWebhookNotificationSearchDto } from './dto';

export class ApiWebhookNotificationDataSource extends pickRequestDataSource<
  'search' | 'create' | 'common',
  ApiWebhookNotification,
  { params: ApiWebhookNotificationSearchDto },
  PaginationResponse<ApiWebhookNotification>,
  { data: ApiWebhookNotificationCreateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiWebhookNotification.default,
    });
  }

  retry(id: string) {
    return this.common<ApiWebhookNotification>({
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.apiWebhookNotification.retry],
    });
  }
}
