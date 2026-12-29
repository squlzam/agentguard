import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CheckService } from './check.service';

describe('CheckService leases', () => {
  let service: CheckService;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-28T19:00:00Z'));
    service = new CheckService();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows a tool during its lease', () => {
    service.grant('temp-agent', 'files.read', 60_000);
    expect(service.check('temp-agent', 'files.read')).toEqual({
      allowed: true,
      reason: 'granted',
    });
  });

  it('denies a tool once its lease has expired', () => {
    service.grant('temp-agent', 'files.read', 60_000);
    vi.advanceTimersByTime(60_001);
    expect(service.check('temp-agent', 'files.read')).toEqual({
      allowed: false,
      reason: 'lease expired',
    });
  });

  it('still allows the tool just before the lease ends', () => {
    service.grant('temp-agent', 'files.read', 60_000);
    vi.advanceTimersByTime(59_999);
    expect(service.check('temp-agent', 'files.read').allowed).toBe(true);
  });

  it('an expired lease does not affect other tools', () => {
    service.grant('temp-agent', 'files.read', 60_000);
    service.grant('temp-agent', 'web.search', 120_000);
    vi.advanceTimersByTime(90_000);
    expect(service.check('temp-agent', 'files.read').reason).toBe('lease expired');
    expect(service.check('temp-agent', 'web.search').allowed).toBe(true);
  });

  it('rejects a lease length of zero', () => {
    expect(() => service.grant('temp-agent', 'files.read', 0)).toThrow();
  });
});