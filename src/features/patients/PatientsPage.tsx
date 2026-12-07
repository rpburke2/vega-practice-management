
import { useState } from 'react'
import type { PatientRecord } from '../../data/patients'

type PatientsPageProps = {
  patientRecords: PatientRecord[]
  onNewPatient: () => void
  onViewPatientProfile: (patientId: string) => void
}

function PatientsPage({
  patientRecords,
  onNewPatient,
  onViewPatientProfile,
}: PatientsPageProps) {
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

        <button
          className="primary-button"
          type="button"
          onClick={onNewPatient}
        >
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
                    <button
                      type="button"
                      className="patient-profile-link"
                      onClick={() => onViewPatientProfile(patient.id)}
                    >
                      {patient.name}
                    </button>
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
          Showing {filteredPatients.length} of {patientRecords.length} patients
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

export default PatientsPage
