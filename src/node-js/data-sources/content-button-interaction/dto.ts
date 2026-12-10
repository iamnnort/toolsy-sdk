import { ContentButtonInteraction } from '@src/entities/content-button-interaction/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type ContentButtonInteractionSearchDto = SearchDto<ContentButtonInteraction> & {
  contentButtonId: SearchField<string>;
  visitId?: SearchField<string>;
  clientId?: SearchField<string>;
  clientTgId?: SearchField<string>;
  clientMaxId?: SearchField<string>;
  marketingProgramId?: SearchField<string>;
};
