---
sidebar_position: 1
---

# Server Components

React Server Components run on the server and send rendered output to the client.

:::info Official docs
[Server Components — nextjs.org](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
:::

## Default in App Router

Components in the App Router are Server Components by default. They can:

- Fetch data directly on the server
- Access backend resources securely
- Reduce client-side JavaScript bundle size

## Example

```tsx
// app/posts/page.tsx — Server Component by default
async function PostsPage() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());
  return (
    <ul>
      {posts.map((post) => <li key={post.id}>{post.title}</li>)}
    </ul>
  );
}
```

## Upstream Links

- [Composition Patterns](https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns)
- [Server and Client Composition](https://nextjs.org/docs/app/building-your-application/rendering/server-and-client-composition)
