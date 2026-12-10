import { Notification } from '@src/entities/notification/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, UpdateDto } from '@src/types/dto';

export type NotificationSearchDto = SearchDto<Notification, 'type' | 'event'> & {
  projectId?: SearchField<string>;
  productId?: SearchField<string>;
  funnelId?: SearchField<string>;
};

export type NotificationCreateContentDto = {
  text: string;
};

export type NotificationCreateDto = CreateDto<
  Notification,
  'type' | 'name',
  | 'lifecycle'
  | 'event'
  | 'period'
  | 'periodCount'
  | 'interval'
  | 'intervalCount'
  | 'editInterval'
  | 'editIntervalCount'
  | 'isScheduledSkipIfOverdue'
  | 'scheduledAt'
  | 'sendWindowTimeFrom'
  | 'sendWindowTimeTo'
  | 'sendWindowWeekdays'
  | 'hasContentProtection'
  | 'hasLinkPreview'
> & {
  content?: NotificationCreateContentDto;
} & (
    | {
        productId: string;
        funnelId?: string | null;
      }
    | {
        productId?: string | null;
        funnelId: string;
      }
  );

export type NotificationUpdateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type NotificationUpdateDto = UpdateDto<
  Notification,
  | 'name'
  | 'lifecycle'
  | 'event'
  | 'period'
  | 'periodCount'
  | 'interval'
  | 'intervalCount'
  | 'editInterval'
  | 'editIntervalCount'
  | 'isScheduledSkipIfOverdue'
  | 'scheduledAt'
  | 'sendWindowTimeFrom'
  | 'sendWindowTimeTo'
  | 'sendWindowWeekdays'
  | 'priority'
  | 'hasContentProtection'
  | 'hasLinkPreview'
> & {
  content?: NotificationUpdateContentDto;
};

export type NotificationPreviewDto = {
  clientId: string;
};
