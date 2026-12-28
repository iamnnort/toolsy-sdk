import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiWebhook } from '@src/entities/api-webhook/type';
import { ApiWebhookCreateDto, ApiWebhookSearchDto, ApiWebhookUpdateDto } from './dto';

export class ApiWebhookDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'update' | 'remove',
  ApiWebhook,
  { params: ApiWebhookSearchDto },
  PaginationResponse<ApiWebhook>,
  { data: ApiWebhookCreateDto },
  { data: ApiWebhookUpdateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiWebhook.default,
    });
  }
}
