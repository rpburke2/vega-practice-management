export type PatientRecord = {
  id: string
  name: string
  email: string
  phone: string
  lastVisit: string
  status: 'Active' | 'Inactive'
  assignedPhysician: string
}

export const initialPatientRecords: PatientRecord[] = [
  {
    id: 'PT-1048',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '(555) 204-1182',
    lastVisit: 'Dec 1, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. James Carter',
  },
  {
    id: 'PT-1047',
    name: 'Michael Brooks',
    email: 'michael.brooks@example.com',
    phone: '(555) 204-1183',
    lastVisit: 'Nov 30, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Melissa Grant',
  },
  {
    id: 'PT-1046',
    name: 'Olivia Bennett',
    email: 'olivia.bennett@example.com',
    phone: '(555) 204-1184',
    lastVisit: 'Nov 28, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Priya Shah',
  },
  {
    id: 'PT-1045',
    name: 'Noah Williams',
    email: 'noah.williams@example.com',
    phone: '(555) 204-1185',
    lastVisit: 'Nov 26, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. James Carter',
  },
  {
    id: 'PT-1044',
    name: 'Emma Davis',
    email: 'emma.davis@example.com',
    phone: '(555) 204-1186',
    lastVisit: 'Nov 24, 2026',
    status: 'Inactive',
    assignedPhysician: 'Dr. Daniel Kim',
  },
  {
    id: 'PT-1043',
    name: 'Liam Anderson',
    email: 'liam.anderson@example.com',
    phone: '(555) 204-1187',
    lastVisit: 'Nov 21, 2026',
    status: 'Active',
    assignedPhysician: 'Dr. Melissa Grant',
  },
]