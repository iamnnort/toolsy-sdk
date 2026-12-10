import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { FilterVisitTarget } from '@src/entities/filter-visit-target/type';
import { FilterVisitTargetCreateDto, FilterVisitTargetSearchDto } from './dto';

export class FilterVisitTargetDataSource extends pickRequestDataSource<
  'search' | 'get' | 'create' | 'remove',
  FilterVisitTarget,
  { params: FilterVisitTargetSearchDto },
  PaginationResponse<FilterVisitTarget>,
  { data: FilterVisitTargetCreateDto }
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.filterVisitTarget.default,
    });
  }
}
