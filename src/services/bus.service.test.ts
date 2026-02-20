import { describe, it, expect, vi, beforeEach } from 'vitest';
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';
import { mockClient } from 'aws-sdk-client-mock';
import { publishEmailEvent } from './bus.service';

const ebMock = mockClient(EventBridgeClient);

vi.mock('sst', () => ({
  Resource: {
    EmailBus: {
      name: 'test-email-bus',
    },
  },
}));

describe('bus service', () => {
  beforeEach(() => {
    ebMock.reset();
  });

  it('should publish email event to eventbridge', async () => {
    ebMock.on(PutEventsCommand).resolves({});

    const payload = {
      toEmail: 'test@example.com',
      subject: 'Hello',
      message: 'World',
    };

    await publishEmailEvent(payload);

    const calls = ebMock.calls();
    expect(calls.length).toBe(1);

    const commandArgs = calls[0].args[0].input as any;
    expect(commandArgs.Entries[0].Source).toBe('my.email.app');
    expect(commandArgs.Entries[0].DetailType).toBe('SendEmail');
    expect(commandArgs.Entries[0].EventBusName).toBe('test-email-bus');
    expect(JSON.parse(commandArgs.Entries[0].Detail)).toEqual(payload);
  });
});
