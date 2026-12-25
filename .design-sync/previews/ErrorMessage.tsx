import { ErrorMessage } from 'investment-tracker'

export const Default = () => (
  <div style={{ maxWidth: 420 }}>
    <ErrorMessage message="We couldn't load live prices. Showing your last synced values." />
  </div>
)

export const WithRetry = () => (
  <div style={{ maxWidth: 420 }}>
    <ErrorMessage
      title="Market data unavailable"
      message="The pricing service timed out. Check your connection and try again."
      onRetry={() => {}}
    />
  </div>
)
