---
sidebar_position: 2
---

# Utility Types

Built-in type helpers for common transformations.

:::info Official docs
[Utility Types — typescriptlang.org](https://www.typescriptlang.org/docs/handbook/utility-types.html)
:::

## Common Utilities

| Type | Purpose |
|------|---------|
| `Partial<T>` | All properties optional |
| `Required<T>` | All properties required |
| `Pick<T, K>` | Select subset of keys |
| `Omit<T, K>` | Exclude keys |
| `Record<K, V>` | Object with key type K and value type V |

## Example

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

type UserPreview = Pick<User, 'id' | 'name'>;
type UserUpdate = Partial<Omit<User, 'id'>>;
```

## Upstream Links

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
