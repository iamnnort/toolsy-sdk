import { BroadcastHistoryMetric } from '@src/entities/broadcast-history-metric/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type BroadcastHistoryMetricSearchDto = SearchDto<BroadcastHistoryMetric> & {
  projectId?: SearchField<string>;
  broadcastHistoryId?: SearchField<string>;
  broadcastId?: SearchField<string>;
};
