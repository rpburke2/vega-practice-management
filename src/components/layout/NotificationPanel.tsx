
type NotificationPanelProps = {
  onClose: () => void
}

function NotificationPanel({ onClose }: NotificationPanelProps) {
  return (
    <div className="notification-panel">
      <div className="notification-panel-heading">
        <div>
          <h3>Notifications</h3>
          <p>You're all caught up on your latest activity.</p>
        </div>
        <button
          type="button"
          className="notification-close"
          onClick={onClose}
          aria-label="Close notifications"
        >
          ×
        </button>
      </div>

      <div className="notification-list">
        <div className="notification-item">
          <div className="notification-item-icon">↗</div>
          <div>
            <strong>New referral received</strong>
            <p>A new patient referral has been added to your directory.</p>
            <span>Today · 9:42 AM</span>
          </div>
        </div>

        <div className="notification-item">
          <div className="notification-item-icon">✓</div>
          <div>
            <strong>Task completed</strong>
            <p>Patient follow-up documentation was marked complete.</p>
            <span>Today · 8:30 AM</span>
          </div>
        </div>

        <div className="notification-item">
          <div className="notification-item-icon">▦</div>
          <div>
            <strong>Upcoming appointments</strong>
            <p>Your schedule is ready for today's patient visits.</p>
            <span>Yesterday</span>
          </div>
        </div>
      </div>

      <div className="notification-panel-footer">
        <span>Sample workspace notifications</span>
      </div>
    </div>
  )
}

export default NotificationPanel
