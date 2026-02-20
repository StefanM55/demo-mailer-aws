import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";
import { EmailRequest } from "../schemas/email.schema";
import { logger } from "../utils/logger";
import { Resource } from "sst";

const eb = new EventBridgeClient({});

export const publishEmailEvent = async (payload: EmailRequest) => {
  logger.info("Publishing email event to bus", payload);
  await eb.send(new PutEventsCommand({
    Entries: [{
      Source: "my.email.app",
      DetailType: "SendEmail",
      Detail: JSON.stringify(payload),
      EventBusName: Resource.EmailBus.name, 
    }]
  }));
};
