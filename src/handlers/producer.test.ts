import { describe, it, expect, vi, beforeEach } from 'vitest';
import { handler } from './producer';
import { publishEmailEvent } from '../services/bus.service';
import { APIGatewayProxyEventV2 } from 'aws-lambda';

vi.mock('../services/bus.service', () => ({
  publishEmailEvent: vi.fn(),
}));

describe('producer handler', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return 400 for invalid input', async () => {
    const event = {
      body: JSON.stringify({}),
    } as APIGatewayProxyEventV2;

    const result = await handler(event, {} as any, {} as any) as any;
    expect(result.statusCode).toBe(400);
    expect(JSON.parse(result.body).error).toBe('Invalid input');
  });

  it('should return 200 and publish event for valid input', async () => {
    const validData = {
      toEmail: 'test@example.com',
      subject: 'Hello',
      message: 'World',
    };
    const event = {
      body: JSON.stringify(validData),
    } as APIGatewayProxyEventV2;

    const result = await handler(event, {} as any, {} as any) as any;
    expect(result.statusCode).toBe(200);
    expect(publishEmailEvent).toHaveBeenCalledWith(validData);
  });
});
