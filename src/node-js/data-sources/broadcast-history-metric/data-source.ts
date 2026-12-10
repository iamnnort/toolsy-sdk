import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { BroadcastHistoryMetric } from '@src/entities/broadcast-history-metric/type';
import { BroadcastHistoryMetricSearchDto } from './dto';

export class BroadcastHistoryMetricDataSource extends pickRequestDataSource<
  'search' | 'get',
  BroadcastHistoryMetric,
  { params: BroadcastHistoryMetricSearchDto },
  PaginationResponse<BroadcastHistoryMetric>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.broadcastHistoryMetric.default,
    });
  }
}
