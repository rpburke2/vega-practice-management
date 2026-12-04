
import NotificationPanel from './NotificationPanel'

type TopbarProps = {
  activePage: string
  showNotifications: boolean
  hasUnreadNotifications: boolean
  onToggleNotifications: () => void
  onCloseNotifications: () => void
}

function Topbar({
  activePage,
  showNotifications,
  hasUnreadNotifications,
  onToggleNotifications,
  onCloseNotifications,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>{activePage}</strong>
      </div>

      <div className="topbar-actions">
        <span className="today-label">Wednesday, December 2</span>

        <div className="notification-container">
          <button
            className="icon-button"
            type="button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={onToggleNotifications}
          >
            ♧
            {hasUnreadNotifications && <i />}
          </button>

          {showNotifications && (
            <NotificationPanel onClose={onCloseNotifications} />
          )}
        </div>

        <div className="topbar-avatar">JD</div>
      </div>
    </header>
  )
}

export default Topbar
