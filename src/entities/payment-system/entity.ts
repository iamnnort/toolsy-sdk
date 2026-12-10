import { EntityEntity } from '../__entity/entity';
import { PaymentSystem } from './type';
import { EntityDto } from '../type';
import { paymentSystemSchema } from './entity.schema';
import { StringBuilder } from '../__string';
import { NumberBuilder } from '../__number';
import { EnumBuilder } from '../__enum';
import { ContentBuilder } from '../content';
import { CurrencyBuilder } from '../currency';

export class PaymentSystemEntity extends EntityEntity<PaymentSystem> {
  constructor(entity?: Partial<PaymentSystem>, entityDto: EntityDto = {}) {
    super(paymentSystemSchema, entity, entityDto);
  }

  getName() {
    return StringBuilder.make(this.entity.name);
  }

  getProvider() {
    return EnumBuilder.make(this.entity.provider);
  }

  getTaxation() {
    return EnumBuilder.make(this.entity.taxation);
  }

  getVat() {
    return EnumBuilder.make(this.entity.vat);
  }

  getPriority() {
    return NumberBuilder.make(this.entity.priority);
  }

  getProviderSuccessUrl() {
    return StringBuilder.make(this.entity.providerSuccessUrl);
  }

  getProviderFailUrl() {
    return StringBuilder.make(this.entity.providerFailUrl);
  }

  hasProviderRecurringMethodFilter() {
    return this.entity.providerHasRecurringMethodFilter;
  }

  getProviderTokenParameters() {
    return this.entity.providerTokenParameters.map((_) => StringBuilder.make(_));
  }

  getCryptoNetwork() {
    return EnumBuilder.make(this.entity.cryptoNetwork);
  }

  getTarget() {
    return EnumBuilder.make(this.entity.target);
  }

  hasRecurringCharge() {
    return this.entity.hasRecurringCharge;
  }

  getProjectId() {
    return this.entity.project?.id;
  }

  getContentId() {
    return this.entity.content?.id;
  }

  getContent() {
    return ContentBuilder.make(this.entity.content, this.dto);
  }

  getRequestReceiptContentId() {
    return this.entity.requestReceiptContent?.id;
  }

  getRequestReceiptContent() {
    return ContentBuilder.make(this.entity.requestReceiptContent, this.dto);
  }

  getSubmitReceiptContentId() {
    return this.entity.submitReceiptContent?.id;
  }

  getSubmitReceiptContent() {
    return ContentBuilder.make(this.entity.submitReceiptContent, this.dto);
  }

  getCurrencyId() {
    return this.entity.currency?.id;
  }

  getCurrency() {
    return CurrencyBuilder.make(this.entity.currency ?? undefined, this.dto);
  }
}
