import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiRequest } from '@src/entities/api-request/type';
import { ApiRequestSearchDto } from './dto';

export class ApiRequestDataSource extends pickRequestDataSource<
  'search' | 'get',
  ApiRequest,
  { params: ApiRequestSearchDto },
  PaginationResponse<ApiRequest>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiRequest.default,
    });
  }
}
