/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "demo",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      providers: { aws: { region: "eu-north-1" } },
    };
  },
  async run() {
    const senderEmail = new sst.Secret("SenderEmail");
    // 1. Create the SQS Queue (to receive events)
    const queue = new sst.aws.Queue("EmailQueue");

    // 2. Create the EventBridge Bus
    const bus = new sst.aws.Bus("EmailBus");

    // 3. Link Bus -> SQS (EventBridge sends events to the Queue)
    bus.subscribeQueue("EmailSubscription", queue);

    // 4. Create the API to trigger the Producer Lambda
    const api = new sst.aws.ApiGatewayV2("EmailApi");
    api.route("POST /send", {
      handler: "src/handlers/producer.handler",
      link: [bus], // Allows Lambda to talk to the Bus
    });

    // 5. Create the Consumer Lambda (Worker) to process the Queue
    queue.subscribe({
      handler: "src/handlers/worker.handler",
      link: [senderEmail],
      permissions: [
        {
          actions: ["ses:SendEmail", "ses:SendRawEmail"],
          resources: ["*"], // In production, restrict this to your verified identity ARN
        },
      ],
    });

    // 6. Web Frontend
    const web = new sst.aws.StaticSite("Web", {
      path: "web",
      build: {
        command: "npm run build",
        output: "dist",
      },
      environment: {
        VITE_API_URL: api.url,
      },
    });

    return {
      apiUrl: api.url,
      webUrl: web.url,
    };
  },
});
