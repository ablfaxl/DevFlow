---
sidebar_position: 1
---

# Generics

Generics create reusable components that work with multiple types.

:::info Official docs
[Generics — typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/generics.html)
:::

## Generic Functions

```typescript
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const n = first([1, 2, 3]);    // number | undefined
const s = first(['a', 'b']);   // string | undefined
```

## Generic Constraints

```typescript
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
```

## Upstream Links

- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
