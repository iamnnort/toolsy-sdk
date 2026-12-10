import { HttpMethods, PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { Broadcast, BroadcastMetrics } from '@src/entities/broadcast/type';
import { Visit } from '@src/entities/visit/type';
import {
  BroadcastCreateDto,
  BroadcastPreviewDto,
  BroadcastSearchDto,
  BroadcastUpdateDto,
  BroadcastAudienceSearchDto,
} from './dto';

export class BroadcastDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'update' | 'remove' | 'common',
  Broadcast,
  { params: BroadcastSearchDto },
  PaginationResponse<Broadcast>,
  { data: BroadcastCreateDto },
  { data: BroadcastUpdateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.broadcast.default,
    });
  }

  metrics = {
    get: (id: string) => {
      return this.common<BroadcastMetrics>({
        method: HttpMethods.GET,
        urlParts: [id, cfg.api.endpoints.broadcast.metric],
      });
    },
  };

  audience = {
    search: (id: string, dto: { params?: BroadcastAudienceSearchDto } = {}) => {
      return this.common<PaginationResponse<Visit>>({
        ...dto,
        method: HttpMethods.GET,
        urlParts: [id, cfg.api.endpoints.broadcast.audience],
      });
    },
  };

  copy(id: string) {
    return this.common<Broadcast>({
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.broadcast.copy],
    });
  }

  preview(id: string, dto: { data: BroadcastPreviewDto }) {
    return this.common<void>({
      ...dto,
      method: HttpMethods.POST,
      urlParts: [id, cfg.api.endpoints.broadcast.preview],
    });
  }
}
