
import { useState, type Dispatch, type SetStateAction } from 'react'
import './App.css'

const navigation = [
  { icon: '⌂', label: 'Dashboard' },
  { icon: '◎', label: 'Patients' },
  { icon: '▦', label: 'Schedule' },
  { icon: '↗', label: 'Referrals' },
  { icon: '☷', label: 'Tasks' },
  { icon: '✳', label: 'Assistant' },
]

const tasks = [
  {
    title: 'Review new patient intake',
    detail: 'Sarah Mitchell · New patient',
    due: 'Today',
    priority: 'High',
  },
  {
    title: 'Follow up on referral',
    detail: 'Dr. James Carter · Referral',
    due: 'Today',
    priority: 'Normal',
  },
  {
    title: 'Confirm appointment details',
    detail: 'Michael Brooks · Scheduling',
    due: 'Tomorrow',
    priority: 'Normal',
  },
]

const appointments = [
  { time: '9:00 AM', name: 'Olivia Bennett', type: 'Initial evaluation', color: 'sage' },
  { time: '10:30 AM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue' },
  { time: '11:15 AM', name: 'Emma Davis', type: 'Follow-up visit', color: 'peach' },
  { time: '1:00 PM', name: 'Liam Anderson', type: 'Progress check', color: 'sage' },
]

type PhysicianRecord = {
  id: string
  name: string
  specialty: string
}

const physicianDirectory: PhysicianRecord[] = [
  {
    id: 'PHY-001',
    name: 'Dr. James Carter',
    specialty: 'Family Medicine',
  },
  {
    id: 'PHY-002',
    name: 'Dr. Melissa Grant',
    specialty: 'Orthopedics',
  },
  {
    id: 'PHY-003',
    name: 'Dr. Priya Shah',
    specialty: 'Sports Medicine',
  },
  {
    id: 'PHY-004',
    name: 'Dr. Daniel Kim',
    specialty: 'Neurology',
  },
]

type PatientRecord = {
  id: string
  name: string
  email: string
  phone: string
  lastVisit: string
  status: 'Active' | 'Inactive'
  assignedPhysician: string
}

const initialPatientRecords: PatientRecord[] = [
  {
    id: 'PT-1048',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '(555) 204-1182',
    lastVisit: 'Dec 1, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. James Carter',
  },
  {
    id: 'PT-1047',
    name: 'Michael Brooks',
    email: 'michael.brooks@example.com',
    phone: '(555) 204-1183',
    lastVisit: 'Nov 30, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Melissa Grant',
  },
  {
    id: 'PT-1046',
    name: 'Olivia Bennett',
    email: 'olivia.bennett@example.com',
    phone: '(555) 204-1184',
    lastVisit: 'Nov 28, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Priya Shah',
  },
  {
    id: 'PT-1045',
    name: 'Noah Williams',
    email: 'noah.williams@example.com',
    phone: '(555) 204-1185',
    lastVisit: 'Nov 26, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. James Carter',
  },
  {
    id: 'PT-1044',
    name: 'Emma Davis',
    email: 'emma.davis@example.com',
    phone: '(555) 204-1186',
    lastVisit: 'Nov 24, 2026',
    status: 'Inactive',
    assignedPhysician: 'Dr. Daniel Kim',
  },
  {
    id: 'PT-1043',
    name: 'Liam Anderson',
    email: 'liam.anderson@example.com',
    phone: '(555) 204-1187',
    lastVisit: 'Nov 21, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Melissa Grant',
  },
]

type ReferralRecord = {
  id: string
  patient: string
  provider: string
  practice: string
  received: string
  source: string
  status: 'New' | 'Under Review' | 'Ready to Schedule' | 'Scheduled' | 'Closed'
}

const referralRecords: ReferralRecord[] = [
  {
    id: 'RF-2081',
    patient: 'Ava Thompson',
    provider: 'Dr. James Carter',
    practice: 'Northstar Family Medicine',
    received: 'Dec 2, 2026',
    source: 'Physician',
    status: 'New',
  },
  {
    id: 'RF-2080',
    patient: 'Ethan Parker',
    provider: 'Dr. Melissa Grant',
    practice: 'Milford Orthopedics',
    received: 'Dec 2, 2026',
    source: 'Physician',
    status: 'Under Review',
  },
  {
    id: 'RF-2079',
    patient: 'Isabella Reed',
    provider: 'Dr. James Carter',
    practice: 'Northstar Family Medicine',
    received: 'Dec 1, 2026',
    source: 'Physician',
    status: 'Ready to Schedule',
  },
  {
    id: 'RF-2078',
    patient: 'Mason Cooper',
    provider: 'Taylor Brooks, NP',
    practice: 'Lakeside Primary Care',
    received: 'Dec 1, 2026',
    source: 'Provider',
    status: 'Scheduled',
  },
  {
    id: 'RF-2077',
    patient: 'Charlotte Hayes',
    provider: 'Dr. Priya Shah',
    practice: 'Oakview Medical Group',
    received: 'Nov 30, 2026',
    source: 'Physician',
    status: 'Under Review',
  },
  {
    id: 'RF-2076',
    patient: 'Lucas Bennett',
    provider: 'Self-referred',
    practice: 'Direct inquiry',
    received: 'Nov 29, 2026',
    source: 'Self-referral',
    status: 'Closed',
  },
  {
    id: 'RF-2075',
    patient: 'Amelia Foster',
    provider: 'Dr. Melissa Grant',
    practice: 'Milford Orthopedics',
    received: 'Nov 28, 2026',
    source: 'Physician',
    status: 'Ready to Schedule',
  },
  {
    id: 'RF-2074',
    patient: 'Benjamin Ross',
    provider: 'Morgan Lee, PA-C',
    practice: 'Lakeside Primary Care',
    received: 'Nov 27, 2026',
    source: 'Provider',
    status: 'Scheduled',
  },
]


function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [taskRecords, setTaskRecords] = useState(initialTaskRecords)
  const [patientRecords, setPatientRecords] = useState(initialPatientRecords)
  const [referralRecordsState, setReferralRecordsState] =
    useState<ReferralRecord[]>(referralRecords)
  const [showNewPatientForm, setShowNewPatientForm] = useState(false)
  const [showNewReferralForm, setShowNewReferralForm] = useState(false)
  const [selectedPatient, setSelectedPatient] =
    useState<PatientRecord | null>(null)

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true)

  const openTaskCount = taskRecords.filter(
    (task) => !task.completed,
  ).length

  function handleAddPatient(
    patient: Omit<PatientRecord, 'id' | 'lastVisit' | 'status'>,
  ) {
    const highestId = patientRecords.reduce((highest, current) => {
      const number = Number(current.id.replace('PT-', ''))
      return Math.max(highest, number)
    }, 0)

    const newPatient: PatientRecord = {
      ...patient,
      id: `PT-${highestId + 1}`,
      lastVisit: 'Not yet visited',
      status: 'Active',
    }

    setPatientRecords((current) => [newPatient, ...current])
    setShowNewPatientForm(false)
  }

  function handleAddReferral(
    referral: Omit<ReferralRecord, 'id' | 'status'>,
  ) {
    const highestId = referralRecordsState.reduce((highest, current) => {
      const number = Number(current.id.replace('RF-', ''))
      return Math.max(highest, number)
    }, 0)

    const newReferral: ReferralRecord = {
      ...referral,
      id: `RF-${highestId + 1}`,
      status: 'New',
    }

    setReferralRecordsState((current) => [newReferral, ...current])
    setShowNewReferralForm(false)
  }

  function handleViewPatientProfile(patientId: string) {
    const patient = patientRecords.find(
      (record) => record.id === patientId,
    )

    if (!patient) return

    setSelectedPatient(patient)
    setActivePage('Patient Profile')
  }

  function handleToggleNotifications() {
    setShowNotifications((current) => !current)
    setHasUnreadNotifications(false)
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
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
            onClick={() => setSidebarCollapsed((current) => !current)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? '›' : '‹'}
          </button>
        </div>

        <div className="practice-switcher" title="Northstar PT — Practice workspace">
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
              onClick={() => setActivePage(item.label)}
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
            onClick={() => setActivePage('Reports')}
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
            onClick={() => setActivePage('Settings')}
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

      <main className="main-content">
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
                onClick={handleToggleNotifications}
              >
                ♧
                {hasUnreadNotifications && <i />}
              </button>

              {showNotifications && (
                <div className="notification-panel">
                  <div className="notification-panel-heading">
                    <div>
                      <h3>Notifications</h3>
                      <p>You're all caught up on your latest activity.</p>
                    </div>
                    <button
                      type="button"
                      className="notification-close"
                      onClick={() => setShowNotifications(false)}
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
              )}
            </div>

            <div className="topbar-avatar">JD</div>
          </div>
        </header>

        {activePage === 'Dashboard' ? (
          <DashboardPage
            onViewTasks={() => setActivePage('Tasks')}
            onExploreAssistant={() => setActivePage('Assistant')}
            onNewPatient={() => setShowNewPatientForm(true)}
          />
        ) : activePage === 'Patients' ? (
          <PatientsPage
            patientRecords={patientRecords}
            onNewPatient={() => setShowNewPatientForm(true)}
            onViewPatientProfile={handleViewPatientProfile}
          />
        ) : activePage === 'Schedule' ? (
          <SchedulePage
            patientRecords={patientRecords}
            onViewPatientProfile={handleViewPatientProfile}
          />
        ) : activePage === 'Patient Profile' && selectedPatient ? (
          <PatientProfilePage
            patient={selectedPatient}
            onBack={() => setActivePage('Patients')}
          />
        ) : activePage === 'Referrals' ? (
          <ReferralsPage
            referralRecords={referralRecordsState}
            onNewReferral={() => setShowNewReferralForm(true)}
          />
        ) : activePage === 'Tasks' ? (
          <TasksPage
            taskRecords={taskRecords}
            setTaskRecords={setTaskRecords}
          />
        ) : activePage === 'Assistant' ? (
          <AssistantPage
            taskRecords={taskRecords}
            patientRecords={patientRecords}
            onNavigate={setActivePage}
          />
        ) : activePage === 'Reports' ? (
          <ReportsPage
            taskRecords={taskRecords}
            patientRecords={patientRecords}
          />
        ) : activePage === 'Settings' ? (
          <SettingsPage />
        ) : null}
      </main>

      {showNewPatientForm && (
        <NewPatientForm
          onSave={handleAddPatient}
          onCancel={() => setShowNewPatientForm(false)}
        />
      )}

      {showNewReferralForm && (
        <NewReferralForm
          onSave={handleAddReferral}
          onCancel={() => setShowNewReferralForm(false)}
        />
      )}
    </div>
  )
}


function PatientProfilePage({
  patient,
  onBack,
}: {
  patient: PatientRecord
  onBack: () => void
}) {
  return (
    <div className="dashboard patient-profile-page">
      <section className="welcome-row">
        <div>
          <button className="profile-back-button" type="button" onClick={onBack}>
            ← Back to patients
          </button>
          <div className="eyebrow">PATIENT MANAGEMENT</div>
          <h1>{patient.name}</h1>
          <p>{patient.id} · {patient.status} patient</p>
        </div>
      </section>

      <section className="patient-profile-overview">
        <article className="panel patient-profile-card">
          <div className="patient-profile-avatar">
            {patient.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
          </div>

          <div>
            <h2>{patient.name}</h2>
            <span className={`patient-status ${patient.status.toLowerCase()}`}>
              {patient.status}
            </span>
          </div>
        </article>

        <article className="panel patient-profile-card">
          <div className="eyebrow">CONTACT INFORMATION</div>
          <div className="patient-profile-detail">
            <span>Email</span>
            <strong>{patient.email || 'Not provided'}</strong>
          </div>
          <div className="patient-profile-detail">
            <span>Phone</span>
            <strong>{patient.phone || 'Not provided'}</strong>
          </div>
        </article>

        <article className="panel patient-profile-card">
          <div className="eyebrow">PRACTICE INFORMATION</div>
          <div className="patient-profile-detail">
            <span>Patient ID</span>
            <strong>{patient.id}</strong>
          </div>
          <div className="patient-profile-detail">
            <span>Assigned physician</span>
            <strong>{patient.assignedPhysician}</strong>
          </div>
          <div className="patient-profile-detail">
            <span>Last visit</span>
            <strong>{patient.lastVisit}</strong>
          </div>
        </article>
      </section>

      <section className="panel patient-profile-placeholder">
        <div className="eyebrow">PATIENT OVERVIEW</div>
        <h2>Patient activity</h2>
        <p>
          Appointment history, administrative notes, and other patient
          information will be organized here.
        </p>
        <span>Additional profile features coming next.</span>
      </section>
    </div>
  )
}

function DashboardPage({
  onViewTasks,
  onExploreAssistant,
  onNewPatient,
}: {
  onViewTasks: () => void
  onExploreAssistant: () => void
  onNewPatient: () => void
}) {
  return (
    <div className="dashboard">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">YOUR PRACTICE AT A GLANCE</div>
          <h1>Good morning, Jordan <span>✳</span></h1>
          <p>Here's what's happening at your practice today.</p>
        </div>
        <button
          className="primary-button"
          type="button"
          onClick={onNewPatient}
        >
          ＋ <span>New patient</span>
        </button>
      </section>

      <section className="metrics-grid" aria-label="Practice overview">
        <article className="metric-card">
          <div className="metric-top">
            <span>Active patients</span>
            <span className="metric-icon teal">◎</span>
          </div>
          <div className="metric-value">248</div>
          <div className="metric-foot">
            <span className="positive">↑ 8.2%</span>
            <span>vs. last month</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>Appointments today</span>
            <span className="metric-icon blue">▦</span>
          </div>
          <div className="metric-value">18</div>
          <div className="metric-foot">
            <span>4 remaining</span>
            <span> on today's schedule</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>New referrals</span>
            <span className="metric-icon amber">↗</span>
          </div>
          <div className="metric-value">12</div>
          <div className="metric-foot">
            <span className="positive">↑ 3</span>
            <span> this week</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>Schedule filled</span>
            <span className="metric-icon purple">◷</span>
          </div>
          <div className="metric-value">
            86<span className="metric-percent">%</span>
          </div>
          <div className="metric-foot">
            <span>Looking good</span>
            <span className="progress-track"><span /></span>
          </div>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel appointments-panel">
          <div className="panel-heading">
            <div>
              <h2>Today's schedule</h2>
              <p>A look at what's coming up.</p>
            </div>
            <a href="#">View schedule <span>→</span></a>
          </div>

          <div className="schedule-date">
            <span>WED</span>
            <strong>02</strong>
            <span>DECEMBER 2026</span>
          </div>

          <div className="appointment-list">
            {appointments.map((appointment) => (
              <div className="appointment" key={appointment.name}>
                <span className="appointment-time">{appointment.time}</span>
                <span className={`appointment-dot ${appointment.color}`} />
                <div className="appointment-details">
                  <strong>{appointment.name}</strong>
                  <span>{appointment.type}</span>
                </div>
                <span className="appointment-arrow">↗</span>
              </div>
            ))}
          </div>

          <div className="schedule-footer">
            Showing 4 of 18 appointments <a href="#">See all</a>
          </div>
        </article>

        <article className="panel tasks-panel">
          <div className="panel-heading">
            <div>
              <h2>Tasks to focus on</h2>
              <p>A few things need your attention.</p>
            </div>
            <button
              className="tasks-view-link"
              type="button"
              onClick={onViewTasks}
            >
              All tasks <span>→</span>
            </button>
          </div>

          <div className="task-summary">
            <strong>4 open tasks</strong>
            <span>1 high priority</span>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-item" key={task.title}>
                <button
                  className="task-checkbox"
                  aria-label={`Mark ${task.title} complete`}
                />
                <div className="task-details">
                  <strong>{task.title}</strong>
                  <span>{task.detail}</span>
                </div>
                <div className="task-meta">
                  <span className={task.priority === 'High' ? 'priority-high' : 'priority-normal'}>
                    {task.priority}
                  </span>
                  <span>{task.due}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            className="secondary-button"
            type="button"
            onClick={onViewTasks}
          >
            ＋ View task workspace
          </button>
        </article>
      </section>

      <section className="bottom-grid">
        <article className="panel referrals-panel">
          <div className="panel-heading">
            <div>
              <h2>Referral activity</h2>
              <p>Keep new opportunities moving.</p>
            </div>
            <a href="#">View referrals <span>→</span></a>
          </div>

          <div className="referral-stats">
            <div><strong>12</strong><span>New this week</span></div>
            <div><strong>7</strong><span>Awaiting review</span></div>
            <div><strong>5</strong><span>Ready to schedule</span></div>
          </div>

          <div className="referral-bar">
            <span />
            <span />
            <span />
          </div>
        </article>

        <article className="assistant-card">
          <div className="assistant-symbol">✳</div>
          <div className="assistant-copy">
            <span className="eyebrow">A LITTLE HELP FROM VEGA</span>
            <h2>Your day, a little more organized.</h2>
            <p>
              Get a quick summary of your practice activity and see what may
              need attention.
            </p>
            <button
              className="assistant-button"
              type="button"
              onClick={onExploreAssistant}
            >
              Explore VEGA Assistant <span>→</span>
            </button>
          </div>
          <div className="assistant-decoration">✳</div>
        </article>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}


function PatientsPage({
  patientRecords,
  onNewPatient,
  onViewPatientProfile,
}: {
  patientRecords: PatientRecord[]
  onNewPatient: () => void
  onViewPatientProfile: (patientId: string) => void
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [physicianFilter, setPhysicianFilter] = useState('All')

  const filteredPatients = patientRecords.filter((patient) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      patient.name.toLowerCase().includes(search) ||
      patient.id.toLowerCase().includes(search) ||
      patient.email.toLowerCase().includes(search) ||
      patient.assignedPhysician.toLowerCase().includes(search)

    const matchesPhysician =
      physicianFilter === 'All' ||
      patient.assignedPhysician === physicianFilter

    return matchesSearch && matchesPhysician
  })

  return (
    <div className="dashboard patient-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PATIENT MANAGEMENT</div>
          <h1>Patients</h1>
          <p>Manage your patient directory and contact information.</p>
        </div>
        <button className="primary-button" type="button" onClick={onNewPatient}>
          ＋ <span>New patient</span>
        </button>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Patient directory</h2>
            <p>{filteredPatients.length} patients in this view</p>
          </div>
        </div>

        <div className="patient-directory-controls">
          <div className="patient-search">
            <input
              type="search"
              placeholder="Search by patient, ID, email, or physician..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search patients"
            />
          </div>

          <div className="patient-physician-filter">
            <label htmlFor="patient-physician-filter">Assigned physician</label>
            <select
              id="patient-physician-filter"
              value={physicianFilter}
              onChange={(event) => setPhysicianFilter(event.target.value)}
            >
              <option value="All">All physicians</option>
              {physicianDirectory.map((physician) => (
                <option key={physician.id} value={physician.name}>
                  {physician.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Patient ID</th>
                <th>Assigned physician</th>
                <th>Phone</th>
                <th>Last visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <button
                      className="patient-name-button"
                      type="button"
                      onClick={() => onViewPatientProfile(patient.id)}
                    >
                      {patient.name}
                    </button>
                    <div className="patient-email">{patient.email}</div>
                  </td>
                  <td>{patient.id}</td>
                  <td>{patient.assignedPhysician}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.lastVisit}</td>
                  <td>
                    <span className={`patient-status ${patient.status.toLowerCase()}`}>
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPatients.length === 0 && (
            <div className="patient-empty">
              No patients match your search or selected physician.
            </div>
          )}
        </div>

        <div className="patient-table-footer">
          Showing {filteredPatients.length} of {patientRecords.length} patients
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}



type ReferralsPageProps = {
  referralRecords: ReferralRecord[]
  onNewReferral: () => void
}

function ReferralsPage({
  referralRecords,
  onNewReferral,
}: ReferralsPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const referralStatuses = [
    'All',
    'New',
    'Under Review',
    'Ready to Schedule',
    'Scheduled',
    'Closed',
  ]

  const filteredReferrals = referralRecords.filter((referral) => {
    const search = searchTerm.toLowerCase()
    const matchesSearch =
      referral.patient.toLowerCase().includes(search) ||
      referral.provider.toLowerCase().includes(search) ||
      referral.practice.toLowerCase().includes(search) ||
      referral.id.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' || referral.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const countByStatus = (status: string) =>
    referralRecords.filter((referral) => referral.status === status).length

  return (
    <div className="dashboard referrals-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">INTAKE & REFERRAL MANAGEMENT</div>
          <h1>Referrals</h1>
          <p>Track incoming referrals and keep every new opportunity moving.</p>
        </div>
        <button
          className="primary-button"
          type="button"
          onClick={onNewReferral}
        >
          ＋ <span>New referral</span>
        </button>
      </section>

      <section className="referral-summary" aria-label="Referral overview">
        <article className="referral-summary-card">
          <span className="referral-summary-icon teal">↗</span>
          <div>
            <strong>{referralRecords.length}</strong>
            <span>Total referrals</span>
          </div>
        </article>
        <article className="referral-summary-card">
          <span className="referral-summary-icon amber">✳</span>
          <div>
            <strong>{countByStatus('New')}</strong>
            <span>New referrals</span>
          </div>
        </article>
        <article className="referral-summary-card">
          <span className="referral-summary-icon blue">◷</span>
          <div>
            <strong>{countByStatus('Under Review')}</strong>
            <span>Awaiting review</span>
          </div>
        </article>
        <article className="referral-summary-card">
          <span className="referral-summary-icon sage">✓</span>
          <div>
            <strong>{countByStatus('Ready to Schedule')}</strong>
            <span>Ready to schedule</span>
          </div>
        </article>
      </section>

      <section className="panel referral-directory-panel">
        <div className="panel-heading">
          <div>
            <h2>Referral pipeline</h2>
            <p>{filteredReferrals.length} referrals in this view</p>
          </div>
          <span className="referral-demo-label">SAMPLE DATA</span>
        </div>

        <div className="referral-controls">
          <div className="referral-search">
            <input
              type="search"
              placeholder="Search patient, provider, practice, or ID..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search referrals"
            />
          </div>

          <div className="referral-filter">
            <label htmlFor="referral-status-filter">Status</label>
            <select
              id="referral-status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              {referralStatuses.map((status) => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All statuses' : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="referral-table-wrapper">
          <table className="referral-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Referring provider</th>
                <th>Date received</th>
                <th>Source</th>
                <th>Status</th>
                <th>Referral ID</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.map((referral) => (
                <tr key={referral.id}>
                  <td>
                    <div className="referral-patient-name">{referral.patient}</div>
                    <div className="referral-practice">{referral.practice}</div>
                  </td>
                  <td>{referral.provider}</td>
                  <td>{referral.received}</td>
                  <td>{referral.source}</td>
                  <td>
                    <span
                      className={`referral-status ${referral.status
                        .toLowerCase()
                        .replaceAll(' ', '-')}`}
                    >
                      {referral.status}
                    </span>
                  </td>
                  <td className="referral-id">{referral.id}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredReferrals.length === 0 && (
            <div className="referral-empty">
              No referrals match your search or selected status.
            </div>
          )}
        </div>

        <div className="referral-table-footer">
          Showing {filteredReferrals.length} of {referralRecords.length} sample referrals
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}

type NewReferralFormProps = {
  onSave: (referral: Omit<ReferralRecord, 'id' | 'status'>) => void
  onCancel: () => void
}

function NewReferralForm({ onSave, onCancel }: NewReferralFormProps) {
  const [patient, setPatient] = useState('')
  const [provider, setProvider] = useState('')
  const [practice, setPractice] = useState('')
  const [received, setReceived] = useState('2026-12-03')
  const [source, setSource] = useState('Physician')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const [year, month, day] = received.split('-').map(Number)
    const formattedDate = new Date(year, month - 1, day).toLocaleDateString(
      'en-US',
      {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      },
    )

    onSave({
      patient: patient.trim(),
      provider: provider.trim(),
      practice: practice.trim(),
      received: formattedDate,
      source,
    })
  }

  return (
    <div className="referral-modal-overlay" onMouseDown={onCancel}>
      <section
        className="referral-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-referral-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="referral-modal-heading">
          <div>
            <div className="eyebrow">INTAKE MANAGEMENT</div>
            <h2 id="new-referral-title">New referral</h2>
            <p>Add an incoming referral to your practice pipeline.</p>
          </div>

          <button
            className="referral-modal-close"
            type="button"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="referral-form-fields">
            <label className="referral-form-field">
              <span>Patient name</span>
              <input
                type="text"
                value={patient}
                onChange={(event) => setPatient(event.target.value)}
                placeholder="Enter patient name"
                required
                autoFocus
              />
            </label>

            <label className="referral-form-field">
              <span>Referring provider</span>
              <input
                type="text"
                value={provider}
                onChange={(event) => setProvider(event.target.value)}
                placeholder="e.g. Dr. James Carter"
                required
              />
            </label>

            <label className="referral-form-field">
              <span>Referring practice</span>
              <input
                type="text"
                value={practice}
                onChange={(event) => setPractice(event.target.value)}
                placeholder="Enter practice or organization"
                required
              />
            </label>

            <div className="referral-form-row">
              <label className="referral-form-field">
                <span>Date received</span>
                <input
                  type="date"
                  value={received}
                  onChange={(event) => setReceived(event.target.value)}
                  required
                />
              </label>

              <label className="referral-form-field">
                <span>Referral source</span>
                <select
                  value={source}
                  onChange={(event) => setSource(event.target.value)}
                >
                  <option value="Physician">Physician</option>
                  <option value="Provider">Provider</option>
                  <option value="Self-referral">Self-referral</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>
          </div>

          <p className="referral-form-note">
            New referrals are added with a status of New. You can track their
            progress in the referral pipeline.
          </p>

          <div className="referral-form-actions">
            <button
              className="secondary-button"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button className="primary-button" type="submit">
              Add referral
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}






function SchedulePage({
  patientRecords,
  onViewPatientProfile,
}: {
  patientRecords: PatientRecord[]
  onViewPatientProfile: (patientId: string) => void
}) {
  type AppointmentRecord = {
    id: string
    patientId?: string
    date: string
    time: string
    name: string
    type: string
    color: 'sage' | 'blue' | 'peach' | 'amber'
    duration: string
    physician: string
  }

  type PositionedAppointment = AppointmentRecord & {
    startMinutes: number
    endMinutes: number
    lane: number
    laneCount: number
  }

  const initialAppointments: AppointmentRecord[] = [
    { id: 'APT-1001', patientId: 'PT-1048', date: '2026-11-30', time: '9:00 AM', name: 'Sarah Mitchell', type: 'Initial evaluation', color: 'sage', duration: '60 min', physician: 'Dr. James Carter' },
    { id: 'APT-1002', patientId: 'PT-1047', date: '2026-11-30', time: '10:30 AM', name: 'Michael Brooks', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. Melissa Grant' },
    { id: 'APT-1003', patientId: 'PT-1046', date: '2026-11-30', time: '1:00 PM', name: 'Olivia Bennett', type: 'Progress check', color: 'peach', duration: '45 min', physician: 'Dr. Priya Shah' },
    { id: 'APT-1004', patientId: 'PT-1045', date: '2026-12-01', time: '9:30 AM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. James Carter' },
    { id: 'APT-1005', patientId: 'PT-1044', date: '2026-12-01', time: '11:00 AM', name: 'Emma Davis', type: 'Initial evaluation', color: 'sage', duration: '60 min', physician: 'Dr. Daniel Kim' },
    { id: 'APT-1006', patientId: 'PT-1043', date: '2026-12-01', time: '2:00 PM', name: 'Liam Anderson', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. Melissa Grant' },
    { id: 'APT-1007', patientId: 'PT-1046', date: '2026-12-02', time: '9:00 AM', name: 'Olivia Bennett', type: 'Initial evaluation', color: 'sage', duration: '60 min', physician: 'Dr. Priya Shah' },
    { id: 'APT-1008', patientId: 'PT-1045', date: '2026-12-02', time: '10:30 AM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. James Carter' },
    { id: 'APT-1009', patientId: 'PT-1044', date: '2026-12-02', time: '11:15 AM', name: 'Emma Davis', type: 'Follow-up visit', color: 'peach', duration: '30 min', physician: 'Dr. Daniel Kim' },
    { id: 'APT-1010', patientId: 'PT-1043', date: '2026-12-02', time: '1:00 PM', name: 'Liam Anderson', type: 'Progress check', color: 'sage', duration: '45 min', physician: 'Dr. Melissa Grant' },
    { id: 'APT-1011', patientId: 'PT-1048', date: '2026-12-03', time: '9:30 AM', name: 'Sarah Mitchell', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. James Carter' },
    { id: 'APT-1012', patientId: 'PT-1047', date: '2026-12-03', time: '11:00 AM', name: 'Michael Brooks', type: 'Progress check', color: 'peach', duration: '45 min', physician: 'Dr. Melissa Grant' },
    { id: 'APT-1013', patientId: 'PT-1045', date: '2026-12-03', time: '2:30 PM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. Priya Shah' },
    { id: 'APT-1014', patientId: 'PT-1044', date: '2026-12-04', time: '10:00 AM', name: 'Emma Davis', type: 'Follow-up visit', color: 'blue', duration: '30 min', physician: 'Dr. Daniel Kim' },
    { id: 'APT-1015', patientId: 'PT-1046', date: '2026-12-04', time: '1:30 PM', name: 'Olivia Bennett', type: 'Progress check', color: 'peach', duration: '45 min', physician: 'Dr. Priya Shah' },
  ]

  const openingHour = 9
  const closingHour = 17
  const minutesPerDay = (closingHour - openingHour) * 60
  const pixelsPerMinute = 1.5
  const dayHeight = minutesPerDay * pixelsPerMinute
  const slotMinutes = 15

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(initialAppointments)
  const [weekStart, setWeekStart] = useState(new Date(2026, 10, 30))
  const [showNewAppointmentForm, setShowNewAppointmentForm] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRecord | null>(null)
  const [appointmentBeingEdited, setAppointmentBeingEdited] = useState<string | null>(null)
  const [appointmentToCancel, setAppointmentToCancel] = useState<AppointmentRecord | null>(null)

  const [patientName, setPatientName] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('2026-12-03')
  const [appointmentTime, setAppointmentTime] = useState('09:00')
  const [appointmentType, setAppointmentType] = useState('Initial evaluation')
  const [appointmentDuration, setAppointmentDuration] = useState('60 min')
  const [appointmentPhysician, setAppointmentPhysician] = useState(
    physicianDirectory[0]?.name || '',
  )
  const [physicianFilter, setPhysicianFilter] = useState('All')

  const weekDays = Array.from({ length: 5 }, (_, index) => {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + index)
    return date
  })

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const formatWeekRange = () => {
    const first = weekDays[0]
    const last = weekDays[4]
    const firstMonth = first.toLocaleDateString('en-US', { month: 'short' })
    const lastMonth = last.toLocaleDateString('en-US', { month: 'short' })

    return first.getMonth() === last.getMonth()
      ? `${firstMonth} ${first.getDate()} – ${last.getDate()}, ${last.getFullYear()}`
      : `${firstMonth} ${first.getDate()} – ${lastMonth} ${last.getDate()}, ${last.getFullYear()}`
  }

  const changeWeek = (amount: number) => {
    setWeekStart((current) => {
      const next = new Date(current)
      next.setDate(current.getDate() + amount * 7)
      return next
    })
  }

  const goToToday = () => setWeekStart(new Date(2026, 10, 30))

  const timeToMinutes = (time: string) => {
    const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
    if (!match) return 0

    let hours = Number(match[1])
    const minutes = Number(match[2])
    const period = match[3].toUpperCase()

    if (period === 'PM' && hours !== 12) hours += 12
    if (period === 'AM' && hours === 12) hours = 0

    return hours * 60 + minutes
  }

  const formatInputTime = (totalMinutes: number) => {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
  }

  const formatDisplayTime = (totalMinutes: number) => {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const period = hours >= 12 ? 'PM' : 'AM'
    const displayHour = hours % 12 || 12
    return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`
  }

  const getDurationMinutes = (duration: string) =>
    Number.parseInt(duration, 10) || 60

  const getPhysicianColor = (physician: string) => {
    switch (physician) {
      case 'Dr. James Carter':
        return 'blue'
      case 'Dr. Melissa Grant':
        return 'amber'
      case 'Dr. Priya Shah':
        return 'sage'
      case 'Dr. Daniel Kim':
        return 'peach'
      default:
        return 'blue'
    }
  }

  const getPatientId = (name: string) =>
    patientRecords.find(
      (patient) => patient.name.trim().toLowerCase() === name.trim().toLowerCase(),
    )?.id

  const getAppointmentsForDay = (dateKey: string) =>
    appointments.filter((appointment) => {
      const matchesDate = appointment.date === dateKey
      const matchesPhysician =
        physicianFilter === 'All' || appointment.physician === physicianFilter
      return matchesDate && matchesPhysician
    })

  const getPositionedAppointments = (
    dayAppointments: AppointmentRecord[],
  ): PositionedAppointment[] => {
    const sorted = [...dayAppointments]
      .map((appointment) => {
        const startMinutes = timeToMinutes(appointment.time)
        return {
          ...appointment,
          startMinutes,
          endMinutes: startMinutes + getDurationMinutes(appointment.duration),
        }
      })
      .sort((a, b) => a.startMinutes - b.startMinutes)

    const laneEndTimes: number[] = []

    const positioned = sorted.map((appointment) => {
      let lane = laneEndTimes.findIndex(
        (endTime) => endTime <= appointment.startMinutes,
      )

      if (lane === -1) {
        lane = laneEndTimes.length
        laneEndTimes.push(appointment.endMinutes)
      } else {
        laneEndTimes[lane] = appointment.endMinutes
      }

      return { ...appointment, lane, laneCount: 0 }
    })

    const laneCount = Math.max(laneEndTimes.length, 1)

    return positioned.map((appointment) => ({
      ...appointment,
      laneCount,
    }))
  }

  const isPhysicianAvailable = (
    physicianName: string,
    dateKey: string,
    startMinutes: number,
    durationMinutes: number,
    ignoreAppointmentId?: string,
  ) => {
    const endMinutes = startMinutes + durationMinutes

    return !appointments.some((appointment) => {
      if (
        appointment.id === ignoreAppointmentId ||
        appointment.date !== dateKey ||
        appointment.physician !== physicianName
      ) {
        return false
      }

      const existingStart = timeToMinutes(appointment.time)
      const existingEnd =
        existingStart + getDurationMinutes(appointment.duration)

      return startMinutes < existingEnd && endMinutes > existingStart
    })
  }

  const getAvailablePhysician = (dateKey: string, startMinutes: number) => {
    if (startMinutes + 60 > closingHour * 60) return ''

    if (physicianFilter !== 'All') {
      return isPhysicianAvailable(physicianFilter, dateKey, startMinutes, 60)
        ? physicianFilter
        : ''
    }

    return (
      physicianDirectory.find((physician) =>
        isPhysicianAvailable(physician.name, dateKey, startMinutes, 60),
      )?.name || ''
    )
  }

  const resetAppointmentForm = () => {
    setPatientName('')
    setAppointmentDate('2026-12-03')
    setAppointmentTime('09:00')
    setAppointmentType('Initial evaluation')
    setAppointmentDuration('60 min')
    setAppointmentPhysician(physicianDirectory[0]?.name || '')
    setAppointmentBeingEdited(null)
  }

  const closeAppointmentForm = () => {
    setShowNewAppointmentForm(false)
    resetAppointmentForm()
  }

  const openNewAppointmentForm = () => {
    resetAppointmentForm()
    setShowNewAppointmentForm(true)
  }

  const openAppointmentAtSlot = (dateKey: string, startMinutes: number) => {
    const availablePhysician = getAvailablePhysician(dateKey, startMinutes)
    if (!availablePhysician) return

    resetAppointmentForm()
    setAppointmentDate(dateKey)
    setAppointmentTime(formatInputTime(startMinutes))
    setAppointmentPhysician(availablePhysician)
    setShowNewAppointmentForm(true)
  }

  const openEditAppointment = (appointment: AppointmentRecord) => {
    setPatientName(appointment.name)
    setAppointmentDate(appointment.date)
    setAppointmentTime(formatInputTime(timeToMinutes(appointment.time)))
    setAppointmentType(appointment.type)
    setAppointmentDuration(appointment.duration)
    setAppointmentPhysician(appointment.physician)
    setAppointmentBeingEdited(appointment.id)
    setSelectedAppointment(null)
    setShowNewAppointmentForm(true)
  }

  const handleSaveAppointment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const [hours, minutes] = appointmentTime.split(':').map(Number)
    const totalMinutes = hours * 60 + minutes
    const durationMinutes = getDurationMinutes(appointmentDuration)

    if (
      totalMinutes < openingHour * 60 ||
      totalMinutes + durationMinutes > closingHour * 60
    ) {
      return
    }

    const editingRecord = appointments.find(
      (appointment) => appointment.id === appointmentBeingEdited,
    )

    if (
      !isPhysicianAvailable(
        appointmentPhysician,
        appointmentDate,
        totalMinutes,
        durationMinutes,
        appointmentBeingEdited || undefined,
      )
    ) {
      window.alert('This physician already has an appointment during that time. Please choose another time or physician.')
      return
    }

    const updatedAppointment: AppointmentRecord = {
      id: editingRecord?.id || `APT-${Date.now()}`,
      patientId: getPatientId(patientName),
      date: appointmentDate,
      time: formatDisplayTime(totalMinutes),
      name: patientName.trim(),
      type: appointmentType,
      color: getPhysicianColor(appointmentPhysician),
      duration: appointmentDuration,
      physician: appointmentPhysician,
    }

    if (appointmentBeingEdited) {
      setAppointments((current) =>
        current.map((appointment) =>
          appointment.id === appointmentBeingEdited
            ? updatedAppointment
            : appointment,
        ),
      )
    } else {
      setAppointments((current) => [...current, updatedAppointment])
    }

    const selectedDate = new Date(`${appointmentDate}T12:00:00`)
    const selectedWeekStart = new Date(selectedDate)
    const dayOfWeek = selectedDate.getDay()

    selectedWeekStart.setDate(
      selectedDate.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1),
    )

    setWeekStart(selectedWeekStart)
    setPhysicianFilter('All')
    closeAppointmentForm()
  }

  const confirmCancelAppointment = () => {
    if (!appointmentToCancel) return

    setAppointments((current) =>
      current.filter(
        (appointment) => appointment.id !== appointmentToCancel.id,
      ),
    )

    setAppointmentToCancel(null)
    setSelectedAppointment(null)
  }

  const timeLabels = Array.from(
    { length: closingHour - openingHour + 1 },
    (_, index) => openingHour + index,
  )

  return (
    <div className="dashboard schedule-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">APPOINTMENT COORDINATION</div>
          <h1>Schedule</h1>
          <p>See what's happening across your practice this week.</p>
        </div>

        <button className="primary-button" type="button" onClick={openNewAppointmentForm}>
          ＋ <span>New appointment</span>
        </button>
      </section>

      <section className="schedule-summary" aria-label="Schedule overview">
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon teal">▦</span>
          <div><strong>18</strong><span>Appointments today</span></div>
        </article>
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon amber">◷</span>
          <div><strong>4</strong><span>Open time slots</span></div>
        </article>
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon blue">◎</span>
          <div><strong>86%</strong><span>Schedule utilization</span></div>
        </article>
      </section>

      <section className="panel weekly-calendar-panel">
        <div className="weekly-calendar-toolbar">
          <div>
            <h2>Weekly schedule</h2>
            <p>{formatWeekRange()}</p>
          </div>

          <div className="calendar-navigation">
            <button type="button" onClick={() => changeWeek(-1)} aria-label="Previous week">‹</button>
            <button type="button" className="calendar-today-button" onClick={goToToday}>Today</button>
            <button type="button" onClick={() => changeWeek(1)} aria-label="Next week">›</button>
          </div>
        </div>

        <div className="schedule-physician-filter">
          <label htmlFor="schedule-physician-filter">View schedule for</label>
          <select
            id="schedule-physician-filter"
            value={physicianFilter}
            onChange={(event) => setPhysicianFilter(event.target.value)}
          >
            <option value="All">All physicians</option>
            {physicianDirectory.map((physician) => (
              <option key={physician.id} value={physician.name}>{physician.name}</option>
            ))}
          </select>
        </div>

        <div className="calendar-legend">
          <span><i className="legend-dot blue" /> Dr. James Carter</span>
          <span><i className="legend-dot amber" /> Dr. Melissa Grant</span>
          <span><i className="legend-dot sage" /> Dr. Priya Shah</span>
          <span><i className="legend-dot peach" /> Dr. Daniel Kim</span>
          <span className="calendar-availability-key"><i /> Click an open time to schedule</span>
        </div>

        <div className="weekly-calendar-scroll">
          <div className="weekly-calendar-grid">
            <div className="calendar-time-column">
              <div className="calendar-time-heading">Time</div>
              <div className="calendar-time-track" style={{ height: `${dayHeight}px` }}>
                {timeLabels.map((hour) => (
                  <div
                    className={`calendar-hour-label ${hour === closingHour ? 'closing-time-label' : ''}`}
                    key={hour}
                    style={{
                      top: `${(hour - openingHour) * 60 * pixelsPerMinute}px`,
                    }}
                  >
                    {formatDisplayTime(hour * 60)}
                  </div>
                ))}
              </div>
            </div>

            {weekDays.map((date) => {
              const dateKey = formatDateKey(date)
              const dayAppointments = getAppointmentsForDay(dateKey)
              const positionedAppointments = getPositionedAppointments(dayAppointments)
              const isWednesday = dateKey === '2026-12-02'

              return (
                <div
                  className={`calendar-day-column ${isWednesday ? 'current-day' : ''}`}
                  key={dateKey}
                >
                  <div className="calendar-day-heading">
                    <span>{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <strong>{date.getDate()}</strong>
                    {isWednesday && <small>Today</small>}
                  </div>

                  <div className="calendar-day-track" style={{ height: `${dayHeight}px` }}>
                    {timeLabels.slice(0, -1).map((hour) => (
                      <div
                        className="calendar-hour-line"
                        key={hour}
                        style={{
                          top: `${(hour - openingHour) * 60 * pixelsPerMinute}px`,
                        }}
                      />
                    ))}

                    {Array.from(
                      { length: minutesPerDay / slotMinutes },
                      (_, index) => {
                        const startMinutes = openingHour * 60 + index * slotMinutes
                        const availablePhysician = getAvailablePhysician(dateKey, startMinutes)

                        return (
                          <button
                            key={startMinutes}
                            type="button"
                            className="calendar-open-slot-button"
                            style={{
                              top: `${index * slotMinutes * pixelsPerMinute}px`,
                              height: `${slotMinutes * pixelsPerMinute}px`,
                            }}
                            disabled={!availablePhysician}
                            onClick={() => openAppointmentAtSlot(dateKey, startMinutes)}
                            aria-label={
                              availablePhysician
                                ? `Schedule with ${availablePhysician} on ${dateKey} at ${formatDisplayTime(startMinutes)}`
                                : `No 60-minute opening on ${dateKey} at ${formatDisplayTime(startMinutes)}`
                            }
                          />
                        )
                      },
                    )}

                    {positionedAppointments.map((appointment) => {
                      const top =
                        (appointment.startMinutes - openingHour * 60) * pixelsPerMinute
                      const height = getDurationMinutes(appointment.duration) * pixelsPerMinute
                      const width = 100 / appointment.laneCount

                      return (
                        <button
                          className={`calendar-appointment ${getPhysicianColor(appointment.physician)}`}
                          key={appointment.id}
                          type="button"
                          onClick={() => setSelectedAppointment(appointment)}
                          style={{
                            position: 'absolute',
                            top: `${top}px`,
                            height: `${height}px`,
                            left: `calc(${appointment.lane * width}% + 2px)`,
                            width: `calc(${width}% - 4px)`,
                            zIndex: 2,
                          }}
                          title={`${appointment.name} · ${appointment.time} · ${appointment.type} · ${appointment.duration} · ${appointment.physician}`}
                        >
                          <span className="calendar-appointment-header">
                            <span className="calendar-appointment-name">{appointment.name}</span>
                            <strong>{appointment.time}</strong>
                          </span>
                          <span className="calendar-appointment-details">
                            {appointment.type} · {appointment.physician.replace(/^Dr\.\s+\w+\s+/, 'Dr. ')}
                          </span>
                        </button>
                      )
                    })}

                    {dayAppointments.length === 0 && (
                      <div className="calendar-empty-day-label">No appointments</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="calendar-footer">
          <span>
            Showing {weekDays.reduce(
              (total, date) => total + getAppointmentsForDay(formatDateKey(date)).length,
              0,
            )} scheduled appointments
          </span>
          <span>Operating hours: 9:00 AM – 5:00 PM</span>
        </div>
      </section>

      {selectedAppointment && (
        <div className="appointment-modal-overlay" onMouseDown={() => setSelectedAppointment(null)}>
          <section
            className="appointment-modal appointment-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-details-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="appointment-modal-heading">
              <div>
                <div className="eyebrow">APPOINTMENT DETAILS</div>
                <h2 id="appointment-details-title">{selectedAppointment.name}</h2>
                <p>{selectedAppointment.id}</p>
              </div>
              <button
                className="appointment-modal-close"
                type="button"
                onClick={() => setSelectedAppointment(null)}
                aria-label="Close appointment details"
              >
                ×
              </button>
            </div>

            <div className="appointment-detail-list">
              <div><span>Date</span><strong>{new Date(`${selectedAppointment.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</strong></div>
              <div><span>Time</span><strong>{selectedAppointment.time}</strong></div>
              <div><span>Appointment type</span><strong>{selectedAppointment.type}</strong></div>
              <div><span>Duration</span><strong>{selectedAppointment.duration}</strong></div>
              <div><span>Assigned physician</span><strong>{selectedAppointment.physician}</strong></div>
            </div>

            <div className="appointment-detail-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => openEditAppointment(selectedAppointment)}
              >
                Edit / Reschedule
              </button>

              <button
                className="secondary-button"
                type="button"
                disabled={!selectedAppointment.patientId}
                onClick={() => {
                  const patientId = selectedAppointment.patientId
                  setSelectedAppointment(null)
                  if (patientId) onViewPatientProfile(patientId)
                }}
              >
                View patient profile
              </button>

              <button
                className="danger-button"
                type="button"
                onClick={() => setAppointmentToCancel(selectedAppointment)}
              >
                Cancel appointment
              </button>
            </div>

            {!selectedAppointment.patientId && (
              <p className="appointment-profile-note">
                No matching patient record was found for this appointment.
              </p>
            )}
          </section>
        </div>
      )}

      {appointmentToCancel && (
        <div className="appointment-modal-overlay" onMouseDown={() => setAppointmentToCancel(null)}>
          <section
            className="appointment-modal appointment-confirm-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-appointment-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="eyebrow">CONFIRM CANCELLATION</div>
            <h2 id="cancel-appointment-title">Cancel this appointment?</h2>
            <p>
              {appointmentToCancel.name}'s appointment on{' '}
              {new Date(`${appointmentToCancel.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}{' '}
              at {appointmentToCancel.time} will be removed from the schedule.
            </p>
            <div className="appointment-form-actions">
              <button className="secondary-button" type="button" onClick={() => setAppointmentToCancel(null)}>
                Keep appointment
              </button>
              <button className="danger-button" type="button" onClick={confirmCancelAppointment}>
                Confirm cancellation
              </button>
            </div>
          </section>
        </div>
      )}

      {showNewAppointmentForm && (
        <div className="appointment-modal-overlay" onMouseDown={closeAppointmentForm}>
          <section
            className="appointment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-appointment-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="appointment-modal-heading">
              <div>
                <div className="eyebrow">APPOINTMENT COORDINATION</div>
                <h2 id="new-appointment-title">
                  {appointmentBeingEdited ? 'Edit appointment' : 'Schedule an appointment'}
                </h2>
                <p>
                  {appointmentBeingEdited
                    ? 'Update the appointment details or reschedule the visit.'
                    : 'Add an appointment to your practice calendar.'}
                </p>
              </div>
              <button className="appointment-modal-close" type="button" onClick={closeAppointmentForm} aria-label="Close form">
                ×
              </button>
            </div>

            <form onSubmit={handleSaveAppointment}>
              <div className="appointment-form-fields">
                <div className="appointment-form-field">
                  <label htmlFor="appointment-patient-name">Patient name <span>*</span></label>
                  <input
                    id="appointment-patient-name"
                    type="text"
                    value={patientName}
                    onChange={(event) => setPatientName(event.target.value)}
                    placeholder="Enter patient name"
                    required
                    autoFocus
                    list="appointment-patient-options"
                  />
                  <datalist id="appointment-patient-options">
                    {patientRecords.map((patient) => (
                      <option key={patient.id} value={patient.name} />
                    ))}
                  </datalist>
                </div>

                <div className="appointment-form-field">
                  <label htmlFor="appointment-date">Appointment date <span>*</span></label>
                  <input
                    id="appointment-date"
                    type="date"
                    value={appointmentDate}
                    onChange={(event) => setAppointmentDate(event.target.value)}
                    required
                  />
                </div>

                <div className="appointment-form-field">
                  <label htmlFor="appointment-time">Appointment time <span>*</span></label>
                  <input
                    id="appointment-time"
                    type="time"
                    value={appointmentTime}
                    onChange={(event) => setAppointmentTime(event.target.value)}
                    min="09:00"
                    max={formatInputTime(closingHour * 60 - getDurationMinutes(appointmentDuration))}
                    step="900"
                    required
                  />
                </div>

                <div className="appointment-form-field">
                  <label htmlFor="appointment-type">Appointment type <span>*</span></label>
                  <select
                    id="appointment-type"
                    value={appointmentType}
                    onChange={(event) => setAppointmentType(event.target.value)}
                    required
                  >
                    <option>Initial evaluation</option>
                    <option>Follow-up visit</option>
                    <option>Progress check</option>
                  </select>
                </div>

                <div className="appointment-form-field">
                  <label htmlFor="appointment-duration">Duration <span>*</span></label>
                  <select
                    id="appointment-duration"
                    value={appointmentDuration}
                    onChange={(event) => setAppointmentDuration(event.target.value)}
                    required
                  >
                    <option>30 min</option>
                    <option>45 min</option>
                    <option>60 min</option>
                    <option>90 min</option>
                  </select>
                </div>

                <div className="appointment-form-field">
                  <label htmlFor="appointment-physician">Assigned physician <span>*</span></label>
                  <select
                    id="appointment-physician"
                    value={appointmentPhysician}
                    onChange={(event) => setAppointmentPhysician(event.target.value)}
                    required
                  >
                    {physicianDirectory.map((physician) => (
                      <option key={physician.id} value={physician.name}>
                        {physician.name} · {physician.specialty}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="appointment-form-note">
                <span>ⓘ</span>
                This appointment will be saved in the demo schedule.
              </div>

              <div className="appointment-form-actions">
                <button className="secondary-button" type="button" onClick={closeAppointmentForm}>Cancel</button>
                <button className="primary-button" type="submit">
                  {appointmentBeingEdited ? 'Save changes' : 'Save appointment'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}







const initialTaskRecords = [
  {
    id: 'TK-3021',
    title: 'Review new patient intake',
    description: 'Check that the intake packet is complete before the first visit.',
    category: 'Intake',
    priority: 'High',
    due: '2026-12-02',
    assignee: 'Jordan Davis',
    completed: false,
  },
  {
    id: 'TK-3020',
    title: 'Follow up on referral',
    description: 'Confirm that the referring office sent the supporting information.',
    category: 'Referrals',
    priority: 'High',
    due: '2026-12-02',
    assignee: 'Morgan Lee',
    completed: false,
  },
  {
    id: 'TK-3019',
    title: 'Confirm appointment details',
    description: 'Verify the time and contact details for the upcoming visit.',
    category: 'Scheduling',
    priority: 'Medium',
    due: '2026-12-03',
    assignee: 'Jordan Davis',
    completed: false,
  },
  {
    id: 'TK-3018',
    title: 'Update provider contact list',
    description: 'Review the preferred contact details for referral partners.',
    category: 'Admin',
    priority: 'Low',
    due: '2026-12-04',
    assignee: 'Taylor Brooks',
    completed: false,
  },
  {
    id: 'TK-3017',
    title: 'Prepare weekly schedule summary',
    description: 'Pull together the schedule overview for the team huddle.',
    category: 'Scheduling',
    priority: 'Medium',
    due: '2026-12-01',
    assignee: 'Jordan Davis',
    completed: true,
  },
  {
    id: 'TK-3016',
    title: 'Archive completed intake forms',
    description: 'Move completed administrative forms into the demo archive.',
    category: 'Intake',
    priority: 'Low',
    due: '2026-11-30',
    assignee: 'Morgan Lee',
    completed: true,
  },
]

type TaskRecord = (typeof initialTaskRecords)[number]

function TasksPage({
  taskRecords,
  setTaskRecords,
}: {
  taskRecords: TaskRecord[]
  setTaskRecords: Dispatch<SetStateAction<TaskRecord[]>>
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Open')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const openCount = taskRecords.filter((task) => !task.completed).length
  const completedCount = taskRecords.filter((task) => task.completed).length
  const highPriorityCount = taskRecords.filter(
    (task) => !task.completed && task.priority === 'High',
  ).length
  const overdueCount = taskRecords.filter(
    (task) => !task.completed && task.due < '2026-12-02',
  ).length

  const filteredTasks = taskRecords.filter((task) => {
    const search = searchTerm.toLowerCase()
    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.assignee.toLowerCase().includes(search) ||
      task.id.toLowerCase().includes(search)
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Open' && !task.completed) ||
      (statusFilter === 'Completed' && task.completed)
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory
  })

  const toggleTask = (taskId: string) => {
    setTaskRecords((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const formatDueDate = (date: string) => {
    if (date === '2026-12-02') return 'Today'
    if (date === '2026-12-03') return 'Tomorrow'
    return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="dashboard tasks-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PRACTICE OPERATIONS</div>
          <h1>Tasks</h1>
          <p>Keep the little things moving and the whole practice in sync.</p>
        </div>
        <span className="tasks-demo-label">SAMPLE WORKSPACE</span>
      </section>

      <section className="tasks-summary" aria-label="Task overview">
        <article className="tasks-summary-card">
          <span className="tasks-summary-icon teal">☷</span>
          <div><strong>{openCount}</strong><span>Open tasks</span></div>
        </article>
        <article className="tasks-summary-card">
          <span className="tasks-summary-icon amber">!</span>
          <div><strong>{highPriorityCount}</strong><span>High priority</span></div>
        </article>
        <article className="tasks-summary-card">
          <span className="tasks-summary-icon blue">◷</span>
          <div><strong>{overdueCount}</strong><span>Past due</span></div>
        </article>
        <article className="tasks-summary-card">
          <span className="tasks-summary-icon sage">✓</span>
          <div><strong>{completedCount}</strong><span>Completed</span></div>
        </article>
      </section>

      <section className="panel tasks-workspace-panel">
        <div className="panel-heading tasks-workspace-heading">
          <div>
            <h2>Task workspace</h2>
            <p>{filteredTasks.length} tasks in this view</p>
          </div>
          <span className="tasks-open-indicator"><i /> {openCount} open</span>
        </div>

        <div className="tasks-controls">
          <div className="tasks-search">
            <input
              type="search"
              placeholder="Search tasks, assignees, or task ID..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search tasks"
            />
          </div>
          <div className="tasks-filter">
            <label htmlFor="task-status-filter">Status</label>
            <select id="task-status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="Open">Open tasks</option>
              <option value="Completed">Completed</option>
              <option value="All">All tasks</option>
            </select>
          </div>
          <div className="tasks-filter">
            <label htmlFor="task-priority-filter">Priority</label>
            <select id="task-priority-filter" value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
              <option value="All">All priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="tasks-filter">
            <label htmlFor="task-category-filter">Category</label>
            <select id="task-category-filter" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="All">All categories</option>
              <option value="Intake">Intake</option>
              <option value="Referrals">Referrals</option>
              <option value="Scheduling">Scheduling</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>

        <div className="tasks-list">
          {filteredTasks.map((task) => (
            <article className={`workspace-task ${task.completed ? 'completed' : ''}`} key={task.id}>
              <button
                className={`workspace-task-checkbox ${task.completed ? 'checked' : ''}`}
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-label={task.completed ? `Reopen ${task.title}` : `Complete ${task.title}`}
                title={task.completed ? 'Reopen task' : 'Mark complete'}
              >
                {task.completed ? '✓' : ''}
              </button>
              <div className="workspace-task-main">
                <div className="workspace-task-title-row">
                  <strong>{task.title}</strong>
                  <span className={`workspace-task-priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                </div>
                <p>{task.description}</p>
                <div className="workspace-task-meta">
                  <span className="workspace-task-category">{task.category}</span>
                  <span>Assigned to {task.assignee}</span>
                  <span>{task.id}</span>
                </div>
              </div>
              <div className="workspace-task-due">
                <span className={task.due < '2026-12-02' && !task.completed ? 'overdue' : ''}>
                  {task.completed ? 'Completed' : formatDueDate(task.due)}
                </span>
                <small>{task.completed ? 'Marked complete' : 'Due date'}</small>
              </div>
            </article>
          ))}
          {filteredTasks.length === 0 && (
            <div className="tasks-empty-state">
              <span>✓</span>
              <strong>No tasks found</strong>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>

        <div className="tasks-table-footer">
          <span>Showing {filteredTasks.length} of {taskRecords.length} sample tasks</span>
          <span>Changes are temporary in this demo</span>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}


function AssistantPage({
  taskRecords,
  patientRecords,
  onNavigate,
}: {
  taskRecords: TaskRecord[]
  patientRecords: PatientRecord[]
  onNavigate: (page: string) => void
}) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(
    'I can help you understand what is happening across the practice. Ask about tasks, referrals, scheduling, or intake, and I’ll use the sample information currently in this workspace.',
  )
  const [activeTopic, setActiveTopic] = useState('Overview')

  const openTasks = taskRecords.filter((task) => !task.completed)
  const highPriorityTasks = openTasks.filter((task) => task.priority === 'High')
  const overdueTasks = openTasks.filter((task) => task.due < '2026-12-02')
  const intakeTasks = openTasks.filter((task) => task.category === 'Intake')
  const newReferrals = referralRecords.filter((referral) => referral.status === 'New')
  const reviewReferrals = referralRecords.filter((referral) => referral.status === 'Under Review')
  const readyReferrals = referralRecords.filter((referral) => referral.status === 'Ready to Schedule')
  const scheduledReferrals = referralRecords.filter((referral) => referral.status === 'Scheduled')

  const suggestions = [
    { label: 'What needs my attention today?' },
    { label: 'Show me our high-priority tasks.' },
    { label: 'Give me a referral pipeline update.' },
    { label: 'Summarize today’s schedule.' },
    { label: 'What intake work is still open?' },
  ]

  const formatTaskDue = (date: string) => {
    if (date === '2026-12-02') return 'due today'
    if (date === '2026-12-03') return 'due tomorrow'
    return `due ${new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
  }

  const getResponse = (prompt: string) => {
    const normalized = prompt.toLowerCase()

    if (normalized.includes('referral')) {
      const newNames = newReferrals.map((item) => item.patient).join(', ')
      const nextStep = newReferrals.length
        ? `Start with ${newNames}, then review the ${reviewReferrals.length} referral${reviewReferrals.length === 1 ? '' : 's'} currently under review.`
        : 'There are no new referrals waiting for initial review right now.'

      return `The sample pipeline contains ${referralRecords.length} referrals: ${newReferrals.length} new, ${reviewReferrals.length} under review, ${readyReferrals.length} ready to schedule, ${scheduledReferrals.length} scheduled, and ${referralRecords.filter((item) => item.status === 'Closed').length} closed. ${nextStep} There are also ${readyReferrals.length} referral${readyReferrals.length === 1 ? '' : 's'} marked ready to schedule. These are administrative workflow suggestions based on the demo records.`
    }

    if (normalized.includes('task') || normalized.includes('overdue') || normalized.includes('priority') || normalized.includes('attention')) {
      if (openTasks.length === 0) {
        return 'Nice work — there are no open tasks in the current sample task list. You can review completed work in the Tasks workspace or check the referral pipeline for other items that may need attention.'
      }

      const taskList = openTasks
        .slice()
        .sort((a, b) => {
          const priorityRank = { High: 0, Medium: 1, Low: 2 }
          return priorityRank[a.priority as keyof typeof priorityRank] - priorityRank[b.priority as keyof typeof priorityRank] || a.due.localeCompare(b.due)
        })
        .slice(0, 3)
        .map((task) => `${task.title} (${task.priority.toLowerCase()} priority, ${formatTaskDue(task.due)}, assigned to ${task.assignee})`)
        .join('; ')

      const overdueSummary = overdueTasks.length
        ? ` There ${overdueTasks.length === 1 ? 'is' : 'are'} ${overdueTasks.length} overdue open task${overdueTasks.length === 1 ? '' : 's'}.`
        : ' There are no overdue open tasks in the current sample data.'

      return `There ${openTasks.length === 1 ? 'is' : 'are'} ${openTasks.length} open task${openTasks.length === 1 ? '' : 's'}, including ${highPriorityTasks.length} high-priority item${highPriorityTasks.length === 1 ? '' : 's'}.${overdueSummary} The first items I’d review are: ${taskList}. You can mark tasks complete or reopen them in the Tasks workspace.`
    }

    if (normalized.includes('schedule') || normalized.includes('appointment') || normalized.includes('calendar')) {
      return 'The sample schedule shows 18 appointments today, 4 open time slots, and 86% schedule utilization. The weekly calendar includes appointments from Monday, November 30 through Friday, December 4. A useful administrative check is to confirm upcoming appointment details and review the remaining open availability. Open the Schedule workspace to view the week.'
    }

    if (normalized.includes('intake') || normalized.includes('patient')) {
      const intakeSummary = intakeTasks.length
        ? intakeTasks.map((task) => `${task.title} (${task.priority.toLowerCase()} priority, assigned to ${task.assignee})`).join('; ')
        : 'There are no open intake tasks in the current sample task list.'
      const activePatients = patientRecords.filter((patient) => patient.status === 'Active').length
      return `The sample directory contains ${patientRecords.length} patient records, including ${activePatients} marked active. Current open intake work: ${intakeSummary}. The next administrative step is to confirm that required intake paperwork is ready before the first visit. This demo contains no clinical records and does not provide diagnosis or treatment recommendations.`
    }

    const topTask = highPriorityTasks[0]
    const referralSummary = `${newReferrals.length} new referral${newReferrals.length === 1 ? '' : 's'} and ${reviewReferrals.length} awaiting review`
    const prioritySummary = topTask
      ? `I’d begin with “${topTask.title},” assigned to ${topTask.assignee}.`
      : 'The task list is clear of high-priority open items.'

    return `Here’s the current practice snapshot from the demo workspace: ${openTasks.length} open tasks, ${highPriorityTasks.length} high-priority tasks, ${referralSummary}, and 86% schedule utilization. ${prioritySummary} After that, review the newest referrals and confirm upcoming appointment details. Ask about tasks, referrals, scheduling, or intake for a closer look.`
  }

  const submitQuestion = (prompt = question) => {
    const trimmedPrompt = prompt.trim()
    if (!trimmedPrompt) return

    const normalized = trimmedPrompt.toLowerCase()
    setQuestion(trimmedPrompt)
    setAnswer(getResponse(trimmedPrompt))

    if (normalized.includes('referral')) setActiveTopic('Referrals')
    else if (normalized.includes('task') || normalized.includes('priority') || normalized.includes('overdue') || normalized.includes('attention')) setActiveTopic('Tasks')
    else if (normalized.includes('schedule') || normalized.includes('appointment') || normalized.includes('calendar')) setActiveTopic('Schedule')
    else if (normalized.includes('intake') || normalized.includes('patient')) setActiveTopic('Intake')
    else setActiveTopic('Overview')
  }

  const priorityTaskList = highPriorityTasks.slice(0, 3)

  return (
    <div className="dashboard assistant-page">
      <section className="welcome-row assistant-welcome-row">
        <div>
          <div className="eyebrow">VEGA INTELLIGENCE</div>
          <h1>Assistant <span>✳</span></h1>
          <p>A clearer view of your practice, with helpful next steps.</p>
        </div>
        <span className="assistant-demo-label"><i /> DEMO ASSISTANT</span>
      </section>

      <section className="assistant-overview-grid" aria-label="Practice insights">
        <article className="assistant-insight-card">
          <span className="assistant-insight-icon amber">!</span>
          <div><strong>{highPriorityTasks.length}</strong><span>High-priority tasks</span></div>
          <small>Based on open tasks</small>
        </article>
        <article className="assistant-insight-card">
          <span className="assistant-insight-icon teal">↗</span>
          <div><strong>{newReferrals.length}</strong><span>New referrals</span></div>
          <small>Ready for initial review</small>
        </article>
        <article className="assistant-insight-card">
          <span className="assistant-insight-icon blue">◷</span>
          <div><strong>86%</strong><span>Schedule utilization</span></div>
          <small>Today's sample schedule</small>
        </article>
        <article className="assistant-insight-card">
          <span className="assistant-insight-icon sage">☷</span>
          <div><strong>{openTasks.length}</strong><span>Open tasks</span></div>
          <small>Across practice operations</small>
        </article>
      </section>

      <section className="assistant-workspace-grid">
        <article className="panel assistant-chat-panel">
          <div className="assistant-panel-heading">
            <div className="assistant-avatar-mark">✳</div>
            <div><h2>Ask VEGA</h2><p>Your practice operations assistant</p></div>
            <span className="assistant-online"><i /> Ready</span>
          </div>

          <div className="assistant-response-area" aria-live="polite">
            <div className="assistant-message-mark">✳</div>
            <div className="assistant-message-content">
              <span className="assistant-message-label">VEGA ASSISTANT · {activeTopic.toUpperCase()}</span>
              <p>{answer}</p>
            </div>
          </div>

          <div className="assistant-suggestions">
            <span className="assistant-section-label">TRY ASKING</span>
            <div className="assistant-suggestion-list">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion.label}
                  onClick={() => submitQuestion(suggestion.label)}
                >
                  {suggestion.label}<span>↗</span>
                </button>
              ))}
            </div>
          </div>

          <form className="assistant-question-form" onSubmit={(event) => { event.preventDefault(); submitQuestion() }}>
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about tasks, referrals, scheduling, or intake..."
              aria-label="Ask VEGA a question"
            />
            <button type="submit" disabled={!question.trim()}>Ask VEGA <span>→</span></button>
          </form>
          <div className="assistant-demo-disclaimer">Demo experience · Responses use fictional sample data. Task updates carry across the Tasks and Assistant workspaces during this session; nothing is saved to a database.</div>
        </article>

        <aside className="assistant-side-column">
          <article className="panel assistant-priorities-panel">
            <div className="panel-heading">
              <div><h2>Worth a look</h2><p>Items that may need attention.</p></div>
            </div>
            {priorityTaskList.length > 0 ? priorityTaskList.map((task) => (
              <div className="assistant-priority-item" key={task.id}>
                <span className="assistant-priority-dot high" />
                <div><strong>{task.title}</strong><span>High priority · {formatTaskDue(task.due)} · {task.assignee}</span></div>
              </div>
            )) : (
              <div className="assistant-priority-item">
                <span className="assistant-priority-dot amber" />
                <div><strong>No high-priority tasks</strong><span>Your open task list is clear.</span></div>
              </div>
            )}
            <div className="assistant-priority-item">
              <span className="assistant-priority-dot amber" />
              <div><strong>{newReferrals.length} new referrals</strong><span>Waiting for initial review</span></div>
            </div>
            <button className="assistant-button" type="button" onClick={() => onNavigate('Tasks')}>Open task workspace <span>→</span></button>
          </article>

          <article className="assistant-next-steps-card">
            <div className="assistant-next-steps-icon">✳</div>
            <span className="eyebrow">A GOOD PLACE TO START</span>
            <h2>{highPriorityTasks.length ? 'Clear the urgent items first.' : 'Keep the momentum going.'}</h2>
            <p>{highPriorityTasks.length ? 'Review the open high-priority tasks, then work through the newest referrals.' : 'Your high-priority task list is clear. Take a look at new referrals or upcoming appointments next.'}</p>
            <div className="assistant-next-steps-counts">
              <span><strong>{highPriorityTasks.length}</strong> priority tasks</span>
              <span><strong>{newReferrals.length}</strong> new referrals</span>
            </div>
            <button className="assistant-button" type="button" onClick={() => onNavigate('Referrals')}>View referrals <span>→</span></button>
          </article>
        </aside>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}

function ReportsPage({
  taskRecords,
  patientRecords,
}: {
  taskRecords: TaskRecord[]
  patientRecords: PatientRecord[]
}) {
  const [period, setPeriod] = useState('all')

  const reportAppointments = [
    { date: '2026-11-30', time: '9:00 AM', name: 'Sarah Mitchell', type: 'Initial evaluation', duration: 60 },
    { date: '2026-11-30', time: '10:30 AM', name: 'Michael Brooks', type: 'Follow-up visit', duration: 30 },
    { date: '2026-11-30', time: '1:00 PM', name: 'Olivia Bennett', type: 'Progress check', duration: 45 },
    { date: '2026-12-01', time: '9:30 AM', name: 'Noah Williams', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-01', time: '11:00 AM', name: 'Emma Davis', type: 'Initial evaluation', duration: 60 },
    { date: '2026-12-01', time: '2:00 PM', name: 'Liam Anderson', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-02', time: '9:00 AM', name: 'Olivia Bennett', type: 'Initial evaluation', duration: 60 },
    { date: '2026-12-02', time: '10:30 AM', name: 'Noah Williams', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-02', time: '11:15 AM', name: 'Emma Davis', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-02', time: '1:00 PM', name: 'Liam Anderson', type: 'Progress check', duration: 45 },
    { date: '2026-12-03', time: '9:30 AM', name: 'Sarah Mitchell', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-03', time: '11:00 AM', name: 'Michael Brooks', type: 'Progress check', duration: 45 },
    { date: '2026-12-03', time: '2:30 PM', name: 'Noah Williams', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-04', time: '10:00 AM', name: 'Emma Davis', type: 'Follow-up visit', duration: 30 },
    { date: '2026-12-04', time: '1:30 PM', name: 'Olivia Bennett', type: 'Progress check', duration: 45 },
  ]

  const periodRanges: Record<string, { start: string; end: string }> = {
    all: { start: '2026-11-01', end: '2026-12-31' },
    early: { start: '2026-11-30', end: '2026-12-02' },
    late: { start: '2026-12-03', end: '2026-12-04' },
  }

  const selectedRange = periodRanges[period]

  const inSelectedPeriod = (date: string) =>
    date >= selectedRange.start && date <= selectedRange.end

  const filteredReferrals = referralRecords.filter((referral) => {
    const [month, day, year] = referral.received.split(' ')
    const normalizedDate = `${year}-${String(
      new Date(`${month} 1, ${year}`).getMonth() + 1,
    ).padStart(2, '0')}-${String(Number.parseInt(day.replace(',', ''), 10)).padStart(2, '0')}`

    return inSelectedPeriod(normalizedDate)
  })

  const filteredTasks = taskRecords.filter((task) =>
    inSelectedPeriod(task.due),
  )

  const filteredAppointments = reportAppointments.filter((appointment) =>
    inSelectedPeriod(appointment.date),
  )

  const activePatients = patientRecords.filter(
    (patient) => patient.status === 'Active',
  ).length

  const inactivePatients = patientRecords.filter(
    (patient) => patient.status === 'Inactive',
  ).length

  const openTasks = filteredTasks.filter((task) => !task.completed)
  const completedTasks = filteredTasks.filter((task) => task.completed)
  const overdueTasks = openTasks.filter((task) => task.due < '2026-12-02')

  const highPriorityTasks = openTasks.filter((task) => task.priority === 'High')
  const mediumPriorityTasks = openTasks.filter((task) => task.priority === 'Medium')
  const lowPriorityTasks = openTasks.filter((task) => task.priority === 'Low')

  const referralStatuses = [
    'New',
    'Under Review',
    'Ready to Schedule',
    'Scheduled',
    'Closed',
  ]

  const referralCount = (status: string) =>
    filteredReferrals.filter((referral) => referral.status === status).length

  const evaluationCount = filteredAppointments.filter((appointment) =>
    appointment.type === 'Initial evaluation',
  ).length

  const followUpCount = filteredAppointments.filter((appointment) =>
    appointment.type === 'Follow-up visit',
  ).length

  const progressCount = filteredAppointments.filter((appointment) =>
    appointment.type === 'Progress check',
  ).length

  const totalAppointments = filteredAppointments.length

  const formatReportDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })

  const getBarWidth = (value: number, total: number) =>
    total === 0 ? '0%' : `${(value / total) * 100}%`

  const referralColors: Record<string, string> = {
    New: '#267C70',
    'Under Review': '#E7A45B',
    'Ready to Schedule': '#6B91B5',
    Scheduled: '#8BA99A',
    Closed: '#A7B1B8',
  }

  return (
    <div className="dashboard reports-page">
      <style>{`
        .reports-page {
          color: #263b49;
        }

        .reports-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .reports-period-control {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .reports-period-control label {
          color: #71808a;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .reports-period-control select {
          min-width: 180px;
          padding: 11px 34px 11px 13px;
          border: 1px solid #dce4e1;
          border-radius: 8px;
          background: #fff;
          color: #263b49;
          font: inherit;
          font-size: 13px;
          cursor: pointer;
        }

        .reports-period-note {
          margin: 0;
          color: #849199;
          font-size: 12px;
        }

        .reports-metrics {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 20px;
        }

        .reports-metric {
          min-width: 0;
          padding: 20px;
          border: 1px solid #e6ebe8;
          border-radius: 12px;
          background: #fff;
        }

        .reports-metric-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          color: #71808a;
          font-size: 12px;
          font-weight: 600;
        }

        .reports-metric-icon {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          border-radius: 9px;
          background: #e9f2ef;
          color: #267c70;
          font-size: 17px;
        }

        .reports-metric-value {
          margin-top: 13px;
          color: #172b3a;
          font-size: 30px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .reports-metric-detail {
          margin-top: 5px;
          color: #8a969d;
          font-size: 11px;
        }

        .reports-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 18px;
        }

        .reports-panel {
          min-width: 0;
          padding: 22px;
          border: 1px solid #e6ebe8;
          border-radius: 12px;
          background: #fff;
        }

        .reports-panel-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 22px;
        }

        .reports-panel-heading h2 {
          margin: 0;
          color: #263b49;
          font-size: 16px;
          font-weight: 700;
        }

        .reports-panel-heading p {
          margin: 5px 0 0;
          color: #89959c;
          font-size: 12px;
        }

        .reports-panel-tag {
          padding: 5px 8px;
          border-radius: 5px;
          background: #f0f5f2;
          color: #527c6c;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .05em;
          white-space: nowrap;
        }

        .reports-stat-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
          color: #5d6d77;
          font-size: 12px;
        }

        .reports-stat-row:last-child {
          margin-bottom: 0;
        }

        .reports-stat-row strong {
          color: #263b49;
          font-size: 13px;
        }

        .reports-bar-track {
          width: 100%;
          height: 8px;
          overflow: hidden;
          border-radius: 20px;
          background: #edf1ef;
        }

        .reports-bar-fill {
          height: 100%;
          border-radius: 20px;
          transition: width .25s ease;
        }

        .reports-breakdown {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .reports-breakdown-item {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .reports-breakdown-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #5d6d77;
          font-size: 12px;
        }

        .reports-breakdown-label strong {
          color: #263b49;
          font-size: 12px;
        }

        .reports-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 18px;
        }

        .reports-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #75838b;
          font-size: 10px;
        }

        .reports-legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .reports-patient-total {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 22px;
        }

        .reports-patient-total strong {
          color: #172b3a;
          font-size: 38px;
          letter-spacing: -1px;
        }

        .reports-patient-total span {
          color: #89959c;
          font-size: 12px;
        }

        .reports-schedule-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 22px;
        }

        .reports-schedule-stat {
          padding: 13px 10px;
          border-radius: 9px;
          background: #f6f8f6;
        }

        .reports-schedule-stat strong {
          display: block;
          color: #263b49;
          font-size: 21px;
        }

        .reports-schedule-stat span {
          display: block;
          margin-top: 4px;
          color: #87939a;
          font-size: 10px;
        }

        .reports-appointment-list {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .reports-appointment-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-bottom: 10px;
          border-bottom: 1px solid #eff2f0;
          color: #6b7a83;
          font-size: 11px;
        }

        .reports-appointment-row:last-child {
          padding-bottom: 0;
          border-bottom: 0;
        }

        .reports-appointment-row strong {
          color: #263b49;
          font-size: 11px;
        }

        .reports-appointment-time {
          color: #89959c;
          white-space: nowrap;
        }

        .reports-empty {
          padding: 22px 10px;
          color: #87939a;
          text-align: center;
          font-size: 12px;
        }

        .reports-footnote {
          margin: 0 0 20px;
          padding: 13px 15px;
          border: 1px solid #e5ebe7;
          border-radius: 9px;
          background: #f8faf8;
          color: #78868d;
          font-size: 11px;
          line-height: 1.6;
        }

        @media (max-width: 1050px) {
          .reports-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .reports-grid {
            grid-template-columns: 1fr;
          }

          .reports-header-actions {
            align-items: flex-start;
          }

          .reports-period-control select {
            min-width: 155px;
          }
        }

        @media (max-width: 600px) {
          .reports-metrics {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .reports-metric {
            padding: 14px;
          }

          .reports-metric-value {
            font-size: 25px;
          }

          .reports-panel {
            padding: 17px;
          }

          .reports-schedule-summary {
            gap: 6px;
          }

          .reports-schedule-stat {
            padding: 10px 7px;
          }

          .reports-schedule-stat strong {
            font-size: 18px;
          }
        }
      `}</style>

      <section className="welcome-row">
        <div>
          <div className="eyebrow">PRACTICE INSIGHTS</div>
          <h1>Reports</h1>
          <p>Understand your practice activity and keep operations moving.</p>
        </div>

        <div className="reports-header-actions">
          <div className="reports-period-control">
            <label htmlFor="reports-period">Reporting period</label>
            <select
              id="reports-period"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option value="all">All sample data</option>
              <option value="early">Nov 30 – Dec 2</option>
              <option value="late">Dec 3 – Dec 4</option>
            </select>
          </div>
        </div>
      </section>

      <p className="reports-period-note">
        {period === 'all'
          ? 'Showing all available sample activity.'
          : period === 'early'
            ? 'Showing activity from November 30 through December 2, 2026.'
            : 'Showing activity from December 3 through December 4, 2026.'}
      </p>

      <section className="reports-metrics" aria-label="Practice overview">
        <article className="reports-metric">
          <div className="reports-metric-label">
            Active patients
            <span className="reports-metric-icon">◎</span>
          </div>
          <div className="reports-metric-value">{activePatients}</div>
          <div className="reports-metric-detail">
            In the sample patient directory
          </div>
        </article>

        <article className="reports-metric">
          <div className="reports-metric-label">
            Referrals received
            <span className="reports-metric-icon">↗</span>
          </div>
          <div className="reports-metric-value">{filteredReferrals.length}</div>
          <div className="reports-metric-detail">
            Within the selected reporting period
          </div>
        </article>

        <article className="reports-metric">
          <div className="reports-metric-label">
            Scheduled appointments
            <span className="reports-metric-icon">▦</span>
          </div>
          <div className="reports-metric-value">{totalAppointments}</div>
          <div className="reports-metric-detail">
            Within the selected reporting period
          </div>
        </article>

        <article className="reports-metric">
          <div className="reports-metric-label">
            Open tasks
            <span className="reports-metric-icon">☷</span>
          </div>
          <div className="reports-metric-value">{openTasks.length}</div>
          <div className="reports-metric-detail">
            {completedTasks.length} completed in this period
          </div>
        </article>
      </section>

      <section className="reports-grid">
        <article className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Patient activity</h2>
              <p>Current patient directory status</p>
            </div>
            <span className="reports-panel-tag">DIRECTORY</span>
          </div>

          <div className="reports-patient-total">
            <strong>{patientRecords.length}</strong>
            <span>Total sample patient records</span>
          </div>

          <div className="reports-stat-row">
            <span>Active patients</span>
            <strong>{activePatients}</strong>
          </div>
          <div className="reports-bar-track">
            <div
              className="reports-bar-fill"
              style={{
                width: getBarWidth(activePatients, patientRecords.length),
                background: '#267C70',
              }}
            />
          </div>

          <div className="reports-stat-row" style={{ marginTop: 17 }}>
            <span>Inactive patients</span>
            <strong>{inactivePatients}</strong>
          </div>
          <div className="reports-bar-track">
            <div
              className="reports-bar-fill"
              style={{
                width: getBarWidth(inactivePatients, patientRecords.length),
                background: '#E7A45B',
              }}
            />
          </div>

          <div className="reports-legend">
            <span className="reports-legend-item">
              <i className="reports-legend-dot" style={{ background: '#267C70' }} />
              Active
            </span>
            <span className="reports-legend-item">
              <i className="reports-legend-dot" style={{ background: '#E7A45B' }} />
              Inactive
            </span>
          </div>
        </article>

        <article className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Referral performance</h2>
              <p>Referral pipeline by current status</p>
            </div>
            <span className="reports-panel-tag">PIPELINE</span>
          </div>

          <div className="reports-patient-total">
            <strong>{filteredReferrals.length}</strong>
            <span>Referrals in selected period</span>
          </div>

          <div className="reports-breakdown">
            {referralStatuses.map((status) => {
              const count = referralCount(status)

              return (
                <div className="reports-breakdown-item" key={status}>
                  <div className="reports-breakdown-label">
                    <span>{status}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="reports-bar-track">
                    <div
                      className="reports-bar-fill"
                      style={{
                        width: getBarWidth(count, filteredReferrals.length),
                        background: referralColors[status],
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </article>

        <article className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Task performance</h2>
              <p>Administrative workload and completion</p>
            </div>
            <span className="reports-panel-tag">TASKS</span>
          </div>

          <div className="reports-schedule-summary">
            <div className="reports-schedule-stat">
              <strong>{openTasks.length}</strong>
              <span>Open</span>
            </div>
            <div className="reports-schedule-stat">
              <strong>{completedTasks.length}</strong>
              <span>Completed</span>
            </div>
            <div className="reports-schedule-stat">
              <strong>{overdueTasks.length}</strong>
              <span>Overdue</span>
            </div>
          </div>

          <div className="reports-panel-heading" style={{ marginBottom: 15 }}>
            <div>
              <h2 style={{ fontSize: 13 }}>Open task priorities</h2>
            </div>
          </div>

          <div className="reports-breakdown">
            {[
              { label: 'High priority', count: highPriorityTasks.length, color: '#D77D6C' },
              { label: 'Medium priority', count: mediumPriorityTasks.length, color: '#E7A45B' },
              { label: 'Low priority', count: lowPriorityTasks.length, color: '#8BA99A' },
            ].map((item) => (
              <div className="reports-breakdown-item" key={item.label}>
                <div className="reports-breakdown-label">
                  <span>{item.label}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="reports-bar-track">
                  <div
                    className="reports-bar-fill"
                    style={{
                      width: getBarWidth(item.count, openTasks.length),
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="reports-panel">
          <div className="reports-panel-heading">
            <div>
              <h2>Schedule utilization</h2>
              <p>Appointment activity in the selected period</p>
            </div>
            <span className="reports-panel-tag">SCHEDULE</span>
          </div>

          <div className="reports-patient-total">
            <strong>{totalAppointments}</strong>
            <span>Scheduled appointments</span>
          </div>

          <div className="reports-schedule-summary">
            <div className="reports-schedule-stat">
              <strong>{evaluationCount}</strong>
              <span>Evaluations</span>
            </div>
            <div className="reports-schedule-stat">
              <strong>{followUpCount}</strong>
              <span>Follow-ups</span>
            </div>
            <div className="reports-schedule-stat">
              <strong>{progressCount}</strong>
              <span>Progress checks</span>
            </div>
          </div>

          <div className="reports-panel-heading" style={{ marginBottom: 12 }}>
            <div>
              <h2 style={{ fontSize: 13 }}>Sample operational snapshot</h2>
              <p>Existing demo workspace metrics</p>
            </div>
          </div>

          <div className="reports-stat-row">
            <span>Schedule utilization</span>
            <strong>86%</strong>
          </div>
          <div className="reports-bar-track">
            <div
              className="reports-bar-fill"
              style={{ width: '86%', background: '#267C70' }}
            />
          </div>

          <div className="reports-stat-row" style={{ marginTop: 17 }}>
            <span>Open time slots</span>
            <strong>4</strong>
          </div>
        </article>
      </section>

      <article className="reports-panel" style={{ marginBottom: 20 }}>
        <div className="reports-panel-heading">
          <div>
            <h2>Appointment activity</h2>
            <p>Scheduled appointments included in this reporting period</p>
          </div>
          <span className="reports-panel-tag">
            {filteredAppointments.length} APPOINTMENTS
          </span>
        </div>

        {filteredAppointments.length > 0 ? (
          <div className="reports-appointment-list">
            {filteredAppointments.map((appointment, index) => (
              <div
                className="reports-appointment-row"
                key={`${appointment.date}-${appointment.time}-${index}`}
              >
                <span>
                  <strong>{appointment.name}</strong>
                  <span> · {appointment.type}</span>
                </span>
                <span className="reports-appointment-time">
                  {formatReportDate(appointment.date)} · {appointment.time}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="reports-empty">
            No appointments are recorded for this reporting period.
          </div>
        )}
      </article>

      <p className="reports-footnote">
        VEGA demo reporting uses fictional sample records. Patient activity
        reflects the current sample directory, while referral, task, and
        appointment counts respond to the selected reporting period. Schedule
        utilization and open availability are illustrative operational metrics
        carried over from the demo workspace; they are not calculated from
        appointment capacity. Changes to tasks are reflected during this
        session only.
      </p>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}


function SettingsPage() {
  const [practice, setPractice] = useState({
    name: 'Northstar Physical Therapy',
    phone: '(248) 555-0142',
    email: 'hello@northstarpt.example',
    address: '1250 Main Street, Suite 200',
    city: 'Milford, MI 48380',
    website: 'www.northstarpt.example',
  })

  const [officeHours, setOfficeHours] = useState([
    { day: 'Monday', enabled: true, open: '08:00', close: '17:00' },
    { day: 'Tuesday', enabled: true, open: '08:00', close: '17:00' },
    { day: 'Wednesday', enabled: true, open: '08:00', close: '17:00' },
    { day: 'Thursday', enabled: true, open: '08:00', close: '17:00' },
    { day: 'Friday', enabled: true, open: '08:00', close: '15:00' },
    { day: 'Saturday', enabled: false, open: '09:00', close: '13:00' },
    { day: 'Sunday', enabled: false, open: '09:00', close: '13:00' },
  ])

  const [notifications, setNotifications] = useState({
    appointments: true,
    referrals: true,
    tasks: true,
    dailySummary: false,
  })

  const [preferences, setPreferences] = useState({
    appointmentDuration: '60',
    weekStarts: 'Monday',
    compactView: false,
  })

  const [saved, setSaved] = useState(false)

  const updatePractice = (field: keyof typeof practice, value: string) => {
    setPractice({ ...practice, [field]: value })
    setSaved(false)
  }

  const updateHours = (
    index: number,
    field: 'enabled' | 'open' | 'close',
    value: boolean | string,
  ) => {
    setOfficeHours(
      officeHours.map((day, i) =>
        i === index ? { ...day, [field]: value } : day,
      ),
    )
    setSaved(false)
  }

  const updateNotification = (field: keyof typeof notifications) => {
    setNotifications({
      ...notifications,
      [field]: !notifications[field],
    })
    setSaved(false)
  }

  return (
    <div className="settings-page">
      <style>{`
        .settings-page {
          color: #172b3a;
          padding-bottom: 40px;
        }

        .settings-page * {
          box-sizing: border-box;
        }

        .settings-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
        }

        .settings-eyebrow {
          color: #267c70;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.3px;
          margin-bottom: 9px;
        }

        .settings-header h1 {
          font-size: 27px;
          font-weight: 750;
          letter-spacing: -0.8px;
          margin: 0 0 7px;
        }

        .settings-header p {
          color: #82909a;
          font-size: 13px;
          margin: 0;
        }

        .settings-save {
          border: none;
          border-radius: 7px;
          background: #267c70;
          color: white;
          padding: 11px 18px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s;
        }

        .settings-save:hover {
          background: #1d655b;
        }

        .settings-save:disabled {
          opacity: 0.7;
          cursor: default;
        }

        .settings-save-message {
          color: #267c70;
          font-size: 12px;
          font-weight: 650;
          margin: -12px 0 20px;
        }

        .settings-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
        }

        .settings-card {
          background: #ffffff;
          border: 1px solid #e6ebe9;
          border-radius: 10px;
          padding: 23px;
        }

        .settings-card-heading {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          margin-bottom: 22px;
        }

        .settings-card-icon {
          width: 37px;
          height: 37px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: #e9f2ef;
          color: #267c70;
          font-size: 17px;
        }

        .settings-card-heading h2 {
          font-size: 15px;
          font-weight: 750;
          margin: 1px 0 5px;
        }

        .settings-card-heading p {
          color: #89959c;
          font-size: 11px;
          line-height: 1.5;
          margin: 0;
        }

        .settings-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .settings-field.full {
          grid-column: 1 / -1;
        }

        .settings-field label {
          color: #53636d;
          font-size: 11px;
          font-weight: 700;
        }

        .settings-field input,
        .settings-field select {
          width: 100%;
          min-width: 0;
          height: 39px;
          padding: 0 11px;
          border: 1px solid #dfe6e3;
          border-radius: 6px;
          background: #ffffff;
          color: #263b48;
          font: inherit;
          font-size: 12px;
          outline: none;
        }

        .settings-field input:focus,
        .settings-field select:focus {
          border-color: #267c70;
          box-shadow: 0 0 0 2px rgba(38, 124, 112, 0.1);
        }

        .settings-hours {
          display: flex;
          flex-direction: column;
        }

        .settings-hour-row {
          display: grid;
          grid-template-columns: minmax(105px, 1fr) 90px 18px 90px;
          align-items: center;
          gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid #edf0ef;
        }

        .settings-hour-row:last-child {
          border-bottom: none;
        }

        .settings-day {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #344854;
          font-size: 12px;
          font-weight: 650;
        }

        .settings-day input,
        .settings-toggle input {
          accent-color: #267c70;
          width: 15px;
          height: 15px;
          cursor: pointer;
        }

        .settings-hour-row input[type="time"] {
          width: 100%;
          min-width: 0;
          height: 34px;
          border: 1px solid #e1e7e4;
          border-radius: 5px;
          padding: 0 5px;
          color: #344854;
          background: #fff;
          font: inherit;
          font-size: 11px;
        }

        .settings-hour-row input:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        .settings-hour-separator {
          color: #a1aaa9;
          text-align: center;
          font-size: 11px;
        }

        .settings-toggle-list {
          display: flex;
          flex-direction: column;
        }

        .settings-toggle {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          padding: 15px 0;
          border-bottom: 1px solid #edf0ef;
          cursor: pointer;
        }

        .settings-toggle:last-child {
          border-bottom: none;
        }

        .settings-toggle-copy {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .settings-toggle-copy strong {
          color: #344854;
          font-size: 12px;
          font-weight: 700;
        }

        .settings-toggle-copy span {
          color: #89959c;
          font-size: 11px;
          line-height: 1.4;
        }

        .settings-toggle input {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
        }

        .settings-preferences-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .settings-demo-note {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 14px 16px;
          border-radius: 7px;
          background: #f4f7f6;
          color: #71817f;
          font-size: 11px;
          line-height: 1.6;
          margin-top: 20px;
        }

        .settings-demo-note strong {
          color: #267c70;
        }

        @media (max-width: 650px) {
          .settings-header {
            flex-direction: column;
          }

          .settings-form-grid,
          .settings-preferences-grid {
            grid-template-columns: 1fr;
          }

          .settings-field.full {
            grid-column: auto;
          }

          .settings-card {
            padding: 17px;
          }

          .settings-hour-row {
            grid-template-columns: minmax(85px, 1fr) 78px 12px 78px;
            gap: 6px;
          }

          .settings-day {
            gap: 5px;
            font-size: 11px;
          }
        }
      `}</style>

      <div className="settings-header">
        <div>
          <div className="settings-eyebrow">PRACTICE CONFIGURATION</div>
          <h1>Settings</h1>
          <p>Manage your practice details and workspace preferences.</p>
        </div>

        <button
          className="settings-save"
          onClick={() => setSaved(true)}
        >
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="settings-save-message">
          ✓ Your demo settings have been saved for this session.
        </div>
      )}

      <div className="settings-layout">
        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">⌂</div>
            <div>
              <h2>Practice Profile</h2>
              <p>Basic information associated with your practice.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field full">
              <label>Practice Name</label>
              <input
                value={practice.name}
                onChange={(e) => updatePractice('name', e.target.value)}
              />
            </div>

            <div className="settings-field">
              <label>Phone Number</label>
              <input
                value={practice.phone}
                onChange={(e) => updatePractice('phone', e.target.value)}
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                value={practice.email}
                onChange={(e) => updatePractice('email', e.target.value)}
              />
            </div>

            <div className="settings-field full">
              <label>Street Address</label>
              <input
                value={practice.address}
                onChange={(e) => updatePractice('address', e.target.value)}
              />
            </div>

            <div className="settings-field">
              <label>City, State, ZIP</label>
              <input
                value={practice.city}
                onChange={(e) => updatePractice('city', e.target.value)}
              />
            </div>

            <div className="settings-field">
              <label>Website</label>
              <input
                value={practice.website}
                onChange={(e) => updatePractice('website', e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">◷</div>
            <div>
              <h2>Office Hours</h2>
              <p>Set the days and hours your practice is available.</p>
            </div>
          </div>

          <div className="settings-hours">
            {officeHours.map((day, index) => (
              <div className="settings-hour-row" key={day.day}>
                <label className="settings-day">
                  <input
                    type="checkbox"
                    checked={day.enabled}
                    onChange={(e) =>
                      updateHours(index, 'enabled', e.target.checked)
                    }
                  />
                  {day.day}
                </label>

                <input
                  type="time"
                  value={day.open}
                  disabled={!day.enabled}
                  onChange={(e) =>
                    updateHours(index, 'open', e.target.value)
                  }
                />

                <span className="settings-hour-separator">to</span>

                <input
                  type="time"
                  value={day.close}
                  disabled={!day.enabled}
                  onChange={(e) =>
                    updateHours(index, 'close', e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">♧</div>
            <div>
              <h2>Notifications</h2>
              <p>Choose which activity updates appear in your workspace.</p>
            </div>
          </div>

          <div className="settings-toggle-list">
            <label className="settings-toggle">
              <div className="settings-toggle-copy">
                <strong>Appointment Updates</strong>
                <span>Receive updates when appointments are added or changed.</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.appointments}
                onChange={() => updateNotification('appointments')}
              />
            </label>

            <label className="settings-toggle">
              <div className="settings-toggle-copy">
                <strong>New Referrals</strong>
                <span>Stay informed when new referrals enter your pipeline.</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.referrals}
                onChange={() => updateNotification('referrals')}
              />
            </label>

            <label className="settings-toggle">
              <div className="settings-toggle-copy">
                <strong>Task Reminders</strong>
                <span>Show reminders for upcoming and overdue tasks.</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.tasks}
                onChange={() => updateNotification('tasks')}
              />
            </label>

            <label className="settings-toggle">
              <div className="settings-toggle-copy">
                <strong>Daily Practice Summary</strong>
                <span>Receive a daily overview of practice activity.</span>
              </div>
              <input
                type="checkbox"
                checked={notifications.dailySummary}
                onChange={() => updateNotification('dailySummary')}
              />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-card-icon">⚙</div>
            <div>
              <h2>Workspace Preferences</h2>
              <p>Adjust the default behavior of your VEGA workspace.</p>
            </div>
          </div>

          <div className="settings-preferences-grid">
            <div className="settings-field">
              <label>Default Appointment Duration</label>
              <select
                value={preferences.appointmentDuration}
                onChange={(e) => {
                  setPreferences({
                    ...preferences,
                    appointmentDuration: e.target.value,
                  })
                  setSaved(false)
                }}
              >
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
                <option value="90">90 minutes</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Week Starts On</label>
              <select
                value={preferences.weekStarts}
                onChange={(e) => {
                  setPreferences({
                    ...preferences,
                    weekStarts: e.target.value,
                  })
                  setSaved(false)
                }}
              >
                <option value="Monday">Monday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>
          </div>

          <div className="settings-toggle-list">
            <label className="settings-toggle">
              <div className="settings-toggle-copy">
                <strong>Compact Workspace View</strong>
                <span>Use a denser layout to fit more information on screen.</span>
              </div>
              <input
                type="checkbox"
                checked={preferences.compactView}
                onChange={(e) => {
                  setPreferences({
                    ...preferences,
                    compactView: e.target.checked,
                  })
                  setSaved(false)
                }}
              />
            </label>
          </div>
        </section>
      </div>


      <div className="settings-demo-note">
        <span>ⓘ</span>
        <span>
          <strong>Demo environment:</strong> Settings are interactive and can
          be edited during this session. Changes are held in local application
          state and are not connected to a database or permanently stored.
        </span>
      </div>

      <div className="settings-footer-actions">
        <button
          className="settings-save"
          onClick={() => setSaved(true)}
        >
          Save Changes
        </button>
      </div>

    </div>
  )
}


function NewPatientForm({
  onSave,
  onCancel,
}: {
  onSave: (patient: Omit<PatientRecord, 'id' | 'lastVisit' | 'status'>) => void
  onCancel: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [assignedPhysician, setAssignedPhysician] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    onSave({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      assignedPhysician,
    })
  }

  return (
    <div className="patient-modal-overlay" onMouseDown={onCancel}>
      <section
        className="patient-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-patient-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="patient-modal-heading">
          <div>
            <div className="eyebrow">PATIENT MANAGEMENT</div>
            <h2 id="new-patient-title">Add a new patient</h2>
            <p>Enter the patient's contact information and assign a physician.</p>
          </div>

          <button
            className="patient-modal-close"
            type="button"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="patient-form-fields">
            <div className="patient-form-field">
              <label htmlFor="new-patient-name">Patient name <span>*</span></label>
              <input
                id="new-patient-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter full name"
                required
                autoFocus
              />
            </div>

            <div className="patient-form-field">
              <label htmlFor="new-patient-email">Email address <span>*</span></label>
              <input
                id="new-patient-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="patient-form-field">
              <label htmlFor="new-patient-phone">Phone number <span>*</span></label>
              <input
                id="new-patient-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="(555) 000-0000"
                required
              />
            </div>

            <div className="patient-form-field">
              <label htmlFor="new-patient-physician">Assigned physician <span>*</span></label>
              <select
                id="new-patient-physician"
                value={assignedPhysician}
                onChange={(event) => setAssignedPhysician(event.target.value)}
                required
              >
                <option value="">Select a physician</option>
                {physicianDirectory.map((physician) => (
                  <option key={physician.id} value={physician.name}>
                    {physician.name} — {physician.specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="patient-form-note">
            <span>ⓘ</span>
            New patients will be added with Active status.
          </div>

          <div className="patient-form-actions">
            <button
              className="secondary-button"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button className="primary-button" type="submit">
              Save patient
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}


export default App
