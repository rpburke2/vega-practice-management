
import { useState } from 'react'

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
    sampleAppointments.filter(
      (appointment) => appointment.date === formatDateKey(date),
    ),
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
              <div
                className={`calendar-day ${isWednesday ? 'current-day' : ''}`}
                key={dateKey}
              >
                <div className="calendar-day-heading">
                  <span>
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <strong>{date.getDate()}</strong>
                  {isWednesday && <small>Today</small>}
                </div>

                <div className="calendar-day-appointments">
                  {dayAppointments.length > 0 ? (
                    dayAppointments.map((appointment) => (
                      <article
                        className={`calendar-appointment ${appointment.color}`}
                        key={`${appointment.date}-${appointment.time}-${appointment.name}`}
                      >
                        <strong>{appointment.time}</strong>
                        <span className="calendar-appointment-name">
                          {appointment.name}
                        </span>
                        <span>{appointment.type}</span>
                        <small>{appointment.duration}</small>
                      </article>
                    ))
                  ) : (
                    <div className="calendar-no-appointments">
                      No appointments
                    </div>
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
