import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { BroadcastHistory } from '@src/entities/broadcast-history/type';
import {
  BroadcastHistoryCreateDto,
  BroadcastHistoryPreviewDto,
  BroadcastHistoryRescheduleDto,
  BroadcastHistorySearchDto,
} from './dto';

export class BroadcastHistoryDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'remove' | 'common',
  BroadcastHistory,
  { params: BroadcastHistorySearchDto },
  PaginationResponse<BroadcastHistory>,
  { data: BroadcastHistoryCreateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.broadcastHistory.default,
    });
  }

  preview(id: string, dto: { data: BroadcastHistoryPreviewDto }) {
    return this.common<void>({
      ...dto,
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.broadcastHistory.preview],
    });
  }

  reschedule(id: string, dto: { data: BroadcastHistoryRescheduleDto }) {
    return this.common<BroadcastHistory>({
      ...dto,
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.broadcastHistory.reschedule],
    });
  }

  cancel(id: string) {
    return this.common<BroadcastHistory>({
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.broadcastHistory.cancel],
    });
  }
}
