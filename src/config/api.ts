export const apiConfig = () => {
  return {
    endpoints: {
      session: {
        default: 'sessions',
        me: 'me',
        project: 'projects',
      },
      project: {
        default: 'projects',
        metric: 'metrics',
        counter: 'counters',
      },
      currency: {
        default: 'currencies',
      },
      product: {
        default: 'products',
        metric: 'metrics',
        copy: 'copy',
      },
      subscriptionPlan: {
        default: 'subscription-plans',
        paymentSystem: 'payment-systems',
        copy: 'copy',
      },
      subscriptionPlanCycle: {
        default: 'subscription-plan-cycles',
      },
      paymentSystem: {
        default: 'payment-systems',
        subscriptionPlan: 'subscription-plans',
        donate: 'donates',
        config: 'config',
        toggleRecurringCharge: 'toggle-recurring-charge',
      },
      automation: {
        default: 'automations',
        copy: 'copy',
      },
      billingPlan: {
        default: 'billing-plans',
        cancel: 'cancel',
        reschedule: 'reschedule',
      },
      billingPlanCycle: {
        default: 'billing-plan-cycles',
      },
      broadcast: {
        default: 'broadcasts',
        preview: 'preview',
        metric: 'metrics',
        audience: 'audience',
        copy: 'copy',
      },
      filter: {
        default: 'filters',
      },
      filterTarget: {
        default: 'filter-targets',
      },
      filterVisitTarget: {
        default: 'filter-visit-targets',
      },
      broadcastHistory: {
        default: 'broadcast-histories',
        cancel: 'cancel',
        preview: 'preview',
        reschedule: 'reschedule',
      },
      broadcastHistoryMetric: {
        default: 'broadcast-history-metrics',
      },
      broadcastHistoryNotification: {
        default: 'broadcast-history-notifications',
      },
      command: {
        default: 'commands',
      },
      apiKey: {
        default: 'api-keys',
        rotate: 'rotate',
      },
      apiEvent: {
        default: 'api-events',
      },
      apiRequest: {
        default: 'api-requests',
      },
      apiWebhook: {
        default: 'api-webhooks',
      },
      apiWebhookKey: {
        default: 'api-webhook-keys',
        rotate: 'rotate',
      },
      apiWebhookNotification: {
        default: 'api-webhook-notifications',
        retry: 'retry',
      },
      asset: {
        default: 'assets',
      },
      dialog: {
        default: 'dialogs',
        read: 'read',
      },
      dialogNotification: {
        default: 'dialog-notifications',
        preview: 'preview',
      },
      contentButton: {
        default: 'content-buttons',
        tag: 'tags',
      },
      contentButtonMetric: {
        default: 'content-button-metrics',
      },
      contentButtonInteraction: {
        default: 'content-button-interactions',
      },
      contentButtonAction: {
        default: 'content-button-actions',
        tag: 'tags',
      },
      donate: {
        default: 'donates',
        paymentSystem: 'payment-systems',
      },
      funnel: {
        default: 'funnels',
        metric: 'metrics',
        copy: 'copy',
        preview: 'preview',
      },
      invoice: {
        default: 'invoices',
        cancel: 'cancel',
        pay: 'pay',
        refund: 'refund',
        review: 'review',
      },
      marketingProgram: {
        default: 'marketing-programs',
      },
      notification: {
        default: 'notifications',
        copy: 'copy',
        preview: 'preview',
      },
      activity: {
        default: 'activities',
      },
      accessPolicy: {
        default: 'access-policies',
      },
      question: {
        default: 'questions',
        metric: 'metrics',
      },
      questionAnswer: {
        default: 'question-answers',
        review: 'review',
        preview: 'preview',
      },
      document: {
        default: 'documents',
      },
      field: {
        default: 'fields',
      },
      payment: {
        default: 'payments',
      },
      promoCode: {
        default: 'promo-codes',
        metric: 'metrics',
        subscriptionPlan: 'subscription-plans',
        copy: 'copy',
      },
      refund: {
        default: 'refunds',
      },
      subscription: {
        default: 'subscriptions',
        reschedule: 'reschedule',
      },
      tag: {
        default: 'tags',
      },
      folder: {
        default: 'folders',
      },
      link: {
        default: 'links',
        metric: 'metrics',
      },
      visit: {
        default: 'visits',
      },
      client: {
        default: 'clients',
      },
      space: {
        default: 'spaces',
      },
    },
  };
};
