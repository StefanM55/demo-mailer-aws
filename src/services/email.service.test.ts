import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { mockClient } from 'aws-sdk-client-mock';
import { sendEmail } from './email.service';

const sesMock = mockClient(SESClient);

vi.mock('sst', () => ({
  Resource: {
    SenderEmail: {
      value: 'sender@example.com',
    },
  },
}));

describe('email service', () => {
  beforeEach(() => {
    sesMock.reset();
  });

  it('should send email using SES', async () => {
    sesMock.on(SendEmailCommand).resolves({});

    const payload = {
      toEmail: 'test@example.com',
      subject: 'Hello',
      message: 'World',
    };

    await sendEmail(payload);

    const calls = sesMock.calls();
    expect(calls.length).toBe(1);

    const commandArgs = calls[0].args[0].input as any;
    expect(commandArgs.Destination.ToAddresses).toContain('test@example.com');
    expect(commandArgs.Message.Subject.Data).toBe('Hello');
    expect(commandArgs.Message.Body.Text.Data).toBe('World');
    expect(commandArgs.Source).toBe('sender@example.com');
  });
});
