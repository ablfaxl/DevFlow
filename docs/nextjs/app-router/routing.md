---
sidebar_position: 1
---

# Routing

File-system based routing in the App Router.

:::info Official docs
[Defining Routes — nextjs.org](https://nextjs.org/docs/app/building-your-application/routing/defining-routes)
:::

## File Conventions

| File | Purpose |
|------|---------|
| `page.tsx` | Route UI |
| `layout.tsx` | Shared layout wrapper |
| `loading.tsx` | Loading UI (Suspense boundary) |
| `error.tsx` | Error boundary |
| `route.ts` | API route handler |

## Nested Routes

```
app/
  layout.tsx
  page.tsx
  blog/
    layout.tsx
    page.tsx
    [slug]/
      page.tsx
```

## Dynamic Segments

```tsx
// app/blog/[slug]/page.tsx
export default function Post({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>;
}
```

## Upstream Links

- [Layouts and Pages](https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts)
- [Dynamic Routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
