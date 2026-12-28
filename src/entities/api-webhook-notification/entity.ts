import { EntityEntity } from '../__entity/entity';
import { ApiWebhookNotification } from './type';
import { EntityDto } from '../type';
import { apiWebhookNotificationSchema } from './entity.schema';
import { DateBuilder } from '../__date';
import { EnumBuilder } from '../__enum';
import { NumberBuilder } from '../__number';
import { StringBuilder } from '../__string';

export class ApiWebhookNotificationEntity extends EntityEntity<ApiWebhookNotification> {
  constructor(entity?: Partial<ApiWebhookNotification>, entityDto: EntityDto = {}) {
    super(apiWebhookNotificationSchema, entity, entityDto);
  }

  getEnvironment() {
    return EnumBuilder.make(this.entity.environment);
  }

  getStatus() {
    return EnumBuilder.make(this.entity.status);
  }

  getSendError() {
    return EnumBuilder.make(this.entity.sendError);
  }

  getEventId() {
    return StringBuilder.make(this.entity.eventId);
  }

  getEventType() {
    return EnumBuilder.make(this.entity.eventType);
  }

  getWebhookId() {
    return StringBuilder.make(this.entity.webhookId);
  }

  getSource() {
    return EnumBuilder.make(this.entity.source);
  }

  getRetryCount() {
    return NumberBuilder.make(this.entity.retryCount);
  }

  getRetryLimit() {
    return NumberBuilder.make(this.entity.retryLimit);
  }

  getScheduledAt() {
    return DateBuilder.make(this.entity.scheduledAt, this.dto);
  }

  getMethod() {
    return StringBuilder.make(this.entity.method);
  }

  getUrl() {
    return StringBuilder.make(this.entity.url);
  }

  getBodyParams() {
    return StringBuilder.make(this.entity.bodyParams ?? '');
  }

  getResponseStatus() {
    return NumberBuilder.make(this.entity.responseStatus);
  }

  getResponseData() {
    return StringBuilder.make(this.entity.responseData ?? '');
  }

  getResponseDuration() {
    return NumberBuilder.make(this.entity.responseDuration);
  }
}
