import { Entity } from '../__entity/type';

export type ApiRequest = Entity & {
  method: ApiRequestMethods;
  url: string;
  status: number;
  duration: number;
  ip: string | null;
  urlParams?: string | null;
  queryParams?: string | null;
  bodyParams?: string | null;
  data?: string | null;
};

export enum ApiRequestMethods {
  GET = 'get',
  POST = 'post',
  PUT = 'put',
  PATCH = 'patch',
  DELETE = 'delete',
}
