

import { Injectable } from '@nestjs/common';

interface Grant {
  tool: string;
  expiresAt: number; // timestamp in milliseconds (Infinity = never expires)
}

export interface CheckResult {
  allowed: boolean;
  reason: 'granted' | 'not granted' | 'unknown agent' | 'lease expired';
}

@Injectable()
export class CheckService {
  private readonly policies: Record<string, Grant[]> = {
    'research-agent': [
      { tool: 'web.search', expiresAt: Infinity },
      { tool: 'files.read', expiresAt: Infinity },
    ],
    'finance-agent': [{ tool: 'payments.read', expiresAt: Infinity }],
  };

  grant(agentId: string, tool: string, ttlMs: number): void {
  
    if(ttlMs<=0)
    {
       throw Error('ttl must be positive')
    }   
    if(!this.policies[agentId])
    {
        this.policies[agentId] = [];
    }
        this.policies[agentId].push({tool:tool,expiresAt:Date.now()+ttlMs})
    // your code:
    // 1. if ttlMs is 0 or less, throw new Error('ttl must be positive')
    // 2. if this agent has no list yet, create an empty one
    // 3. push { tool, expiresAt: Date.now() + ttlMs }
  }

  check(agentId: string, tool: string): CheckResult {
      const policy = this.policies[agentId];
     if(!policy)
      {
        return { allowed: false, reason: 'unknown agent'}
      }
     const g = policy.find((g) => g.tool === tool); 
      if(!g)
      {
        return { allowed: false, reason: 'not granted'}
      }
      else if(Date.now()>=g.expiresAt)
      {
         return { allowed: false, reason: 'lease expired'}
      }
      else{
         return { allowed: true, reason: 'granted'} 
      }

    // your code:
    // 1. no list for this agent  -> 'unknown agent'
    // 2. find the grant for this tool -> none found -> 'not granted'
    // 3. Date.now() >= grant.expiresAt -> 'lease expired'
    // 4. otherwise -> 'granted'
  }
}