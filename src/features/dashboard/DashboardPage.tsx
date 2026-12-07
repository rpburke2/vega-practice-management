
import type { Dispatch, SetStateAction } from 'react'

import type { PatientRecord } from '../../data/patients'
import type { TaskRecord } from '../../data/tasks'
import type { ScheduleAppointmentRecord } from '../../data/appointments'
import type { ReferralRecord } from '../../data/referrals'

type DashboardPageProps = {
  onViewTasks: () => void
  onExploreAssistant: () => void
  onNewPatient: () => void
  onViewSchedule: () => void
  onViewReferrals: () => void
  patientRecords: PatientRecord[]
  taskRecords: TaskRecord[]
  setTaskRecords: Dispatch<SetStateAction<TaskRecord[]>>
  appointmentRecords: ScheduleAppointmentRecord[]
  referralRecords: ReferralRecord[]
}

const DEMO_TODAY = '2026-12-02'
const DAILY_SCHEDULE_MINUTES = 8 * 60

function getTaskDueLabel(due: string) {
  if (due === DEMO_TODAY) return 'Today'

  const tomorrow = new Date(`${DEMO_TODAY}T12:00:00`)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const tomorrowDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, '0'),
    String(tomorrow.getDate()).padStart(2, '0'),
  ].join('-')

  if (due === tomorrowDate) return 'Tomorrow'

  if (due < DEMO_TODAY) return 'Overdue'

  return new Date(`${due}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

function getDurationMinutes(duration: string) {
  const match = duration.match(/\d+/)
  return match ? Number(match[0]) : 30
}

function getTimeInMinutes(time: string) {
  const match = time.trim().toUpperCase().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/)

  if (!match) return 0

  let hour = Number(match[1])
  const minutes = Number(match[2])

  if (match[3] === 'PM' && hour !== 12) hour += 12
  if (match[3] === 'AM' && hour === 12) hour = 0

  return hour * 60 + minutes
}

function DashboardPage({
  onViewTasks,
  onExploreAssistant,
  onNewPatient,
  onViewSchedule,
  onViewReferrals,
  patientRecords,
  taskRecords,
  setTaskRecords,
  appointmentRecords,
  referralRecords,
}: DashboardPageProps) {
  const activePatientCount = patientRecords.filter(
    (patient) => patient.status === 'Active',
  ).length

  const newReferralCount = referralRecords.filter(
    (referral) => referral.status === 'New',
  ).length

  const underReviewCount = referralRecords.filter(
    (referral) => referral.status === 'Under Review',
  ).length

  const readyToScheduleCount = referralRecords.filter(
    (referral) => referral.status === 'Ready to Schedule',
  ).length

  const referralActivityTotal =
    newReferralCount + underReviewCount + readyToScheduleCount

  const newReferralPercentage =
    referralActivityTotal > 0
      ? (newReferralCount / referralActivityTotal) * 100
      : 0

  const underReviewPercentage =
    referralActivityTotal > 0
      ? (underReviewCount / referralActivityTotal) * 100
      : 0

  const readyToSchedulePercentage =
    referralActivityTotal > 0
      ? (readyToScheduleCount / referralActivityTotal) * 100
      : 0

  const todayAppointments = appointmentRecords
    .filter((appointment) => appointment.date === DEMO_TODAY)
    .sort(
      (a, b) => getTimeInMinutes(a.time) - getTimeInMinutes(b.time),
    )

  const totalBookedMinutes = todayAppointments.reduce(
    (total, appointment) =>
      total + getDurationMinutes(appointment.duration),
    0,
  )

  const scheduleUtilization = Math.min(
    100,
    Math.round((totalBookedMinutes / DAILY_SCHEDULE_MINUTES) * 100),
  )

  const openTasks = taskRecords
    .filter((task) => !task.completed)
    .sort((a, b) => a.due.localeCompare(b.due))

  const highPriorityTaskCount = openTasks.filter(
    (task) => task.priority === 'High',
  ).length

  const visibleTasks = openTasks.slice(0, 3)

  function handleToggleTask(taskId: string) {
    setTaskRecords((currentRecords) =>
      currentRecords.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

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
          <div className="metric-value">{activePatientCount}</div>
          <div className="metric-foot">
            <span>Current directory</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>Appointments today</span>
            <span className="metric-icon blue">▦</span>
          </div>
          <div className="metric-value">{todayAppointments.length}</div>
          <div className="metric-foot">
            <span>Scheduled appointments</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>New referrals</span>
            <span className="metric-icon amber">↗</span>
          </div>
          <div className="metric-value">{newReferralCount}</div>
          <div className="metric-foot">
            <span>Current referral pipeline</span>
          </div>
        </article>

        <article className="metric-card">
          <div className="metric-top">
            <span>Schedule filled</span>
            <span className="metric-icon purple">◷</span>
          </div>
          <div className="metric-value">
            {scheduleUtilization}<span className="metric-percent">%</span>
          </div>
          <div className="metric-foot">
            <span>Based on booked time</span>
            <span className="progress-track">
              <span style={{ width: `${scheduleUtilization}%` }} />
            </span>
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
            <button
              className="tasks-view-link"
              type="button"
              onClick={onViewSchedule}
            >
              View schedule <span>→</span>
            </button>
          </div>

          <div className="schedule-date">
            <span>WED</span>
            <strong>02</strong>
            <span>DECEMBER 2026</span>
          </div>

          <div className="appointment-list">
            {todayAppointments.map((appointment) => (
              <div className="appointment" key={appointment.id}>
                <span className="appointment-time">{appointment.time}</span>
                <span className={`appointment-dot ${appointment.color}`} />
                <div className="appointment-details">
                  <strong>{appointment.name}</strong>
                  <span>{appointment.type}</span>
                </div>
                <span className="appointment-arrow">↗</span>
              </div>
            ))}

            {todayAppointments.length === 0 && (
              <div className="patient-empty">
                No appointments scheduled for today.
              </div>
            )}
          </div>

          <div className="schedule-footer">
            Showing {todayAppointments.length} scheduled appointments
            <button
              className="tasks-view-link"
              type="button"
              onClick={onViewSchedule}
            >
              See all
            </button>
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
            <strong>{openTasks.length} open tasks</strong>
            <span>{highPriorityTaskCount} high priority</span>
          </div>

          <div className="task-list">
            {visibleTasks.map((task) => (
              <div className="task-item" key={task.id}>
                <button
                  className="task-checkbox"
                  type="button"
                  aria-label={`Mark ${task.title} complete`}
                  aria-pressed={task.completed}
                  onClick={() => handleToggleTask(task.id)}
                />

                <div className="task-details">
                  <strong>{task.title}</strong>
                  <span>{task.description}</span>
                </div>

                <div className="task-meta">
                  <span
                    className={
                      task.priority === 'High'
                        ? 'priority-high'
                        : 'priority-normal'
                    }
                  >
                    {task.priority}
                  </span>
                  <span>{getTaskDueLabel(task.due)}</span>
                </div>
              </div>
            ))}

            {visibleTasks.length === 0 && (
              <div className="patient-empty">
                All caught up. No open tasks right now.
              </div>
            )}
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
            <button
              className="tasks-view-link"
              type="button"
              onClick={onViewReferrals}
            >
              View referrals <span>→</span>
            </button>
          </div>

          <div className="referral-stats">
            <div>
              <strong>{newReferralCount}</strong>
              <span>New</span>
            </div>
            <div>
              <strong>{underReviewCount}</strong>
              <span>Awaiting review</span>
            </div>
            <div>
              <strong>{readyToScheduleCount}</strong>
              <span>Ready to schedule</span>
            </div>
          </div>

          <div
            className="referral-bar"
            role="img"
            aria-label={`${newReferralCount} new, ${underReviewCount} awaiting review, and ${readyToScheduleCount} ready to schedule`}
          >
            <span style={{ width: `${newReferralPercentage}%` }} />
            <span style={{ width: `${underReviewPercentage}%` }} />
            <span style={{ width: `${readyToSchedulePercentage}%` }} />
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

export default DashboardPage
