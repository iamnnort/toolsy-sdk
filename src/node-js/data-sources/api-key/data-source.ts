import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiKey } from '@src/entities/api-key/type';
import { ApiKeyRotateDto, ApiKeySearchDto } from './dto';

export class ApiKeyDataSource extends pickRequestDataSource<
  'search' | 'common',
  ApiKey,
  { params: ApiKeySearchDto },
  PaginationResponse<ApiKey>,
  never,
  never
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiKey.default,
    });
  }

  rotate(dto: { data: ApiKeyRotateDto }) {
    return this.common<PaginationResponse<ApiKey>>({
      ...dto,
      method: HttpMethods.POST,
      url: cfg.api.endpoints.apiKey.rotate,
    });
  }
}
