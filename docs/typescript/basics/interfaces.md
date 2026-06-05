---
sidebar_position: 2
---

# Interfaces

Interfaces describe the shape of objects and can be extended.

:::info Official docs
[Object Types — typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/objects.html)
:::

## Defining Interfaces

```typescript
interface User {
  id: number;
  name: string;
  email?: string; // optional
}

function greet(user: User) {
  return `Hello, ${user.name}`;
}
```

## Extending Interfaces

```typescript
interface Admin extends User {
  permissions: string[];
}
```

## Upstream Links

- [Interfaces vs Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)
