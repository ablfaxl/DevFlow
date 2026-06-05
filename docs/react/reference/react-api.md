---
sidebar_position: 1
---

# React API Overview

The React API is organized around components, hooks, and built-in utilities.

:::info Official docs
Full reference: [react.dev/reference/react](https://react.dev/reference/react)
:::

## Core Exports

| Export | Purpose |
|--------|---------|
| `createElement` | Low-level element creation |
| `Component` | Class component base |
| `Fragment` | Group elements without extra DOM nodes |
| `StrictMode` | Development-time checks |
| `Suspense` | Declarative loading boundaries |

## React 19 Highlights

- Improved Server Components integration
- Actions and form handling with `useActionState`
- Document metadata support in components
- Ref as a prop (no more `forwardRef` in many cases)

## Sections

- [Hooks](/docs/react/reference/hooks) — `useState`, `useEffect`, and more
- [Components](/docs/react/reference/components) — `<Fragment>`, `<Suspense>`, etc.
- [Built-in APIs](/docs/react/reference/apis) — `cache`, `memo`, `lazy`

## Upstream Links

- [react — API Reference](https://react.dev/reference/react)
- [react-dom — API Reference](https://react.dev/reference/react-dom)
