---
sidebar_position: 2
---

# Client Components

Interactive components that run in the browser.

:::info Official docs
[Client Components — nextjs.org](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
:::

## When You Need `'use client'`

Add the directive at the top of a file when the component uses:

- State (`useState`, `useReducer`)
- Effects (`useEffect`)
- Browser-only APIs (`window`, `localStorage`)
- Event listeners

```tsx
'use client';

import { useState } from 'react';

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>{liked ? '❤️' : '🤍'}</button>;
}
```

## Upstream Links

- [use client directive](https://nextjs.org/docs/app/api-reference/directives/use-client)
