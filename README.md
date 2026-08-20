# contoso-monorepo

Lab repo for **Challenge 22 — Triggers and execution order**.

Four independent areas so **path filters** actually have something to filter:

```text
frontend/   Node UI logic + 5 tests
backend/    Node HTTP service + 3 tests
shared/     logger + retry helpers
infra/      main.bicep + modules/appservice.bicep
```

## Verify it works

```bash
cd backend  && npm test     # 3 pass
cd ../frontend && npm test  # 5 pass
az bicep build --file infra/main.bicep --stdout > /dev/null
```

No `npm install` needed — both use Node's built-in test runner, zero dependencies.

## What you write

`.github/workflows/` and `pipelines/` are empty. Challenge 22 has you build:
path filters, schedule triggers, pipeline-completion triggers, job dependencies, matrix, conditions,
and manual triggers. Filling those folders is the lab.

**Try this to prove a path filter works:** change one line in `frontend/src/format.js`, push, and
confirm the backend job is skipped.
