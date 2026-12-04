
type SidebarProps = {
  activePage: string
  sidebarCollapsed: boolean
  openTaskCount: number
  onNavigate: (page: string) => void
  onToggleCollapsed: () => void
}

const navigation = [
  { icon: '⌂', label: 'Dashboard' },
  { icon: '◎', label: 'Patients' },
  { icon: '▦', label: 'Schedule' },
  { icon: '↗', label: 'Referrals' },
  { icon: '☷', label: 'Tasks' },
  { icon: '✳', label: 'Assistant' },
]

function Sidebar({
  activePage,
  sidebarCollapsed,
  openTaskCount,
  onNavigate,
  onToggleCollapsed,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="brand-name">VEGA</span>
        </div>

        <button
          className="sidebar-toggle"
          type="button"
          onClick={onToggleCollapsed}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? '›' : '‹'}
        </button>
      </div>

      <div
        className="practice-switcher"
        title="Northstar PT — Practice workspace"
      >
        <div className="practice-avatar">N</div>
        <div className="practice-info">
          <strong>Northstar PT</strong>
          <span>Practice workspace</span>
        </div>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            className={`nav-item ${activePage === item.label ? 'active' : ''}`}
            key={item.label}
            onClick={() => onNavigate(item.label)}
            type="button"
            title={sidebarCollapsed ? item.label : undefined}
            aria-label={item.label}
            style={{
              border: 0,
              background: 'transparent',
              width: '100%',
              textAlign: 'left',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
            {item.label === 'Tasks' && (
              <span className="nav-count">{openTaskCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="nav-label tools-label">MANAGE</div>

      <nav className="main-nav" aria-label="Management navigation">
        <button
          className={`nav-item ${activePage === 'Reports' ? 'active' : ''}`}
          onClick={() => onNavigate('Reports')}
          type="button"
          title={sidebarCollapsed ? 'Reports' : undefined}
          aria-label="Reports"
          style={{
            border: 0,
            background: 'transparent',
            width: '100%',
            textAlign: 'left',
            font: 'inherit',
            cursor: 'pointer',
          }}
        >
          <span className="nav-icon">▤</span>
          <span>Reports</span>
        </button>

        <button
          className={`nav-item ${activePage === 'Settings' ? 'active' : ''}`}
          onClick={() => onNavigate('Settings')}
          type="button"
          title={sidebarCollapsed ? 'Settings' : undefined}
          aria-label="Settings"
          style={{
            border: 0,
            background: 'transparent',
            width: '100%',
            textAlign: 'left',
            font: 'inherit',
            cursor: 'pointer',
          }}
        >
          <span className="nav-icon">⚙</span>
          <span>Settings</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">✳</div>
          <strong>Need a hand?</strong>
          <p>Find answers and make the most of VEGA.</p>
          <a href="#">
            Visit help center <span>↗</span>
          </a>
        </div>

        <div className="user-profile">
          <div className="user-avatar">JD</div>
          <div className="user-info">
            <strong>Jordan Davis</strong>
            <span>Practice manager</span>
          </div>
          <span className="profile-menu">···</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
