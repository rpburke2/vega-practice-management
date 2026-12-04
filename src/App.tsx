
import { useState } from 'react'
import './App.css'

import AppShell from './app/AppShell'

import DashboardPage from './features/dashboard/DashboardPage'
import PatientsPage from './features/patients/PatientsPage'
import SchedulePage from './features/schedule/SchedulePage'
import ReferralsPage from './features/referrals/ReferralsPage'
import TasksPage from './features/tasks/TasksPage'
import AssistantPage from './features/assistant/AssistantPage'
import ComingSoonPage from './components/ui/ComingSoonPage'

import { initialTaskRecords } from './data/tasks'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [taskRecords, setTaskRecords] = useState(initialTaskRecords)

  const openTaskCount = taskRecords.filter(
    (task) => !task.completed
  ).length

  function renderPage() {
    switch (activePage) {
      case 'Dashboard':
        return (
          <DashboardPage
            onViewTasks={() => setActivePage('Tasks')}
            onExploreAssistant={() => setActivePage('Assistant')}
          />
        )

      case 'Patients':
        return <PatientsPage />

      case 'Schedule':
        return <SchedulePage />

      case 'Referrals':
        return <ReferralsPage />

      case 'Tasks':
        return (
          <TasksPage
            taskRecords={taskRecords}
            setTaskRecords={setTaskRecords}
          />
        )

      case 'Assistant':
        return (
          <AssistantPage
            taskRecords={taskRecords}
            onNavigate={setActivePage}
          />
        )

      default:
        return <ComingSoonPage page={activePage} />
    }
  }

  return (
    <AppShell
      activePage={activePage}
      openTaskCount={openTaskCount}
      onNavigate={setActivePage}
    >
      {renderPage()}
    </AppShell>
  )
}

export default App
