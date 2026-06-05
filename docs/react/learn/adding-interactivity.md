---
sidebar_position: 3
---

# Adding Interactivity

Events, state, and how React re-renders when data changes.

:::info Official docs
Mirrors [Adding Interactivity — react.dev](https://react.dev/learn/adding-interactivity).
:::

## Responding to Events

```jsx
function Counter() {
  function handleClick() {
    console.log('clicked');
  }
  return <button onClick={handleClick}>Click me</button>;
}
```

## State with useState

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

## State as a Snapshot

Each render has its own state snapshot. Calling `setState` schedules a re-render with the updated value.

## Further Reading

- [Official: Responding to Events](https://react.dev/learn/responding-to-events)
- [Official: State: A Component's Memory](https://react.dev/learn/state-a-components-memory)
- [Managing State](/docs/react/learn/managing-state)
