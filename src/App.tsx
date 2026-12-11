
import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './App.css'

import AppShell from './app/AppShell'

import DashboardPage from './features/dashboard/DashboardPage'
import PatientsPage from './features/patients/PatientsPage'
import NewPatientForm from './features/patients/NewPatientForm'
import SchedulePage from './features/schedule/SchedulePage'
import ReferralsPage from './features/referrals/ReferralsPage'
import TasksPage from './features/tasks/TasksPage'
import AssistantPage from './features/assistant/AssistantPage'
import ComingSoonPage from './components/ui/ComingSoonPage'

import { initialTaskRecords } from './data/tasks'
import {
  initialPatientRecords,
  type PatientRecord,
} from './data/patients'
import {
  initialScheduleAppointments,
  type ScheduleAppointmentRecord,
} from './data/appointments'
import {
  initialReferralRecords,
  type ReferralRecord,
} from './data/referrals'

function PatientProfilePage({
  patient,
  onBack,
}: {
  patient: PatientRecord
  onBack: () => void
}) {
  return (
    <div className="dashboard patient-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PATIENT MANAGEMENT</div>
          <h1>{patient.name}</h1>
          <p>Patient profile and practice information.</p>
        </div>

        <button
          className="secondary-button"
          type="button"
          onClick={onBack}
        >
          ← Back to Patients
        </button>
      </section>

      <section className="schedule-summary">
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon teal">◎</span>
          <div>
            <strong>{patient.id}</strong>
            <span>Patient ID</span>
          </div>
        </article>

        <article className="schedule-summary-card">
          <span className="schedule-summary-icon blue">◷</span>
          <div>
            <strong>{patient.lastVisit}</strong>
            <span>Last visit</span>
          </div>
        </article>

        <article className="schedule-summary-card">
          <span className="schedule-summary-icon amber">●</span>
          <div>
            <strong>{patient.status}</strong>
            <span>Patient status</span>
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Patient information</h2>
            <p>Contact details and assigned care provider.</p>
          </div>
        </div>

        <div className="patient-profile-details">
          <div>
            <span className="eyebrow">FULL NAME</span>
            <strong>{patient.name}</strong>
          </div>

          <div>
            <span className="eyebrow">PATIENT ID</span>
            <strong>{patient.id}</strong>
          </div>

          <div>
            <span className="eyebrow">EMAIL ADDRESS</span>
            <strong>{patient.email}</strong>
          </div>

          <div>
            <span className="eyebrow">PHONE NUMBER</span>
            <strong>{patient.phone}</strong>
          </div>

          <div>
            <span className="eyebrow">ASSIGNED PHYSICIAN</span>
            <strong>{patient.assignedPhysician}</strong>
          </div>

          <div>
            <span className="eyebrow">STATUS</span>
            <strong>
              <span className={`patient-status ${patient.status.toLowerCase()}`}>
                {patient.status}
              </span>
            </strong>
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>
          VEGA <span className="footer-dot">·</span> Your practice, in sync.
        </span>
        <span>
          Demo workspace <span className="footer-dot">·</span> Sample data
        </span>
      </footer>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [taskRecords, setTaskRecords] = useState(initialTaskRecords)

  const [patientRecords, setPatientRecords] = useState(initialPatientRecords)

  const [appointmentRecords, setAppointmentRecords] =
    useState<ScheduleAppointmentRecord[]>(initialScheduleAppointments)

  const [referralRecords, setReferralRecords] =
    useState<ReferralRecord[]>(initialReferralRecords)

  const [selectedPatient, setSelectedPatient] =
    useState<PatientRecord | null>(null)

  const [isCreatingPatient, setIsCreatingPatient] = useState(false)

  const openTaskCount = taskRecords.filter(
    (task) => !task.completed,
  ).length

  function handleViewPatientProfile(patientId: string) {
    const patient = patientRecords.find(
      (record) => record.id === patientId,
    )

    if (!patient) return

    setSelectedPatient(patient)
    setIsCreatingPatient(false)
    setActivePage('Patients')
  }

  function handleBackToPatients() {
    setSelectedPatient(null)
    setIsCreatingPatient(false)
    setActivePage('Patients')
  }

  function handleNewPatient() {
    setSelectedPatient(null)
    setIsCreatingPatient(true)
    setActivePage('Patients')
  }

  function handleCancelNewPatient() {
    setIsCreatingPatient(false)
    setActivePage('Patients')
  }

  function handleSaveNewPatient(
    patientDetails: Omit<PatientRecord, 'id'>,
  ) {
    const highestPatientNumber = patientRecords.reduce(
      (highest, patient) => {
        const patientNumber = Number(patient.id.replace('PT-', ''))
        return Math.max(highest, patientNumber)
      },
      0,
    )

    const newPatient: PatientRecord = {
      ...patientDetails,
      id: `PT-${String(highestPatientNumber + 1).padStart(4, '0')}`,
    }

    setPatientRecords((currentRecords) => [
      newPatient,
      ...currentRecords,
    ])

    setSelectedPatient(null)
    setIsCreatingPatient(false)
    setActivePage('Patients')
  }

  function renderPage() {
    switch (activePage) {
      case 'Dashboard':
        return (
          <DashboardPage
            onViewTasks={() => setActivePage('Tasks')}
            onExploreAssistant={() => setActivePage('Assistant')}
            onNewPatient={handleNewPatient}
            onViewSchedule={() => setActivePage('Schedule')}
            onViewReferrals={() => setActivePage('Referrals')}
            patientRecords={patientRecords}
            taskRecords={taskRecords}
            setTaskRecords={setTaskRecords}
            appointmentRecords={appointmentRecords}
            referralRecords={referralRecords}
          />
        )

      case 'Patients':
        if (isCreatingPatient) {
          return (
            <NewPatientForm
              onSave={handleSaveNewPatient}
              onCancel={handleCancelNewPatient}
            />
          )
        }

        return selectedPatient ? (
          <PatientProfilePage
            patient={selectedPatient}
            onBack={handleBackToPatients}
          />
        ) : (
          <PatientsPage
            patientRecords={patientRecords}
            onNewPatient={handleNewPatient}
            onViewPatientProfile={handleViewPatientProfile}
          />
        )

      case 'Schedule':
        return (
          <SchedulePage
            onViewPatientProfile={handleViewPatientProfile}
            patientRecords={patientRecords}
            appointmentRecords={appointmentRecords}
            setAppointmentRecords={
              setAppointmentRecords as Dispatch<
                SetStateAction<ScheduleAppointmentRecord[]>
              >
            }
          />
        )

      case 'Referrals':
        return (
          <ReferralsPage
            referralRecords={referralRecords}
            setReferralRecords={setReferralRecords}
          />
        )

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
            referralRecords={referralRecords}
            onNavigate={setActivePage}
          />
        )

      default:
        return <ComingSoonPage page={activePage} />
    }
  }

  return (
    <>
      <AppShell
        activePage={activePage}
        openTaskCount={openTaskCount}
        onNavigate={(page) => {
          setSelectedPatient(null)
          setIsCreatingPatient(false)
          setActivePage(page)
        }}
      >
        {renderPage()}
      </AppShell>

      <Analytics />
    </>
  )
}

export default App
