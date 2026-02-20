import { APIGatewayProxyHandlerV2 } from "aws-lambda";
import { emailRequestSchema } from "../schemas/email.schema";
import { publishEmailEvent } from "../services/bus.service";
import { logger } from "../utils/logger";

export const handler: APIGatewayProxyHandlerV2 = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const parsed = emailRequestSchema.safeParse(body);

    if (!parsed.success) {
      return { 
        statusCode: 400, 
        body: JSON.stringify({ error: "Invalid input", details: parsed.error.issues }) 
      };
    }

    await publishEmailEvent(parsed.data);

    return { 
      statusCode: 200, 
      body: JSON.stringify({ status: "Event Published to Bus" }) 
    };
  } catch (err) {
    logger.error("Error in producer handler", err);
    return { statusCode: 500, body: JSON.stringify({ error: "Internal Server Error" }) };
  }
};
