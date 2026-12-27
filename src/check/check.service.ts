import { Injectable } from '@nestjs/common';

export interface CheckResult {
  allowed: boolean;
  reason: 'granted' | 'not granted' | 'unknown agent';
}

@Injectable()
export class CheckService {
  // Which tools each AI agent is allowed to use (in memory for now)
  private readonly policies: Record<string, string[]> = {
    'research-agent': ['web.search', 'files.read'],
    'finance-agent': ['payments.read'],
  };

  check(agentId: string, tool: string): CheckResult {
    // your code here
    const policy = this.policies[agentId];
    if(!policy)
     return { allowed: false, reason: 'unknown agent' };
    else if(policy.includes(tool))
        return {allowed:true,reason: 'granted'}
    else
    return { allowed: false, reason: 'not granted' };
  }
}