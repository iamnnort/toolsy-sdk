import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { ContentButtonInteraction } from '@src/entities/content-button-interaction/type';
import { ContentButtonInteractionSearchDto } from './dto';

export class ContentButtonInteractionDataSource extends pickRequestDataSource<
  'search' | 'get',
  ContentButtonInteraction,
  { params: ContentButtonInteractionSearchDto },
  PaginationResponse<ContentButtonInteraction>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.contentButtonInteraction.default,
    });
  }
}
