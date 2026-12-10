import { ContentButtonAction } from '@src/entities/content-button-action/type';
import { Content } from '@src/entities/content/type';
import { CreateDto, SearchDto, SearchField, SyncDto, UpdateDto } from '@src/types/dto';

export type ContentButtonActionSearchDto = SearchDto<ContentButtonAction, 'type'> & {
  contentButtonId: SearchField<string>;
  notificationId?: SearchField<string>;
  commandId?: SearchField<string>;
  subscriptionPlanId?: SearchField<string>;
  productId?: SearchField<string>;
  funnelId?: SearchField<string>;
};

export type ContentButtonActionCreateContentDto = {
  text: string;
};

export type ContentButtonActionCreateDto = CreateDto<ContentButtonAction, 'type', 'priority'> & {
  contentButtonId: string;
  content?: ContentButtonActionCreateContentDto;
  notificationId?: string | null;
  commandId?: string | null;
  subscriptionPlanId?: string | null;
  productId?: string | null;
  funnelId?: string | null;
};

export type ContentButtonActionUpdateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type ContentButtonActionUpdateDto = UpdateDto<ContentButtonAction, 'type' | 'priority'> & {
  notificationId?: string | null;
  commandId?: string | null;
  subscriptionPlanId?: string | null;
  productId?: string | null;
  funnelId?: string | null;
  content?: ContentButtonActionUpdateContentDto;
};

export type ContentButtonActionSyncDto = SyncDto;
