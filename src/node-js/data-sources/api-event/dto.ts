import { ApiEvent } from '@src/entities/api-event/type';
import { SearchDto } from '@src/types/dto';

export type ApiEventSearchDto = SearchDto<ApiEvent> & {
  projectId: string;
};
