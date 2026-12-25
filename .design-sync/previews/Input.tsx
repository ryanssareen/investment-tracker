import { Input } from 'investment-tracker'

export const Default = () => (
  <div style={{ maxWidth: 360 }}>
    <Input label="Ticker symbol" placeholder="e.g. AAPL" defaultValue="NVDA" />
  </div>
)

export const WithError = () => (
  <div style={{ maxWidth: 360 }}>
    <Input
      label="Shares to buy"
      defaultValue="-5"
      error="Quantity must be a positive number"
    />
  </div>
)

export const Disabled = () => (
  <div style={{ maxWidth: 360 }}>
    <Input label="Account ID" defaultValue="ACME-04821" disabled />
  </div>
)
