---
sidebar_position: 2
---

# Describing the UI

Learn how React components describe what the UI should look like.

:::info Official docs
Mirrors [Describing the UI — react.dev](https://react.dev/learn/describing-the-ui).
:::

## Components

Components let you split UI into independent, reusable pieces. Each component encapsulates its own markup and logic.

## Passing Props

Props are read-only inputs to a component:

```jsx
function Avatar({ src, alt, size = 40 }) {
  return <img src={src} alt={alt} width={size} height={size} />;
}
```

## Conditional Rendering

```jsx
function StatusBadge({ isOnline }) {
  return <span>{isOnline ? 'Online' : 'Offline'}</span>;
}
```

## Rendering Lists

Use `map()` with a stable `key` prop:

```jsx
function TodoList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}
```

## Further Reading

- [Official: Your First Component](https://react.dev/learn/your-first-component)
- [Official: Passing Props](https://react.dev/learn/passing-props-to-a-component)
- [Adding Interactivity](/docs/react/learn/adding-interactivity)
