# Demo Mailer

Demo Mailer is a serverless email delivery system built with [SST](https://sst.dev/) and AWS. It features a React frontend and an asynchronous event-driven backend for sending emails reliably.

## Project Architecture & AWS Services Used

The backend leverages an event-driven architecture to ensure high availability and reliability:

1. **Amazon API Gateway** (`EmailApi`): Receives HTTP POST requests from the web frontend.
2. **AWS Lambda (Producer)**: Validates the incoming request and publishes an event to the EventBus.
3. **Amazon EventBridge** (`EmailBus`): Routes the email event to the processing queue.
4. **Amazon SQS** (`EmailQueue`): Buffers email requests to handle traffic spikes and provide retry mechanisms.
5. **AWS Lambda (Worker)**: Consumes SQS messages and interacts with Amazon SES.
6. **Amazon SES (Simple Email Service)**: Sends out the actual emails.
7. **Amazon CloudFront & S3** (via SST StaticSite): Hosts and distributes the React frontend.

## Prerequisites

- Node.js installed (v18+ recommended)
- AWS credentials configured locally
- An email address verified in your AWS account's SES (Simple Email Service) console

## Required Secrets Setup

Before deploying or running the application locally, you **must** configure the `SenderEmail` secret. This email address will be used as the `Source` for the emails sent via Amazon SES, and it **must be verified** in your AWS SES console.

Run the following command to set the secret for your current stage (e.g., your local dev stage):

```bash
npx sst secret set SenderEmail your-verified-email@domain.com
```

*Note: If you deploy to a `production` stage, you will need to set this secret for the production stage as well:*
```bash
npx sst secret set SenderEmail your-verified-email@domain.com --stage production
```

## Developer Guide

### Installation

Clone the repository and install dependencies for both the infrastructure and the web app:

```bash
npm install
cd web && npm install && cd ..
```

### Local Development

Start the SST Live Lambda Development environment. This will spin up your AWS infrastructure and start the Vite development server for the React frontend simultaneously:

```bash
npx sst dev
```

The web app will be available locally (typically at `http://localhost:5173`).

### Project Structure

- `sst.config.ts`: The Infrastructure as Code (IaC) definition. Defines all AWS resources.
- `src/`: The backend functionality.
  - `src/handlers/`: Contains the AWS Lambda function entry points (`producer.ts` and `worker.ts`).
  - `src/services/`: Contains core business logic (`bus.service.ts` and `email.service.ts`).
  - `src/schemas/`: Contains validation schemas (e.g., Zod).
- `web/`: The React frontend application.
  - `web/src/hooks/useEmail.ts`: Custom hook managing form state and API interactions.
  - `web/src/App.tsx`: Main UI component.

### Running Tests

We use Vitest for unit testing backend services and handlers:

```bash
npm run test
# or
npx vitest run
```

## Deployment

To deploy the application to your AWS account (e.g., for production):

```bash
npx sst deploy --stage production
```
