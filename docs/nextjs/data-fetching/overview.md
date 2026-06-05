---
sidebar_position: 1
---

# Data Fetching Overview

Next.js extends the native `fetch` API with caching and revalidation.

:::info Official docs
[Data Fetching — nextjs.org](https://nextjs.org/docs/app/building-your-application/data-fetching)
:::

## Server-Side Fetching

In Server Components, fetch directly:

```tsx
async function getData() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 },
  });
  return res.json();
}
```

## Caching Strategies

| Option | Behavior |
|--------|----------|
| Default | Cached indefinitely |
| `{ cache: 'no-store' }` | Always fresh |
| `{ next: { revalidate: N } }` | Revalidate every N seconds |

## Upstream Links

- [Fetching Data](https://nextjs.org/docs/app/building-your-application/data-fetching/fetching)
- [Caching and Revalidating](https://nextjs.org/docs/app/building-your-application/data-fetching/caching-and-revalidating)
