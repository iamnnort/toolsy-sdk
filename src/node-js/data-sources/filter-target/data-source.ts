import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { FilterTarget } from '@src/entities/filter-target/type';
import { FilterTargetCreateDto, FilterTargetSearchDto } from './dto';

export class FilterTargetDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'remove',
  FilterTarget,
  { params: FilterTargetSearchDto },
  PaginationResponse<FilterTarget>,
  { data: FilterTargetCreateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.filterTarget.default,
    });
  }
}
