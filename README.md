# AgentGuard

(One line: what is it?)

## Why
(Why do AI agents need a gatekeeper? Mention least privilege and prompt injection limiting the damage.)

## How it works
(Deny by default, leases that expire, and the four reasons: granted, not granted, unknown agent, lease expired.)

## Run it
npm install
npm run start:dev

## Try it
curl -X POST localhost:3000/check -H "Content-Type: application/json" \
  -d '{"agentId":"research-agent","tool":"web.search"}'

## Test it
npm test

## What's next
(Pick 3 from the memorise card.)