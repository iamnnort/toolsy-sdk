import { Client } from '@src/entities/client/type';
import { UpdateDto } from '@src/types/dto';

export type SessionProjectsDto = {
  hasWebsiteManagement?: boolean;
};

export type SessionMeUpdateDto = UpdateDto<Client, 'firstName' | 'lastName'>;
