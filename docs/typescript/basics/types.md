---
sidebar_position: 1
---

# Basic Types

TypeScript adds static types to JavaScript values.

:::info Official docs
[Everyday Types — typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
:::

## Primitive Types

```typescript
let name: string = 'DevFlow';
let count: number = 42;
let active: boolean = true;
```

## Arrays and Objects

```typescript
let tags: string[] = ['react', 'nextjs'];
let user: { name: string; age: number } = { name: 'Ali', age: 30 };
```

## Type Inference

TypeScript infers types when you don't annotate:

```typescript
const message = 'hello'; // inferred as string
```

## Upstream Links

- [The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [Type Inference](https://www.typescriptlang.org/docs/handbook/type-inference.html)
