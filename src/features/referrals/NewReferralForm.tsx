
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ReferralRecord } from '../../data/referrals'

type NewReferralFormProps = {
  onSave: (referral: Omit<ReferralRecord, 'id' | 'status'>) => void
  onCancel: () => void
}

function NewReferralForm({ onSave, onCancel }: NewReferralFormProps) {
  const [patient, setPatient] = useState('')
  const [provider, setProvider] = useState('')
  const [practice, setPractice] = useState('')
  const [received, setReceived] = useState('')
  const [source, setSource] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !patient.trim() ||
      !provider.trim() ||
      !practice.trim() ||
      !received ||
      !source
    ) {
      setError('Please complete all required fields.')
      return
    }

    const receivedDate = new Date(`${received}T00:00:00`)

    if (Number.isNaN(receivedDate.getTime())) {
      setError('Please enter a valid received date.')
      return
    }

    onSave({
      patient: patient.trim(),
      provider: provider.trim(),
      practice: practice.trim(),
      received: receivedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      source,
    })
  }

  return (
    <div className="dashboard patient-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">REFERRAL MANAGEMENT</div>
          <h1>New referral</h1>
          <p>Add an incoming referral to your practice pipeline.</p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Referral information</h2>
            <p>Enter the patient and referring provider details.</p>
          </div>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="appointment-form-grid">
            <label>
              Patient name
              <input
                type="text"
                value={patient}
                onChange={(event) => setPatient(event.target.value)}
                placeholder="Patient full name"
                required
              />
            </label>

            <label>
              Referring provider
              <input
                type="text"
                value={provider}
                onChange={(event) => setProvider(event.target.value)}
                placeholder="Provider name"
                required
              />
            </label>

            <label className="full-width">
              Referring practice
              <input
                type="text"
                value={practice}
                onChange={(event) => setPractice(event.target.value)}
                placeholder="Practice or organization name"
                required
              />
            </label>

            <label>
              Date received
              <input
                type="date"
                value={received}
                onChange={(event) => setReceived(event.target.value)}
                required
              />
            </label>

            <label>
              Referral source
              <select
                value={source}
                onChange={(event) => setSource(event.target.value)}
                required
              >
                <option value="">Select a source</option>
                <option value="Physician">Physician</option>
                <option value="Provider">Provider</option>
                <option value="Self-referral">Self-referral</option>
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
              Submit referral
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

export default NewReferralForm
