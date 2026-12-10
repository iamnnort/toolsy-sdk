import { Entity } from '../__entity/type';
import { BroadcastHistory } from '../broadcast-history/type';

export type BroadcastHistoryMetric = Entity & {
  total: number;
  sent: number;
  completed: number;
  failed: number;
  failedUserBlocked: number;
  failedUserRemoved: number;
  failedUserNotFound: number;
  skipped: number;
  skippedUserBlocked: number;
  skippedUserRemoved: number;
  skippedUserNotFound: number;
  skippedUserBanned: number;
  broadcastHistory: BroadcastHistory;
};
