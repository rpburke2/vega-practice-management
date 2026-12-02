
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

const patientRecords = [
  {
    id: 'PT-1048',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '(555) 204-1182',
    lastVisit: 'Dec 1, 2026',
    status: 'Active',
  },
  {
    id: 'PT-1047',
    name: 'Michael Brooks',
    email: 'michael.brooks@example.com',
    phone: '(555) 204-1183',
    lastVisit: 'Nov 30, 2026',
    status: 'Active',
  },
  {
    id: 'PT-1046',
    name: 'Olivia Bennett',
    email: 'olivia.bennett@example.com',
    phone: '(555) 204-1184',
    lastVisit: 'Nov 28, 2026',
    status: 'Active',
  },
  {
    id: 'PT-1045',
    name: 'Noah Williams',
    email: 'noah.williams@example.com',
    phone: '(555) 204-1185',
    lastVisit: 'Nov 26, 2026',
    status: 'Active',
  },
  {
    id: 'PT-1044',
    name: 'Emma Davis',
    email: 'emma.davis@example.com',
    phone: '(555) 204-1186',
    lastVisit: 'Nov 24, 2026',
    status: 'Inactive',
  },
  {
    id: 'PT-1043',
    name: 'Liam Anderson',
    email: 'liam.anderson@example.com',
    phone: '(555) 204-1187',
    lastVisit: 'Nov 21, 2026',
    status: 'Active',
  },
]

const referralRecords = [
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
  const openTaskCount = taskRecords.filter((task) => !task.completed).length

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="brand-name">VEGA</span>
        </div>

        <div className="practice-switcher">
          <div className="practice-avatar">N</div>
          <div className="practice-info">
            <strong>Northstar PT</strong>
            <span>Practice workspace</span>
          </div>
          <span className="switcher-chevron">⌄</span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              className={`nav-item ${activePage === item.label ? 'active' : ''}`}
              key={item.label}
              onClick={() => setActivePage(item.label)}
              type="button"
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
            <a href="#">Visit help center <span>↗</span></a>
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
            <button className="icon-button" aria-label="Notifications">
              ♧<i />
            </button>
            <div className="topbar-avatar">JD</div>
          </div>
        </header>

        {activePage === 'Dashboard' ? (
          <DashboardPage
            onViewTasks={() => setActivePage('Tasks')}
            onExploreAssistant={() => setActivePage('Assistant')}
          />
        ) : activePage === 'Patients' ? (
          <PatientsPage />
        ) : activePage === 'Schedule' ? (
          <SchedulePage />
        ) : activePage === 'Referrals' ? (
          <ReferralsPage />
        ) : activePage === 'Tasks' ? (
          <TasksPage taskRecords={taskRecords} setTaskRecords={setTaskRecords} />
        ) : activePage === 'Assistant' ? (
          <AssistantPage taskRecords={taskRecords} onNavigate={setActivePage} />
        ) : (
          <ComingSoonPage page={activePage} />
        )}
      </main>
    </div>
  )
}

function DashboardPage({
  onViewTasks,
  onExploreAssistant,
}: {
  onViewTasks: () => void
  onExploreAssistant: () => void
}) {
  return (
    <div className="dashboard">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">YOUR PRACTICE AT A GLANCE</div>
          <h1>Good morning, Jordan <span>✳</span></h1>
          <p>Here's what's happening at your practice today.</p>
        </div>
        <button className="primary-button">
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
            <button className="tasks-view-link" type="button" onClick={onViewTasks}>All tasks <span>→</span></button>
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

          <button className="secondary-button" type="button" onClick={onViewTasks}>＋ View task workspace</button>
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
            <button className="assistant-button" type="button" onClick={onExploreAssistant}>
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

function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPatients = patientRecords.filter((patient) => {
    const search = searchTerm.toLowerCase()

    return (
      patient.name.toLowerCase().includes(search) ||
      patient.id.toLowerCase().includes(search) ||
      patient.email.toLowerCase().includes(search)
    )
  })

  return (
    <div className="dashboard patient-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PATIENT MANAGEMENT</div>
          <h1>Patients</h1>
          <p>Manage your patient directory and contact information.</p>
        </div>
        <button className="primary-button">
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

        <div className="patient-search">
          <input
            type="search"
            placeholder="Search by patient name, ID, or email..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search patients"
          />
        </div>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Patient ID</th>
                <th>Phone</th>
                <th>Last visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="patient-name">{patient.name}</div>
                    <div className="patient-email">{patient.email}</div>
                  </td>
                  <td>{patient.id}</td>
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
              No patients match your search.
            </div>
          )}
        </div>

        <div className="patient-table-footer">
          Showing {filteredPatients.length} of {patientRecords.length} sample patients
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}



function ReferralsPage() {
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
        <button className="primary-button" type="button">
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

function SchedulePage() {
  const [weekStart, setWeekStart] = useState(new Date(2026, 10, 30))

  const sampleAppointments = [
    { date: '2026-11-30', time: '9:00 AM', name: 'Sarah Mitchell', type: 'Initial evaluation', color: 'sage', duration: '60 min' },
    { date: '2026-11-30', time: '10:30 AM', name: 'Michael Brooks', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-11-30', time: '1:00 PM', name: 'Olivia Bennett', type: 'Progress check', color: 'peach', duration: '45 min' },
    { date: '2026-12-01', time: '9:30 AM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-01', time: '11:00 AM', name: 'Emma Davis', type: 'Initial evaluation', color: 'sage', duration: '60 min' },
    { date: '2026-12-01', time: '2:00 PM', name: 'Liam Anderson', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-02', time: '9:00 AM', name: 'Olivia Bennett', type: 'Initial evaluation', color: 'sage', duration: '60 min' },
    { date: '2026-12-02', time: '10:30 AM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-02', time: '11:15 AM', name: 'Emma Davis', type: 'Follow-up visit', color: 'peach', duration: '30 min' },
    { date: '2026-12-02', time: '1:00 PM', name: 'Liam Anderson', type: 'Progress check', color: 'sage', duration: '45 min' },
    { date: '2026-12-03', time: '9:30 AM', name: 'Sarah Mitchell', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-03', time: '11:00 AM', name: 'Michael Brooks', type: 'Progress check', color: 'peach', duration: '45 min' },
    { date: '2026-12-03', time: '2:30 PM', name: 'Noah Williams', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-04', time: '10:00 AM', name: 'Emma Davis', type: 'Follow-up visit', color: 'blue', duration: '30 min' },
    { date: '2026-12-04', time: '1:30 PM', name: 'Olivia Bennett', type: 'Progress check', color: 'peach', duration: '45 min' },
  ]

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

  const weekAppointments = weekDays.flatMap((date) =>
    sampleAppointments.filter((appointment) => appointment.date === formatDateKey(date)),
  )

  return (
    <div className="dashboard schedule-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">APPOINTMENT COORDINATION</div>
          <h1>Schedule</h1>
          <p>See what's happening across your practice this week.</p>
        </div>
        <button className="primary-button" type="button">
          ＋ <span>New appointment</span>
        </button>
      </section>

      <section className="schedule-summary" aria-label="Schedule overview">
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon teal">▦</span>
          <div>
            <strong>18</strong>
            <span>Appointments today</span>
          </div>
        </article>
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon amber">◷</span>
          <div>
            <strong>4</strong>
            <span>Open time slots</span>
          </div>
        </article>
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon blue">◎</span>
          <div>
            <strong>86%</strong>
            <span>Schedule utilization</span>
          </div>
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

        <div className="calendar-legend">
          <span><i className="legend-dot sage" /> Initial evaluation</span>
          <span><i className="legend-dot blue" /> Follow-up</span>
          <span><i className="legend-dot peach" /> Progress check</span>
        </div>

        <div className="weekly-calendar">
          {weekDays.map((date) => {
            const dateKey = formatDateKey(date)
            const dayAppointments = sampleAppointments.filter(
              (appointment) => appointment.date === dateKey,
            )
            const isWednesday = dateKey === '2026-12-02'

            return (
              <div className={`calendar-day ${isWednesday ? 'current-day' : ''}`} key={dateKey}>
                <div className="calendar-day-heading">
                  <span>{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                  <strong>{date.getDate()}</strong>
                  {isWednesday && <small>Today</small>}
                </div>

                <div className="calendar-day-appointments">
                  {dayAppointments.length > 0 ? (
                    dayAppointments.map((appointment) => (
                      <article className={`calendar-appointment ${appointment.color}`} key={`${appointment.date}-${appointment.time}-${appointment.name}`}>
                        <strong>{appointment.time}</strong>
                        <span className="calendar-appointment-name">{appointment.name}</span>
                        <span>{appointment.type}</span>
                        <small>{appointment.duration}</small>
                      </article>
                    ))
                  ) : (
                    <div className="calendar-no-appointments">No appointments</div>
                  )}
                  <div className="calendar-open-slot">
                    <span>＋</span> Open availability
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="calendar-footer">
          <span>Showing {weekAppointments.length} scheduled appointments</span>
          <span>Sample schedule · Demo workspace</span>
        </div>
      </section>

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
  onNavigate,
}: {
  taskRecords: TaskRecord[]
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

function ComingSoonPage({ page }: { page: string }) {
  return (
    <div className="dashboard coming-soon-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">VEGA WORKSPACE</div>
          <h1>{page}</h1>
          <p>This area is part of the VEGA practice management workspace.</p>
        </div>
      </section>

      <section className="panel coming-soon-panel">
        <div className="assistant-symbol">✳</div>
        <h2>{page} is coming soon.</h2>
        <p>
          We're building a more organized way to manage your practice.
          This section will be available in a future development step.
        </p>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}

export default App
