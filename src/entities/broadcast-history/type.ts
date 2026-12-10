import { Intervals } from '../../types/common';
import { Entity } from '../__entity/type';
import { Broadcast } from '../broadcast/type';
import { BroadcastHistoryMetric } from '../broadcast-history-metric/type';
import { Content } from '../content/type';

export type BroadcastHistory = Entity & {
  status: BroadcastHistoryStatuses;
  scheduledAt: string;
  hasContentProtection: boolean;
  hasLinkPreview: boolean;
  editInterval: Intervals;
  editIntervalCount: number | null;
  content: Content;
  broadcast: Broadcast;
  broadcastHistoryMetric: BroadcastHistoryMetric;
};

export enum BroadcastHistoryStatuses {
  PENDING = 'pending',
  ENQUEUED = 'enqueued',
  PROCESSING = 'processing',
  FAILED = 'failed',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
  ABANDONED = 'abandoned',
}
