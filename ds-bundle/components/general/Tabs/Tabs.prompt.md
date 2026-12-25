Tabs from investment-tracker. Use via `window.InvestmentTracker.Tabs` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface TabsProps {
  defaultValue: string;
  children: React.ReactNode;
  className?: string;
}
```

## Examples

### Portfolio

```jsx
() => (
  <div style={{ maxWidth: 460 }}>
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="holdings">Holdings</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p style={{ color: '#cbd5e1', fontSize: 14 }}>
          Your portfolio is up <strong style={{ color: '#34d399' }}>2.56%</strong> today,
          led by gains in technology holdings.
        </p>
      </TabsContent>
      <TabsContent value="holdings">
        <p style={{ color: '#cbd5e1', fontSize: 14 }}>12 positions across 4 sectors.</p>
      </TabsContent>
      <TabsContent value="activity">
        <p style={{ color: '#cbd5e1', fontSize: 14 }}>3 trades executed this week.</p>
      </TabsContent>
    </Tabs>
  </div>
)
```
