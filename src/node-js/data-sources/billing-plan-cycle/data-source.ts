import { PaginationResponse, pickRequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { BillingPlanCycle } from '@src/entities/billing-plan-cycle/type';
import { BillingPlanCycleSearchDto } from './dto';

export class BillingPlanCycleDataSource extends pickRequestDataSource<
  'search' | 'get',
  BillingPlanCycle,
  { params: BillingPlanCycleSearchDto },
  PaginationResponse<BillingPlanCycle>
>() {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.billingPlanCycle.default,
    });
  }
}
