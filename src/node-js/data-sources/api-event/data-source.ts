import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ApiEvent } from '@src/entities/api-event/type';
import { ApiEventSearchDto } from './dto';

export class ApiEventDataSource extends pickRequestDataSource<
  'search' | 'get',
  ApiEvent,
  { params: ApiEventSearchDto },
  PaginationResponse<ApiEvent>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.apiEvent.default,
    });
  }
}
