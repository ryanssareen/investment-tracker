ErrorMessage from investment-tracker. Use via `window.InvestmentTracker.ErrorMessage` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}
```

## Examples

### Default

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <ErrorMessage message="We couldn't load live prices. Showing your last synced values." />
  </div>
)
```

### WithRetry

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <ErrorMessage
      title="Market data unavailable"
      message="The pricing service timed out. Check your connection and try again."
      onRetry={() => {}}
    />
  </div>
)
```
