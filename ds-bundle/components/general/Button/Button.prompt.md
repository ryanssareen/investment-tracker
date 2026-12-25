Button from investment-tracker. Use via `window.InvestmentTracker.Button` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ButtonProps {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

## Examples

### Variants

```jsx
() => (
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
    <Button variant="primary">Buy shares</Button>
    <Button variant="secondary">Add to watchlist</Button>
    <Button variant="danger">Sell all</Button>
    <Button variant="ghost">Cancel</Button>
  </div>
)
```

### Sizes

```jsx
() => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
)
```

### States

```jsx
() => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button isLoading>Placing order</Button>
    <Button disabled>Unavailable</Button>
    <Button variant="secondary" disabled>Locked</Button>
  </div>
)
```
