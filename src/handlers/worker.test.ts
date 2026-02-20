import { describe, it, expect, vi, beforeEach } from 'vitest';
import { handler } from './worker';
import { SESClient, SendEmailCommand, SendEmailCommandInput } from '@aws-sdk/client-ses';
import { mockClient } from 'aws-sdk-client-mock';

const sesMock = mockClient(SESClient);

vi.mock('sst', () => ({
  Resource: {
    SenderEmail: {
      value: 'placeholder@example.com',
    },
  },
}));

describe('worker handler', () => {
  beforeEach(() => {
    sesMock.reset();
  });

  it('should process SQS records and send email', async () => {
    const mockEvent = {
      Records: [
        {
          messageId: '123',
          body: JSON.stringify({
            detail: {
              toEmail: 'test@example.com',
              subject: 'Test Subject',
              message: 'Test Message'
            }
          })
        }
      ]
    } as any;

    sesMock.on(SendEmailCommand).resolves({});

    await handler(mockEvent);

    const calls = sesMock.calls();
    expect(calls.length).toBe(1);
    
    // Check that standard properties were sent to the SES client 
    const commandArgs = calls[0].args[0].input as SendEmailCommandInput;
    expect(commandArgs.Destination?.ToAddresses).toContain('test@example.com');
    expect(commandArgs.Message?.Subject?.Data).toBe('Test Subject');
    expect(commandArgs.Message?.Body?.Text?.Data).toBe('Test Message');
    expect(commandArgs.Source).toBe('placeholder@example.com');
  });
});
