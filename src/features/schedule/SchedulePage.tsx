
import { useState } from 'react'
import { initialScheduleAppointments } from '../../data/appointments'

const START_HOUR = 9
const END_HOUR = 17
const HOUR_HEIGHT = 60
const SLOT_HEIGHT = HOUR_HEIGHT / 4
const TRACK_HEIGHT = (END_HOUR - START_HOUR) * HOUR_HEIGHT

function SchedulePage() {
  const [weekStart, setWeekStart] = useState(new Date(2026, 10, 30))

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
    initialScheduleAppointments.filter(
      (appointment) => appointment.date === formatDateKey(date),
    ),
  )

  const getAppointmentPosition = (time: string, duration: string) => {
    const normalizedTime = time.trim().toUpperCase()
    const match = normalizedTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/)

    if (!match) {
      return { top: 0, height: SLOT_HEIGHT }
    }

    let hour = Number(match[1])
    const minutes = Number(match[2])
    const period = match[3]

    if (period === 'PM' && hour !== 12) hour += 12
    if (period === 'AM' && hour === 12) hour = 0

    const totalMinutes = hour * 60 + minutes
    const startMinutes = START_HOUR * 60
    const top = ((totalMinutes - startMinutes) / 60) * HOUR_HEIGHT

    const durationMatch = duration.match(/\d+/)
    const durationMinutes = durationMatch ? Number(durationMatch[0]) : 30
    const height = Math.max(
      (durationMinutes / 60) * HOUR_HEIGHT,
      SLOT_HEIGHT,
    )

    return { top, height }
  }

  const formatHour = (hour: number) => {
    const period = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:00 ${period}`
  }

  const getAppointmentColor = (color: string) => {
    if (color === 'blue') return 'blue'
    if (color === 'peach' || color === 'amber') return 'peach'
    return 'sage'
  }

  const hours = Array.from(
    { length: END_HOUR - START_HOUR + 1 },
    (_, index) => index,
  )

  const quarterHourSlots = Array.from(
    { length: (END_HOUR - START_HOUR) * 4 },
    (_, index) => index,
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
            <button
              type="button"
              onClick={() => changeWeek(-1)}
              aria-label="Previous week"
            >
              ‹
            </button>

            <button
              type="button"
              className="calendar-today-button"
              onClick={goToToday}
            >
              Today
            </button>

            <button
              type="button"
              onClick={() => changeWeek(1)}
              aria-label="Next week"
            >
              ›
            </button>
          </div>
        </div>

        <div className="calendar-legend">
          <span>
            <i className="legend-dot sage" /> Initial evaluation
          </span>
          <span>
            <i className="legend-dot blue" /> Follow-up
          </span>
          <span>
            <i className="legend-dot peach" /> Progress check
          </span>
        </div>

        <div className="weekly-calendar-scroll">
          <div className="weekly-calendar-grid">
            <div className="calendar-time-column">
              <div className="calendar-time-heading">Time</div>

              <div
                className="calendar-time-track"
                style={{ height: `${TRACK_HEIGHT}px` }}
              >
                {hours.map((hourIndex) => {
                  const hour = START_HOUR + hourIndex

                  return (
                    <span
                      className="calendar-hour-label"
                      key={hour}
                      style={{ top: `${hourIndex * HOUR_HEIGHT}px` }}
                    >
                      {formatHour(hour)}
                    </span>
                  )
                })}
              </div>
            </div>

            {weekDays.map((date) => {
              const dateKey = formatDateKey(date)
              const dayAppointments = initialScheduleAppointments.filter(
                (appointment) => appointment.date === dateKey,
              )
              const isWednesday = dateKey === '2026-12-02'

              return (
                <div
                  className={`calendar-day-column ${isWednesday ? 'current-day' : ''}`}
                  key={dateKey}
                >
                  <div className="calendar-day-heading">
                    <span>
                      {date.toLocaleDateString('en-US', {
                        weekday: 'short',
                      })}
                    </span>

                    <strong>{date.getDate()}</strong>

                    {isWednesday && <small>Today</small>}
                  </div>

                  <div
                    className="calendar-day-track"
                    style={{ height: `${TRACK_HEIGHT}px` }}
                  >
                    {quarterHourSlots.map((slotIndex) => (
                      <button
                        className="calendar-open-slot-button"
                        type="button"
                        key={slotIndex}
                        disabled
                        aria-label={`Unavailable time slot on ${dateKey}`}
                        style={{
                          top: `${slotIndex * SLOT_HEIGHT}px`,
                          height: `${SLOT_HEIGHT}px`,
                        }}
                      />
                    ))}

                    {dayAppointments.length > 0 ? (
                      dayAppointments.map((appointment) => {
                        const position = getAppointmentPosition(
                          appointment.time,
                          appointment.duration,
                        )

                        return (
                          <article
                            className={`calendar-appointment ${getAppointmentColor(appointment.color)}`}
                            key={appointment.id}
                            style={{
                              position: 'absolute',
                              top: `${position.top}px`,
                              left: '4px',
                              right: '4px',
                              height: `${position.height}px`,
                              zIndex: 2,
                            }}
                            title={`${appointment.name} · ${appointment.type} · ${appointment.physician}`}
                          >
                            <div className="calendar-appointment-header">
                              <span className="calendar-appointment-name">
                                {appointment.name}
                              </span>

                              <strong>{appointment.time}</strong>
                            </div>

                            <span className="calendar-appointment-details">
                              {appointment.type} · {appointment.physician}
                            </span>
                          </article>
                        )
                      })
                    ) : (
                      <div className="calendar-empty-day-label">
                        No appointments
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="calendar-footer">
          <span>
            Showing {weekAppointments.length} scheduled appointments
          </span>
          <span>Sample schedule · Demo workspace</span>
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

export default SchedulePage
