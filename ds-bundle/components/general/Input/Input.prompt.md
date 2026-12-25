Input from investment-tracker. Use via `window.InvestmentTracker.Input` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface InputProps {
  label?: string;
  error?: string;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => (
  <div style={{ maxWidth: 360 }}>
    <Input label="Ticker symbol" placeholder="e.g. AAPL" defaultValue="NVDA" />
  </div>
)
```

### WithError

```jsx
() => (
  <div style={{ maxWidth: 360 }}>
    <Input
      label="Shares to buy"
      defaultValue="-5"
      error="Quantity must be a positive number"
    />
  </div>
)
```

### Disabled

```jsx
() => (
  <div style={{ maxWidth: 360 }}>
    <Input label="Account ID" defaultValue="ACME-04821" disabled />
  </div>
)
```
