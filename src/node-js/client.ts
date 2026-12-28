import { ToolsyClientConfig } from './types';
import {
  ActivityDataSource,
  ApiKeyDataSource,
  ApiEventDataSource,
  ApiRequestDataSource,
  ApiWebhookDataSource,
  ApiWebhookKeyDataSource,
  ApiWebhookNotificationDataSource,
  AssetDataSource,
  AutomationDataSource,
  BillingPlanDataSource,
  BillingPlanCycleDataSource,
  BroadcastDataSource,
  BroadcastHistoryDataSource,
  BroadcastHistoryMetricDataSource,
  BroadcastHistoryNotificationDataSource,
  ClientDataSource,
  CommandDataSource,
  ContentButtonActionDataSource,
  ContentButtonDataSource,
  ContentButtonMetricDataSource,
  ContentButtonInteractionDataSource,
  FilterDataSource,
  FilterTargetDataSource,
  FilterVisitTargetDataSource,
  CurrencyDataSource,
  DialogDataSource,
  DialogNotificationDataSource,
  DonateDataSource,
  FunnelDataSource,
  InvoiceDataSource,
  MarketingProgramDataSource,
  AccessPolicyDataSource,
  QuestionDataSource,
  QuestionAnswerDataSource,
  DocumentDataSource,
  FieldDataSource,
  NotificationDataSource,
  PaymentDataSource,
  PaymentSystemDataSource,
  ProductDataSource,
  ProjectDataSource,
  PromoCodeDataSource,
  RefundDataSource,
  SessionDataSource,
  SpaceDataSource,
  SubscriptionDataSource,
  SubscriptionPlanDataSource,
  SubscriptionPlanCycleDataSource,
  TagDataSource,
  FolderDataSource,
  LinkDataSource,
  VisitDataSource,
} from './data-sources';

export class ToolsyClient {
  activity: ActivityDataSource;
  apiKey: ApiKeyDataSource;
  apiEvent: ApiEventDataSource;
  apiRequest: ApiRequestDataSource;
  apiWebhook: ApiWebhookDataSource;
  apiWebhookKey: ApiWebhookKeyDataSource;
  apiWebhookNotification: ApiWebhookNotificationDataSource;
  asset: AssetDataSource;

  automation: AutomationDataSource;

  billingPlan: BillingPlanDataSource;
  billingPlanCycle: BillingPlanCycleDataSource;

  broadcast: BroadcastDataSource;

  broadcastHistory: BroadcastHistoryDataSource;
  broadcastHistoryMetric: BroadcastHistoryMetricDataSource;
  broadcastHistoryNotification: BroadcastHistoryNotificationDataSource;

  client: ClientDataSource;

  command: CommandDataSource;

  contentButton: ContentButtonDataSource;
  contentButtonMetric: ContentButtonMetricDataSource;
  contentButtonInteraction: ContentButtonInteractionDataSource;
  filter: FilterDataSource;
  filterTarget: FilterTargetDataSource;
  filterVisitTarget: FilterVisitTargetDataSource;

  contentButtonAction: ContentButtonActionDataSource;

  currency: CurrencyDataSource;

  dialog: DialogDataSource;

  dialogNotification: DialogNotificationDataSource;

  donate: DonateDataSource;

  funnel: FunnelDataSource;

  invoice: InvoiceDataSource;

  marketingProgram: MarketingProgramDataSource;

  notification: NotificationDataSource;

  accessPolicy: AccessPolicyDataSource;

  question: QuestionDataSource;

  questionAnswer: QuestionAnswerDataSource;

  document: DocumentDataSource;
  field: FieldDataSource;

  payment: PaymentDataSource;

  paymentSystem: PaymentSystemDataSource;

  product: ProductDataSource;

  project: ProjectDataSource;

  promoCode: PromoCodeDataSource;

  refund: RefundDataSource;

  session: SessionDataSource;

  space: SpaceDataSource;

  subscription: SubscriptionDataSource;

  subscriptionPlan: SubscriptionPlanDataSource;

  subscriptionPlanCycle: SubscriptionPlanCycleDataSource;

  tag: TagDataSource;

  folder: FolderDataSource;

  link: LinkDataSource;

  visit: VisitDataSource;

  constructor(config: ToolsyClientConfig) {
    this.activity = new ActivityDataSource(config);
    this.apiKey = new ApiKeyDataSource(config);
    this.apiEvent = new ApiEventDataSource(config);
    this.apiRequest = new ApiRequestDataSource(config);
    this.apiWebhook = new ApiWebhookDataSource(config);
    this.apiWebhookKey = new ApiWebhookKeyDataSource(config);
    this.apiWebhookNotification = new ApiWebhookNotificationDataSource(config);
    this.asset = new AssetDataSource(config);
    this.automation = new AutomationDataSource(config);
    this.billingPlan = new BillingPlanDataSource(config);
    this.billingPlanCycle = new BillingPlanCycleDataSource(config);
    this.broadcast = new BroadcastDataSource(config);
    this.broadcastHistory = new BroadcastHistoryDataSource(config);
    this.broadcastHistoryMetric = new BroadcastHistoryMetricDataSource(config);
    this.broadcastHistoryNotification = new BroadcastHistoryNotificationDataSource(config);
    this.client = new ClientDataSource(config);
    this.command = new CommandDataSource(config);
    this.contentButton = new ContentButtonDataSource(config);
    this.contentButtonMetric = new ContentButtonMetricDataSource(config);
    this.contentButtonInteraction = new ContentButtonInteractionDataSource(config);
    this.filter = new FilterDataSource(config);
    this.filterTarget = new FilterTargetDataSource(config);
    this.filterVisitTarget = new FilterVisitTargetDataSource(config);
    this.contentButtonAction = new ContentButtonActionDataSource(config);
    this.currency = new CurrencyDataSource(config);
    this.dialog = new DialogDataSource(config);
    this.dialogNotification = new DialogNotificationDataSource(config);
    this.donate = new DonateDataSource(config);
    this.funnel = new FunnelDataSource(config);
    this.invoice = new InvoiceDataSource(config);
    this.marketingProgram = new MarketingProgramDataSource(config);
    this.notification = new NotificationDataSource(config);
    this.accessPolicy = new AccessPolicyDataSource(config);
    this.question = new QuestionDataSource(config);
    this.questionAnswer = new QuestionAnswerDataSource(config);
    this.document = new DocumentDataSource(config);
    this.field = new FieldDataSource(config);
    this.payment = new PaymentDataSource(config);
    this.paymentSystem = new PaymentSystemDataSource(config);
    this.product = new ProductDataSource(config);
    this.project = new ProjectDataSource(config);
    this.promoCode = new PromoCodeDataSource(config);
    this.refund = new RefundDataSource(config);
    this.session = new SessionDataSource(config);
    this.space = new SpaceDataSource(config);
    this.subscription = new SubscriptionDataSource(config);
    this.subscriptionPlan = new SubscriptionPlanDataSource(config);
    this.subscriptionPlanCycle = new SubscriptionPlanCycleDataSource(config);
    this.tag = new TagDataSource(config);
    this.folder = new FolderDataSource(config);
    this.link = new LinkDataSource(config);
    this.visit = new VisitDataSource(config);
  }
}
