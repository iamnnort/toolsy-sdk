import { BroadcastHistoryNotification } from '@src/entities/broadcast-history-notification/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type BroadcastHistoryNotificationSearchDto = SearchDto<BroadcastHistoryNotification, 'status'> & {
  projectId?: SearchField<string>;
  broadcastHistoryId?: SearchField<string>;
  broadcastId?: SearchField<string>;
  visitId?: SearchField<string>;
  clientId?: SearchField<string>;
  clientTgId?: SearchField<string>;
  clientMaxId?: SearchField<string>;
  marketingProgramId?: SearchField<string>;
};
