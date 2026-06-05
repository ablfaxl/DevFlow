---
sidebar_position: 2
---

# Layouts

Shared UI that wraps pages and persists across navigation.

:::info Official docs
[Pages and Layouts — nextjs.org](https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts)
:::

## Root Layout

Required in `app/layout.tsx` — wraps the entire application:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

## Nested Layouts

Layouts in subdirectories wrap only their segment's pages. State in layouts is preserved during client-side navigation.

## Upstream Links

- [Route Groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups)
- [Parallel Routes](https://nextjs.org/docs/app/building-your-application/routing/parallel-routes)
