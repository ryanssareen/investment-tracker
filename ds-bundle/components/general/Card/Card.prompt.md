Card from investment-tracker. Use via `window.InvestmentTracker.Card` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface CardProps {
  variant?: "default" | "bordered";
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
  <div style={{ maxWidth: 380 }}>
    <Card>
      <CardHeader>
        <CardTitle>Portfolio summary</CardTitle>
        <CardDescription>Updated moments ago</CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#f8fafc' }}>$48,219.55</div>
        <div style={{ color: '#34d399', marginTop: 4, fontSize: 14 }}>+$1,204.32 (2.56%) today</div>
      </CardContent>
    </Card>
  </div>
)
```

### Bordered

```jsx
() => (
  <div style={{ maxWidth: 380 }}>
    <Card variant="bordered">
      <CardHeader>
        <CardTitle>Cash balance</CardTitle>
        <CardDescription>Available to invest</CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#f8fafc' }}>$6,750.00</div>
      </CardContent>
    </Card>
  </div>
)
```

### StatGrid

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, maxWidth: 520 }}>
    <Card>
      <CardDescription>Day&apos;s gain</CardDescription>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#34d399', marginTop: 6 }}>+2.56%</div>
    </Card>
    <Card>
      <CardDescription>Total return</CardDescription>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#ef4444', marginTop: 6 }}>-0.84%</div>
    </Card>
  </div>
)
```
