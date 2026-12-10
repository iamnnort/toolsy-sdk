import { BaseRequestConfig, HttpMethods, PaginationResponse, RequestDataSource } from '@iamnnort/request';
import { config as cfg } from '@src/config';
import { ToolsyClientService } from '@src/node-js/service';
import { ToolsyClientConfig } from '@src/node-js/types';
import { Client } from '@src/entities/client/type';
import { Project } from '@src/types';
import { SessionMeUpdateDto, SessionProjectsDto } from './dto';

export class SessionDataSource extends (RequestDataSource as new (
  config: BaseRequestConfig,
) => Pick<RequestDataSource<Client>, 'common'>) {
  constructor(config: ToolsyClientConfig) {
    super({
      ...ToolsyClientService.getDataSourceConfig(config),
      url: cfg.api.endpoints.session.default,
    });
  }

  me = {
    get: () => {
      return this.common<Client>({
        url: cfg.api.endpoints.session.me,
      });
    },
    update: (config: { data: SessionMeUpdateDto }) => {
      return this.common<Client>({
        ...config,
        method: HttpMethods.PUT,
        url: cfg.api.endpoints.session.me,
      });
    },
  };

  projects = {
    search: (config: { params?: SessionProjectsDto } = {}) => {
      return this.common<PaginationResponse<Project>>({
        ...config,
        url: cfg.api.endpoints.session.project,
      });
    },
  };
}
