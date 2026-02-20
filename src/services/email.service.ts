import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { EmailRequest } from "../schemas/email.schema";
import { logger } from "../utils/logger";
import { Resource } from "sst";

const ses = new SESClient({});

export const sendEmail = async (payload: EmailRequest) => {
  const { toEmail, subject, message } = payload;
  
  logger.info(`Sending email to ${toEmail}...`);

  await ses.send(new SendEmailCommand({
    Destination: { ToAddresses: [toEmail] },
    Message: {
      Body: { Text: { Data: message } },
      Subject: { Data: subject },
    },
    Source: Resource.SenderEmail.value, // MUST be verified in AWS SES
  }));
  
  logger.info(`Email successfully sent to ${toEmail}`);
};
