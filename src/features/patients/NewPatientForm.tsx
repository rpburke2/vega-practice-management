
import { useState } from 'react'
import type { FormEvent } from 'react'
import { physicianDirectory } from '../../data/physicians'
import type { PatientRecord } from '../../data/patients'

type NewPatientFormProps = {
  onSave: (patient: Omit<PatientRecord, 'id'>) => void
  onCancel: () => void
}

function NewPatientForm({ onSave, onCancel }: NewPatientFormProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [assignedPhysician, setAssignedPhysician] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !assignedPhysician
    ) {
      setError('Please complete all required fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    onSave({
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: phone.trim(),
      lastVisit: 'No visits yet',
      status: 'Active',
      assignedPhysician,
    })
  }

  return (
    <div className="dashboard patient-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PATIENT MANAGEMENT</div>
          <h1>New patient</h1>
          <p>Add a patient to your practice directory.</p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Patient information</h2>
            <p>Enter the patient's contact and care details.</p>
          </div>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="appointment-form-grid">
            <label>
              First name
              <input
                type="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                required
              />
            </label>

            <label>
              Last name
              <input
                type="text"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last name"
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="patient@example.com"
                required
              />
            </label>

            <label>
              Phone number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="(555) 000-0000"
                required
              />
            </label>

            <label className="full-width">
              Assigned physician
              <select
                value={assignedPhysician}
                onChange={(event) => setAssignedPhysician(event.target.value)}
                required
              >
                <option value="">Select a physician</option>
                {physicianDirectory.map((physician) => (
                  <option key={physician.id} value={physician.name}>
                    {physician.name} · {physician.specialty}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {error && (
            <p className="appointment-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="appointment-modal-actions">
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

export default NewPatientForm
