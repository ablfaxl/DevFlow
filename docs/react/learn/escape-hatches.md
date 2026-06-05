---
sidebar_position: 5
---

# Escape Hatches

Refs, effects, and other tools for stepping outside React's pure rendering model.

:::info Official docs
Mirrors [Escape Hatches — react.dev](https://react.dev/learn/escape-hatches).
:::

## Referencing Values with Refs

```jsx
import { useRef } from 'react';

function Stopwatch() {
  const intervalRef = useRef(null);
  // refs persist across renders without triggering re-renders
}
```

## Synchronizing with Effects

```jsx
import { useEffect } from 'react';

function ChatRoom({ roomId }) {
  useEffect(() => {
    const connection = connect(roomId);
    return () => connection.disconnect();
  }, [roomId]);
}
```

## When to Use Effects

Effects are for synchronizing with external systems — not for transforming data for rendering.

## Further Reading

- [Official: Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs)
- [Official: Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
- [Hooks Reference](/docs/react/reference/hooks)
