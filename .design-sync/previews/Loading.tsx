import { Loading } from 'investment-tracker'

// NOTE: size="lg" is intentionally omitted — the source component styles the
// lg ring with a non-existent `border-3` Tailwind class, so it renders with no
// visible border. sm and md are the sizes that render correctly today.
export const Sizes = () => (
  <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
    <Loading size="sm" />
    <Loading size="md" />
  </div>
)
