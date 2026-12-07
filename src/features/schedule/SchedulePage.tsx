
import { useState, type FormEvent, type Dispatch, type SetStateAction } from 'react'
import type { PatientRecord } from '../../data/patients'
import type { ScheduleAppointmentRecord } from '../../data/appointments'
import { physicianDirectory } from '../../data/physicians'

const START_HOUR = 9
const END_HOUR = 17
const HOUR_HEIGHT = 60
const SLOT_HEIGHT = HOUR_HEIGHT / 4
const TRACK_HEIGHT = (END_HOUR - START_HOUR) * HOUR_HEIGHT
const DEMO_TODAY = '2026-12-02'

const appointmentTypes = [
  'Initial Evaluation',
  'Follow-up',
  'Progress Check',
]

const appointmentDurations = ['15', '30', '45', '60']

type SchedulePageProps = {
  onViewPatientProfile: (patientId: string) => void
  patientRecords: PatientRecord[]
  appointmentRecords: ScheduleAppointmentRecord[]
  setAppointmentRecords: Dispatch<SetStateAction<ScheduleAppointmentRecord[]>>
}

function SchedulePage({
  onViewPatientProfile,
  patientRecords,
  appointmentRecords,
  setAppointmentRecords,
}: SchedulePageProps) {
  const [weekStart, setWeekStart] = useState(new Date(2026, 10, 30))

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSummaryOpen, setIsSummaryOpen] = useState(false)
  const [isCancelConfirmationOpen, setIsCancelConfirmationOpen] = useState(false)

  const [editingAppointmentId, setEditingAppointmentId] =
    useState<string | null>(null)
  const [selectedAppointmentId, setSelectedAppointmentId] =
    useState<string | null>(null)

  const [selectedDate, setSelectedDate] = useState('2026-11-30')
  const [selectedTime, setSelectedTime] = useState('9:00 AM')
  const [selectedPatientId, setSelectedPatientId] = useState(
    patientRecords[0]?.id ?? '',
  )
  const [selectedType, setSelectedType] = useState('Follow-up')
  const [selectedDuration, setSelectedDuration] = useState('30')
  const [selectedPhysician, setSelectedPhysician] = useState(
    physicianDirectory[0]?.name ?? '',
  )

  const [formError, setFormError] = useState('')

  const weekDays = Array.from({ length: 5 }, (_, index) => {
    const date = new Date(weekStart)
    date.setDate(weekStart.getDate() + index)
    return date
  })

  const selectedAppointment = appointmentRecords.find(
    (appointment) => appointment.id === selectedAppointmentId,
  )

  const selectedAppointmentPatient = selectedAppointment
    ? patientRecords.find(
        (patient) =>
          patient.id === selectedAppointment.patientId ||
          patient.name === selectedAppointment.name,
      )
    : undefined

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const formatDisplayDate = (dateKey: string) => {
    const [year, month, day] = dateKey.split('-').map(Number)

    return new Date(year, month - 1, day).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatWeekRange = () => {
    const first = weekDays[0]
    const last = weekDays[4]

    const firstMonth = first.toLocaleDateString('en-US', {
      month: 'short',
    })
    const lastMonth = last.toLocaleDateString('en-US', {
      month: 'short',
    })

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

  const parseTime = (time: string) => {
    const match = time.trim().toUpperCase().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/)

    if (!match) return null

    let hour = Number(match[1])
    const minutes = Number(match[2])

    if (match[3] === 'PM' && hour !== 12) hour += 12
    if (match[3] === 'AM' && hour === 12) hour = 0

    return hour * 60 + minutes
  }

  const formatTime = (totalMinutes: number) => {
    const hour = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const period = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12

    return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`
  }

  const getDurationMinutes = (duration: string) => {
    const match = duration.match(/\d+/)
    return match ? Number(match[0]) : 30
  }

  const getAppointmentPosition = (time: string, duration: string) => {
    const totalMinutes = parseTime(time)

    if (totalMinutes === null) {
      return { top: 0, height: SLOT_HEIGHT }
    }

    const startMinutes = START_HOUR * 60
    const top = ((totalMinutes - startMinutes) / 60) * HOUR_HEIGHT
    const durationMinutes = getDurationMinutes(duration)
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

  const getTypeColor = (type: string) => {
    if (type === 'Follow-up') return 'blue'
    if (type === 'Progress Check') return 'peach'
    return 'sage'
  }

  const getDayAppointments = (dateKey: string) =>
    appointmentRecords.filter((appointment) => appointment.date === dateKey)

  const isSlotOccupied = (dateKey: string, slotStart: number) => {
    const slotEnd = slotStart + 15

    return getDayAppointments(dateKey).some((appointment) => {
      const appointmentStart = parseTime(appointment.time)

      if (appointmentStart === null) return false

      const appointmentEnd =
        appointmentStart + getDurationMinutes(appointment.duration)

      return appointmentStart < slotEnd && appointmentEnd > slotStart
    })
  }

  const openAppointmentModal = (date: string, time: string) => {
    setEditingAppointmentId(null)
    setIsCancelConfirmationOpen(false)
    setSelectedDate(date)
    setSelectedTime(time)
    setSelectedPatientId(patientRecords[0]?.id ?? '')
    setSelectedType('Follow-up')
    setSelectedDuration('30')
    setSelectedPhysician(physicianDirectory[0]?.name ?? '')
    setFormError('')
    setIsModalOpen(true)
  }

  const openAppointmentSummary = (appointment: ScheduleAppointmentRecord) => {
    setSelectedAppointmentId(appointment.id)
    setIsCancelConfirmationOpen(false)
    setIsSummaryOpen(true)
  }

  const closeAppointmentSummary = () => {
    setIsSummaryOpen(false)
    setSelectedAppointmentId(null)
    setIsCancelConfirmationOpen(false)
  }

  const openEditAppointment = (appointment: ScheduleAppointmentRecord) => {
    const matchingPatient = patientRecords.find(
      (patient) =>
        patient.id === appointment.patientId ||
        patient.name === appointment.name,
    )

    setEditingAppointmentId(appointment.id)
    setSelectedDate(appointment.date)
    setSelectedTime(appointment.time)
    setSelectedPatientId(matchingPatient?.id ?? '')
    setSelectedType(appointment.type)
    setSelectedDuration(String(getDurationMinutes(appointment.duration)))
    setSelectedPhysician(appointment.physician)
    setFormError('')
    setIsCancelConfirmationOpen(false)
    setIsSummaryOpen(false)
    setIsModalOpen(true)
  }

  const openNewAppointment = () => {
    const date = formatDateKey(weekDays[0])
    const dayAppointments = getDayAppointments(date)

    let availableTime = START_HOUR * 60

    while (availableTime < END_HOUR * 60) {
      const occupied = dayAppointments.some((appointment) => {
        const start = parseTime(appointment.time)

        if (start === null) return false

        const end = start + getDurationMinutes(appointment.duration)

        return start <= availableTime && end > availableTime
      })

      if (!occupied) break

      availableTime += 15
    }

    openAppointmentModal(date, formatTime(availableTime))
  }

  const closeAppointmentModal = () => {
    setIsModalOpen(false)
    setEditingAppointmentId(null)
    setFormError('')
    setIsCancelConfirmationOpen(false)
  }

  const saveAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    const patient = patientRecords.find(
      (record) => record.id === selectedPatientId,
    )

    const startMinutes = parseTime(selectedTime)

    if (!patient || startMinutes === null) {
      setFormError('Please select a valid patient and appointment time.')
      return
    }

    if (!selectedPhysician) {
      setFormError('Please select a physician.')
      return
    }

    const durationMinutes = Number(selectedDuration)
    const endMinutes = startMinutes + durationMinutes

    if (
      startMinutes < START_HOUR * 60 ||
      endMinutes > END_HOUR * 60
    ) {
      setFormError('Appointments must fit within the 9:00 AM–5:00 PM schedule.')
      return
    }

    const hasConflict = appointmentRecords.some((appointment) => {
      if (appointment.date !== selectedDate) return false
      if (appointment.id === editingAppointmentId) return false

      const existingStart = parseTime(appointment.time)

      if (existingStart === null) return false

      const existingEnd =
        existingStart + getDurationMinutes(appointment.duration)

      return startMinutes < existingEnd && endMinutes > existingStart
    })

    if (hasConflict) {
      setFormError(
        'This appointment overlaps an existing appointment. Please choose another time.',
      )
      return
    }

    if (editingAppointmentId) {
      setAppointmentRecords((current) =>
        current.map((appointment) =>
          appointment.id === editingAppointmentId
            ? {
                ...appointment,
                patientId: patient.id,
                date: selectedDate,
                time: selectedTime,
                name: patient.name,
                type: selectedType,
                color: getTypeColor(selectedType),
                duration: `${durationMinutes} min`,
                physician: selectedPhysician,
              }
            : appointment,
        ),
      )
    } else {
      const newAppointment: ScheduleAppointmentRecord = {
        id: `APT-${Date.now()}`,
        patientId: patient.id,
        date: selectedDate,
        time: selectedTime,
        name: patient.name,
        type: selectedType,
        color: getTypeColor(selectedType),
        duration: `${durationMinutes} min`,
        physician: selectedPhysician,
      }

      setAppointmentRecords((current) => [...current, newAppointment])
    }

    closeAppointmentModal()
  }

  const confirmCancelAppointment = () => {
    if (!selectedAppointmentId) return

    setAppointmentRecords((current) =>
      current.filter(
        (appointment) => appointment.id !== selectedAppointmentId,
      ),
    )

    closeAppointmentSummary()
    closeAppointmentModal()
  }

  const hours = Array.from(
    { length: END_HOUR - START_HOUR + 1 },
    (_, index) => index,
  )

  const quarterHourSlots = Array.from(
    { length: (END_HOUR - START_HOUR) * 4 },
    (_, index) => index,
  )

  const summaryAppointments = getDayAppointments(DEMO_TODAY)
  const summaryBookedMinutes = summaryAppointments.reduce(
    (total, appointment) =>
      total + getDurationMinutes(appointment.duration),
    0,
  )
  const totalAvailableMinutes = (END_HOUR - START_HOUR) * 60
  const openTimeSlotCount = quarterHourSlots.filter(
    (slotIndex) =>
      !isSlotOccupied(
        DEMO_TODAY,
        START_HOUR * 60 + slotIndex * 15,
      ),
  ).length
  const scheduleUtilization = Math.round(
    (summaryBookedMinutes / totalAvailableMinutes) * 100,
  )

  const weekAppointments = weekDays.flatMap((date) =>
    getDayAppointments(formatDateKey(date)),
  )

  return (
    <div className="dashboard schedule-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">APPOINTMENT COORDINATION</div>
          <h1>Schedule</h1>
          <p>See what's happening across your practice this week.</p>
        </div>

        <button
          className="primary-button"
          type="button"
          onClick={openNewAppointment}
        >
          ＋ <span>New appointment</span>
        </button>
      </section>

      <section className="schedule-summary" aria-label="Schedule overview">
        <article className="schedule-summary-card">
          <span className="schedule-summary-icon teal">▦</span>
          <div>
            <strong>{summaryAppointments.length}</strong>
            <span>Appointments today</span>
          </div>
        </article>

        <article className="schedule-summary-card">
          <span className="schedule-summary-icon amber">◷</span>
          <div>
            <strong>{openTimeSlotCount}</strong>
            <span>Open time slots</span>
          </div>
        </article>

        <article className="schedule-summary-card">
          <span className="schedule-summary-icon blue">◎</span>
          <div>
            <strong>{scheduleUtilization}%</strong>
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
              const dayAppointments = getDayAppointments(dateKey)
              const isWednesday = dateKey === DEMO_TODAY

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
                    {quarterHourSlots.map((slotIndex) => {
                      const slotStart =
                        START_HOUR * 60 + slotIndex * 15
                      const occupied = isSlotOccupied(dateKey, slotStart)
                      const slotTime = formatTime(slotStart)

                      return (
                        <button
                          className="calendar-open-slot-button"
                          type="button"
                          key={slotIndex}
                          disabled={occupied}
                          aria-label={
                            occupied
                              ? `Unavailable at ${slotTime} on ${dateKey}`
                              : `Create appointment at ${slotTime} on ${dateKey}`
                          }
                          onClick={() =>
                            openAppointmentModal(dateKey, slotTime)
                          }
                          style={{
                            top: `${slotIndex * SLOT_HEIGHT}px`,
                            height: `${SLOT_HEIGHT}px`,
                          }}
                        />
                      )
                    })}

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
                            role="button"
                            tabIndex={0}
                            aria-label={`View appointment for ${appointment.name} at ${appointment.time}`}
                            onClick={() => openAppointmentSummary(appointment)}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault()
                                openAppointmentSummary(appointment)
                              }
                            }}
                            style={{
                              position: 'absolute',
                              top: `${position.top}px`,
                              left: '4px',
                              right: '4px',
                              height: `${position.height}px`,
                              zIndex: 2,
                              cursor: 'pointer',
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

      {isSummaryOpen && selectedAppointment && (
        <div className="appointment-modal-overlay">
          <section
            className="appointment-modal appointment-summary-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-summary-title"
          >
            <div className="appointment-modal-header">
              <div>
                <div className="eyebrow">APPOINTMENT DETAILS</div>
                <h2 id="appointment-summary-title">Appointment summary</h2>
                <p>Review the appointment and related patient information.</p>
              </div>

              <button
                type="button"
                className="appointment-modal-close"
                onClick={closeAppointmentSummary}
                aria-label="Close appointment summary"
              >
                ×
              </button>
            </div>

            <div className="appointment-summary-patient">
              <div>
                <span className="eyebrow">PATIENT</span>
                <h3>{selectedAppointment.name}</h3>
                {selectedAppointmentPatient && (
                  <span>{selectedAppointmentPatient.id}</span>
                )}
              </div>

              {selectedAppointmentPatient && (
                <button
                  type="button"
                  className="patient-profile-link"
                  onClick={() =>
                    onViewPatientProfile(selectedAppointmentPatient.id)
                  }
                >
                  View patient profile →
                </button>
              )}
            </div>

            <div className="appointment-summary-details">
              <div>
                <span className="eyebrow">DATE</span>
                <strong>
                  {formatDisplayDate(selectedAppointment.date)}
                </strong>
              </div>

              <div>
                <span className="eyebrow">START TIME</span>
                <strong>{selectedAppointment.time}</strong>
              </div>

              <div>
                <span className="eyebrow">DURATION</span>
                <strong>{selectedAppointment.duration}</strong>
              </div>

              <div>
                <span className="eyebrow">APPOINTMENT TYPE</span>
                <strong>{selectedAppointment.type}</strong>
              </div>

              <div>
                <span className="eyebrow">PHYSICIAN</span>
                <strong>{selectedAppointment.physician}</strong>
              </div>

              <div>
                <span className="eyebrow">APPOINTMENT ID</span>
                <strong>{selectedAppointment.id}</strong>
              </div>
            </div>

            {isCancelConfirmationOpen ? (
              <>
                <p className="appointment-form-error" role="alert">
                  Are you sure you want to cancel this appointment? This action
                  cannot be undone.
                </p>

                <div className="appointment-modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setIsCancelConfirmationOpen(false)}
                  >
                    Keep appointment
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={confirmCancelAppointment}
                    style={{
                      color: '#a34e4e',
                      borderColor: '#e7caca',
                      background: '#fcf2f2',
                    }}
                  >
                    Yes, cancel appointment
                  </button>
                </div>
              </>
            ) : (
              <div className="appointment-modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setIsCancelConfirmationOpen(true)}
                  style={{
                    marginRight: 'auto',
                    color: '#a34e4e',
                  }}
                >
                  Cancel appointment
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeAppointmentSummary}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="primary-button"
                  onClick={() => openEditAppointment(selectedAppointment)}
                >
                  Edit appointment
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {isModalOpen && (
        <div className="appointment-modal-overlay">
          <section
            className="appointment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-modal-title"
          >
            <div className="appointment-modal-header">
              <div>
                <div className="eyebrow">APPOINTMENT COORDINATION</div>
                <h2 id="appointment-modal-title">
                  {editingAppointmentId ? 'Edit appointment' : 'New appointment'}
                </h2>
                <p>
                  {editingAppointmentId
                    ? 'Update the appointment details below.'
                    : 'Add an appointment to the weekly schedule.'}
                </p>
              </div>

              <button
                type="button"
                className="appointment-modal-close"
                onClick={closeAppointmentModal}
                aria-label="Close appointment form"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveAppointment}>
              <div className="appointment-form-grid">
                <label>
                  Patient
                  <select
                    value={selectedPatientId}
                    onChange={(event) =>
                      setSelectedPatientId(event.target.value)
                    }
                    required
                  >
                    <option value="">Select a patient</option>
                    {patientRecords.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name} ({patient.id})
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Appointment type
                  <select
                    value={selectedType}
                    onChange={(event) => setSelectedType(event.target.value)}
                    required
                  >
                    {appointmentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Date
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.target.value)}
                    required
                  />
                </label>

                <label>
                  Start time
                  <select
                    value={selectedTime}
                    onChange={(event) => setSelectedTime(event.target.value)}
                    required
                  >
                    {quarterHourSlots.map((slotIndex) => {
                      const time = formatTime(
                        START_HOUR * 60 + slotIndex * 15,
                      )

                      return (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      )
                    })}
                  </select>
                </label>

                <label>
                  Duration
                  <select
                    value={selectedDuration}
                    onChange={(event) =>
                      setSelectedDuration(event.target.value)
                    }
                    required
                  >
                    {appointmentDurations.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration} minutes
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Physician
                  <select
                    value={selectedPhysician}
                    onChange={(event) =>
                      setSelectedPhysician(event.target.value)
                    }
                    required
                  >
                    <option value="">Select a physician</option>
                    {physicianDirectory.map((physician) => (
                      <option key={physician.id} value={physician.name}>
                        {physician.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {formError && (
                <p className="appointment-form-error" role="alert">
                  {formError}
                </p>
              )}

              <div className="appointment-modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeAppointmentModal}
                >
                  Close
                </button>

                <button type="submit" className="primary-button">
                  {editingAppointmentId
                    ? 'Save changes'
                    : 'Save appointment'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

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
