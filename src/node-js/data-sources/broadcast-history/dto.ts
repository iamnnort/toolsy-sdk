import { BroadcastHistory } from '@src/entities/broadcast-history/type';
import { CreateDto, SearchDto, SearchField } from '@src/types/dto';

export type BroadcastHistorySearchDto = SearchDto<BroadcastHistory, 'status'> & {
  projectId?: SearchField<string>;
  broadcastId?: SearchField<string>;
};

export type BroadcastHistoryCreateDto = CreateDto<BroadcastHistory, never, 'scheduledAt'> & {
  broadcastId: string;
};

export type BroadcastHistoryRescheduleDto = {
  scheduledAt: string;
};

export type BroadcastHistoryPreviewDto = {
  clientId: string;
};
