import { EmptyState, Button } from 'investment-tracker'

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width="48" height="48">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 14l4-4 3 3 5-6" />
  </svg>
)

export const Default = () => (
  <div style={{ maxWidth: 460 }}>
    <EmptyState
      title="No holdings yet"
      description="Add your first position to start tracking performance and returns."
    />
  </div>
)

export const WithAction = () => (
  <div style={{ maxWidth: 460 }}>
    <EmptyState
      icon={<ChartIcon />}
      title="Your watchlist is empty"
      description="Track tickers you're interested in to see live price movements here."
      action={<Button variant="primary">Add a ticker</Button>}
    />
  </div>
)
