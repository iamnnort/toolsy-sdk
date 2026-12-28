import { ApiWebhook } from '@src/entities/api-webhook/type';
import { CreateDto, SearchDto, UpdateDto } from '@src/types/dto';

export type ApiWebhookSearchDto = SearchDto<ApiWebhook> & {
  projectId: string;
};

export type ApiWebhookCreateDto = CreateDto<ApiWebhook, 'url' | 'eventTypes', never> & {
  projectId: string;
};

export type ApiWebhookUpdateDto = UpdateDto<ApiWebhook, 'url' | 'lifecycle' | 'eventTypes'>;
