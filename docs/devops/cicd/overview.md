---
sidebar_position: 1
---

# CI/CD Overview

Continuous Integration and Continuous Deployment automate testing and releasing software.

:::info Official docs
[GitHub Actions — docs.github.com](https://docs.github.com/en/actions)
:::

## Pipeline Stages

1. **Build** — compile/package the application
2. **Test** — run unit, integration, and e2e tests
3. **Deploy** — push to staging/production

## GitHub Actions Example

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test
```

## Upstream Links

- [Workflow syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)

## Related

- [Docker](/docs/devops/containers/docker)
