
import { useState, type ReactNode } from 'react'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'

type AppShellProps = {
  activePage: string
  openTaskCount: number
  onNavigate: (page: string) => void
  children: ReactNode
}

function AppShell({
  activePage,
  openTaskCount,
  onNavigate,
  children,
}: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <div
      className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
    >
      <Sidebar
        activePage={activePage}
        sidebarCollapsed={sidebarCollapsed}
        openTaskCount={openTaskCount}
        onNavigate={onNavigate}
        onToggleCollapsed={() =>
          setSidebarCollapsed((current) => !current)
        }
      />

      <main className="main-content">
        <Topbar
          activePage={activePage}
          showNotifications={showNotifications}
          hasUnreadNotifications={true}
          onToggleNotifications={() =>
            setShowNotifications((current) => !current)
          }
          onCloseNotifications={() => setShowNotifications(false)}
        />

        {children}
      </main>
    </div>
  )
}

export default AppShell
