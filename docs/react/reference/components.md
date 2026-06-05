---
sidebar_position: 3
---

# Components

Built-in React components for common UI patterns.

:::info Official docs
Full reference: [react.dev/reference/react/components](https://react.dev/reference/react/components)
:::

## `<Fragment>`

Group multiple elements without adding extra DOM nodes:

```jsx
<>
  <td>Cell 1</td>
  <td>Cell 2</td>
</>
```

## `<Suspense>`

Show a fallback while children load:

```jsx
<Suspense fallback={<Spinner />}>
  <LazyComponent />
</Suspense>
```

## `<StrictMode>`

Enables extra development checks and warnings.

## Upstream Links

- [Fragment](https://react.dev/reference/react/Fragment)
- [Suspense](https://react.dev/reference/react/Suspense)
- [StrictMode](https://react.dev/reference/react/StrictMode)
