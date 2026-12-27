import { CheckService } from './check.service';

describe('CheckService', () => {
  let service: CheckService;

  beforeEach(() => {
    service = new CheckService();
  });

  it('allows a tool the agent has been granted', () => {
    expect(service.check('research-agent', 'web.search')).toEqual({
      allowed: true,
      reason: 'granted',
    });
  });

  it('denies a tool the agent has not been granted', () => {
    expect(service.check('research-agent', 'payments.send')).toEqual({
      allowed: false,
      reason: 'not granted',
    });
  });

  it('denies an unknown agent (deny by default)', () => {
    expect(service.check('mystery-agent', 'web.search')).toEqual({
      allowed: false,
      reason: 'unknown agent',
    });
  });

  it('matches tool names exactly, with no partial matches', () => {
    expect(service.check('research-agent', 'web').allowed).toBe(false);
    expect(service.check('research-agent', 'web.search.admin').allowed).toBe(false);
  });
});