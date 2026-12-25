import { Modal, Button, Input } from 'investment-tracker'

export const BuyOrder = () => (
  <Modal isOpen onClose={() => {}} title="Place buy order">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Input label="Shares of AAPL" defaultValue="25" />
      <div style={{ color: '#94a3b8', fontSize: 14 }}>
        Estimated cost <span style={{ color: '#f8fafc', fontWeight: 600 }}>$4,812.50</span>
      </div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Confirm purchase</Button>
      </div>
    </div>
  </Modal>
)
