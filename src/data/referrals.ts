
export type ReferralStatus =
  | 'New'
  | 'Under Review'
  | 'Ready to Schedule'
  | 'Scheduled'
  | 'Closed'

export type ReferralRecord = {
  id: string
  patient: string
  provider: string
  practice: string
  received: string
  source: string
  status: ReferralStatus
}

export const initialReferralRecords: ReferralRecord[] = [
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
