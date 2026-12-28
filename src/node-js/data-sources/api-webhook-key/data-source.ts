import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiWebhookKey } from '@src/entities/api-webhook-key/type';
import { ApiWebhookKeyRotateDto, ApiWebhookKeySearchDto } from './dto';

export class ApiWebhookKeyDataSource extends pickRequestDataSource<
  'search' | 'common',
  ApiWebhookKey,
  { params: ApiWebhookKeySearchDto },
  PaginationResponse<ApiWebhookKey>,
  never,
  never
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiWebhookKey.default,
    });
  }

  rotate(dto: { data: ApiWebhookKeyRotateDto }) {
    return this.common<PaginationResponse<ApiWebhookKey>>({
      ...dto,
      method: HttpMethods.POST,
      url: cfg.api.endpoints.apiWebhookKey.rotate,
    });
  }
}
