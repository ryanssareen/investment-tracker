EmptyState from investment-tracker. Use via `window.InvestmentTracker.EmptyState` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}
```

## Examples

### Default

```jsx
() => (
  <div style={{ maxWidth: 460 }}>
    <EmptyState
      title="No holdings yet"
      description="Add your first position to start tracking performance and returns."
    />
  </div>
)
```

### WithAction

```jsx
() => (
  <div style={{ maxWidth: 460 }}>
    <EmptyState
      icon={<ChartIcon />}
      title="Your watchlist is empty"
      description="Track tickers you're interested in to see live price movements here."
      action={<Button variant="primary">Add a ticker</Button>}
    />
  </div>
)
```
