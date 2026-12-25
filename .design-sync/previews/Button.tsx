import { Button } from 'investment-tracker'

export const Variants = () => (
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
    <Button variant="primary">Buy shares</Button>
    <Button variant="secondary">Add to watchlist</Button>
    <Button variant="danger">Sell all</Button>
    <Button variant="ghost">Cancel</Button>
  </div>
)

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
)

export const States = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button isLoading>Placing order</Button>
    <Button disabled>Unavailable</Button>
    <Button variant="secondary" disabled>Locked</Button>
  </div>
)
