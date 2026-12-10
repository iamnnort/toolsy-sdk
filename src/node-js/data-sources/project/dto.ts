import { Project } from '@src/entities/project/type';
import { CreateDto, SearchDto, UpdateDto, UpdateField } from '@src/types/dto';

export type ProjectSearchDto = SearchDto<Project, 'botTgId' | 'botMaxId' | 'status' | 'lifecycle'> & {
  hasWebsiteManagement?: boolean;
};

export type ProjectCreateDto = CreateDto<Project, 'name', 'lifecycle'> & {
  botTgToken?: string;
  botMaxToken?: string;
};

export type ProjectUpdateDto = UpdateDto<Project, 'name' | 'lifecycle' | 'priority' | 'language' | 'timezone'> & {
  currencyId?: UpdateField<string>;
  botTgToken?: string;
  botMaxToken?: string;
};
