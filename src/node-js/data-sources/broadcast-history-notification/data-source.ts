import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { BroadcastHistoryNotification } from '@src/entities/broadcast-history-notification/type';
import { BroadcastHistoryNotificationSearchDto } from './dto';

export class BroadcastHistoryNotificationDataSource extends pickRequestDataSource<
  'search' | 'get',
  BroadcastHistoryNotification,
  { params: BroadcastHistoryNotificationSearchDto },
  PaginationResponse<BroadcastHistoryNotification>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.broadcastHistoryNotification.default,
    });
  }
}
