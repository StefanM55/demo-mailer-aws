import { SQSEvent } from "aws-lambda";
import { sendEmail } from "../services/email.service";
import { logger } from "../utils/logger";

export const handler = async (event: SQSEvent) => {
  for (const record of event.Records) {
    try {
      // EventBridge wraps the published event detail in 'detail'
      const payload = JSON.parse(record.body);
      
      // Handle events either directly from EventBridge or unwrapped.
      // Usually direct SQS EventBridge subscriptions embed the data in 'detail'
      const detail = payload.detail || payload;
      const { toEmail, subject, message } = detail;

      if (!toEmail || !subject || !message) {
        throw new Error(`Missing details in record payload: ${JSON.stringify(detail)}`);
      }

      await sendEmail({ toEmail, subject, message });

    } catch (err) {
      logger.error("Failed to process record", record.messageId, err);
      // Let it throw so SQS retry logic kicks in, or handle if needed
      throw err;
    }
  }
};
