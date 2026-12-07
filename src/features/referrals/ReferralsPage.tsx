
import { useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import type {
  ReferralRecord,
  ReferralStatus,
} from '../../data/referrals'

import NewReferralForm from './NewReferralForm'

type ReferralsPageProps = {
  referralRecords: ReferralRecord[]
  setReferralRecords: Dispatch<SetStateAction<ReferralRecord[]>>
}

function ReferralsPage({
  referralRecords,
  setReferralRecords,
}: ReferralsPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showNewReferralForm, setShowNewReferralForm] = useState(false)

  const referralStatuses: ('All' | ReferralStatus)[] = [
    'All',
    'New',
    'Under Review',
    'Ready to Schedule',
    'Scheduled',
    'Closed',
  ]

  const editableStatuses: ReferralStatus[] = [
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

  const countByStatus = (status: ReferralStatus) =>
    referralRecords.filter((referral) => referral.status === status).length

  function handleStatusChange(
    referralId: string,
    newStatus: ReferralStatus,
  ) {
    setReferralRecords((currentRecords) =>
      currentRecords.map((referral) =>
        referral.id === referralId
          ? { ...referral, status: newStatus }
          : referral,
      ),
    )
  }

  function handleNewReferral(
    referralDetails: Omit<ReferralRecord, 'id' | 'status'>,
  ) {
    setReferralRecords((currentRecords) => {
      const highestId = currentRecords.reduce((highest, referral) => {
        const numericId = Number(referral.id.replace('RF-', ''))

        return Number.isFinite(numericId)
          ? Math.max(highest, numericId)
          : highest
      }, 0)

      const newReferral: ReferralRecord = {
        ...referralDetails,
        id: `RF-${String(highestId + 1).padStart(4, '0')}`,
        status: 'New',
      }

      return [newReferral, ...currentRecords]
    })

    setSearchTerm('')
    setStatusFilter('All')
    setShowNewReferralForm(false)
  }

  if (showNewReferralForm) {
    return (
      <NewReferralForm
        onSave={handleNewReferral}
        onCancel={() => setShowNewReferralForm(false)}
      />
    )
  }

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
          onClick={() => setShowNewReferralForm(true)}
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
                    <div className="referral-patient-name">
                      {referral.patient}
                    </div>
                    <div className="referral-practice">
                      {referral.practice}
                    </div>
                  </td>

                  <td>{referral.provider}</td>

                  <td>{referral.received}</td>

                  <td>{referral.source}</td>

                  <td>
                    <select
                      className={`referral-status ${referral.status
                        .toLowerCase()
                        .replaceAll(' ', '-')}`}
                      value={referral.status}
                      onChange={(event) =>
                        handleStatusChange(
                          referral.id,
                          event.target.value as ReferralStatus,
                        )
                      }
                      aria-label={`Update status for ${referral.patient}`}
                    >
                      {editableStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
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

export default ReferralsPage
