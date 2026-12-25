Loading from investment-tracker. Use via `window.InvestmentTracker.Loading` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface LoadingProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}
```

## Examples

### Sizes

```jsx
() => (
  <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
    <Loading size="sm" />
    <Loading size="md" />
  </div>
)
```

## Related

`LoadingScreen`
