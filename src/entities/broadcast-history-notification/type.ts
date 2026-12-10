import { Entity } from '../__entity/type';
import { BroadcastHistory } from '../broadcast-history/type';
import { Visit } from '../visit/type';

export type BroadcastHistoryNotification = Entity & {
  status: BroadcastHistoryNotificationStatuses;
  sendError: BroadcastHistoryNotificationSendErrors | null;
  editScheduledAt: string;
  editedAt: string;
  editError: string | null;
  visit: Visit;
  broadcastHistory: BroadcastHistory;
};

export enum BroadcastHistoryNotificationStatuses {
  PENDING = 'pending',
  ENQUEUED = 'enqueued',
  PROCESSING = 'processing',
  FAILED = 'failed',
  COMPLETED = 'completed',
  EDITED = 'edited',
  REMOVED = 'removed',
  CANCELED = 'canceled',
  ABANDONED = 'abandoned',
}

export enum BroadcastHistoryNotificationSendErrors {
  UNKNOWN = 'unknown',
  USER_BLOCKED = 'user_blocked',
  USER_REMOVED = 'user_removed',
  USER_NOT_FOUND = 'user_not_found',
  USER_VOICE_MESSAGE_RESTRICTED = 'user_voice_message_restricted',
}
