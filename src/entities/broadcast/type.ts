import { Intervals } from '../../types/common';
import { Entity } from '../__entity/type';
import { Content } from '../content/type';
import { Project } from '../project/type';

export type BroadcastMetrics = {
  visit: {
    count: number;
  };
};

export type Broadcast = Entity & {
  name: string;
  hasContentProtection: boolean;
  hasLinkPreview: boolean;
  editInterval: Intervals;
  editIntervalCount: number | null;
  priority: number;
  content: Content;
  project: Project;
};
