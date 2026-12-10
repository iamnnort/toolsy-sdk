import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ContentButtonMetric } from '@src/entities/content-button-metric/type';
import { ContentButtonMetricSearchDto } from './dto';

export class ContentButtonMetricDataSource extends pickRequestDataSource<
  'search' | 'get',
  ContentButtonMetric,
  { params: ContentButtonMetricSearchDto },
  PaginationResponse<ContentButtonMetric>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.contentButtonMetric.default,
    });
  }
}
