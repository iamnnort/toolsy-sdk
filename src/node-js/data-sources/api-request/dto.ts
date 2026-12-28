import { ApiRequest } from '@src/entities/api-request/type';
import { SearchDto } from '@src/types/dto';

export type ApiRequestSearchDto = SearchDto<ApiRequest> & {
  projectId: string;
  failed?: boolean;
};
