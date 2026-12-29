cat > README.md <<'EOF'
# AgentGuard

![CI](https://github.com/squlzam/agentguard/actions/workflows/ci.yml/badge.svg)

AgentGuard is a demo project based on my MSc dissertation. It controls which tools an AI agent can call, and for how long.

## Why

AI agents need least privilege. If an agent gets tricked by prompt injection, AgentGuard limits the damage it can do.

## How it works

- Deny by default: an agent can only use tools it has been granted.
- Leases: a grant can expire after a set time.
- Every check returns one of four reasons: `granted`, `not granted`, `unknown agent` or `lease expired`.
- Every push runs tests, a dependency audit and CodeQL in GitHub Actions.

## Run it

```bash
npm install
npm run start:dev
```

## Try it

```bash
curl -X POST localhost:3000/check -H "Content-Type: application/json" \
  -d '{"agentId":"research-agent","tool":"web.search"}'
```

## Test it

```bash
npm test
```

## What's next

- Store leases in Redis so they survive a restart
- Add authentication to AgentGuard itself
- Keep an audit log of every decision
EOF
