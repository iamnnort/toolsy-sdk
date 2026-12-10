import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { Filter } from '@src/entities/filter/type';
import { FilterCreateDto, FilterSearchDto, FilterUpdateDto } from './dto';

export class FilterDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'update' | 'remove',
  Filter,
  { params: FilterSearchDto },
  PaginationResponse<Filter>,
  { data: FilterCreateDto },
  { data: FilterUpdateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.filter.default,
    });
  }
}
