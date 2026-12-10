import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { Document } from '@src/entities/document/type';
import { DocumentCreateDto, DocumentSearchDto, DocumentUpdateDto } from './dto';

export class DocumentDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'update' | 'remove',
  Document,
  { params: DocumentSearchDto },
  PaginationResponse<Document>,
  { data: DocumentCreateDto },
  { data: DocumentUpdateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.document.default,
    });
  }
}
