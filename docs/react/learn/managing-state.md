---
sidebar_position: 4
---

# Managing State

Patterns for sharing and organizing state as applications grow.

:::info Official docs
Mirrors [Managing State — react.dev](https://react.dev/learn/managing-state).
:::

## When to Use Local State

Keep state as close as possible to where it's used. Lift state up only when multiple components need the same data.

## Sharing State Between Components

1. Move shared state to the closest common parent
2. Pass state down via props
3. Pass event handlers down to update state

## Reducer Pattern

For complex state logic, `useReducer` keeps updates predictable:

```jsx
function reducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    default: return state;
  }
}
```

## Context for Deep Trees

Use Context when many components need the same data without prop drilling — but don't overuse it.

## Further Reading

- [Official: Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [Official: Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
- [Escape Hatches](/docs/react/learn/escape-hatches)
