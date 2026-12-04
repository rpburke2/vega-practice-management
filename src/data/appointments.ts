export type AppointmentColor = 'sage' | 'blue' | 'peach' | 'amber'

export type DashboardAppointment = {
  time: string
  name: string
  type: string
  color: AppointmentColor
}

export const dashboardAppointments: DashboardAppointment[] = [
  {
    time: '9:00 AM',
    name: 'Olivia Bennett',
    type: 'Initial evaluation',
    color: 'sage',
  },
  {
    time: '10:30 AM',
    name: 'Noah Williams',
    type: 'Follow-up visit',
    color: 'blue',
  },
  {
    time: '11:15 AM',
    name: 'Emma Davis',
    type: 'Follow-up visit',
    color: 'peach',
  },
  {
    time: '1:00 PM',
    name: 'Liam Anderson',
    type: 'Progress check',
    color: 'sage',
  },
]

export type ScheduleAppointmentRecord = {
  id: string
  patientId?: string
  date: string
  time: string
  name: string
  type: string
  color: AppointmentColor
  duration: string
  physician: string
}

export const initialScheduleAppointments: ScheduleAppointmentRecord[] = [
  {
    id: 'APT-1001',
    patientId: 'PT-1048',
    date: '2026-11-30',
    time: '9:00 AM',
    name: 'Sarah Mitchell',
    type: 'Initial evaluation',
    color: 'sage',
    duration: '60 min',
    physician: 'Dr. James Carter',
  },
  {
    id: 'APT-1002',
    patientId: 'PT-1047',
    date: '2026-11-30',
    time: '10:30 AM',
    name: 'Michael Brooks',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. Melissa Grant',
  },
  {
    id: 'APT-1003',
    patientId: 'PT-1046',
    date: '2026-11-30',
    time: '1:00 PM',
    name: 'Olivia Bennett',
    type: 'Progress check',
    color: 'peach',
    duration: '45 min',
    physician: 'Dr. Priya Shah',
  },
  {
    id: 'APT-1004',
    patientId: 'PT-1045',
    date: '2026-12-01',
    time: '9:30 AM',
    name: 'Noah Williams',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. James Carter',
  },
  {
    id: 'APT-1005',
    patientId: 'PT-1044',
    date: '2026-12-01',
    time: '11:00 AM',
    name: 'Emma Davis',
    type: 'Initial evaluation',
    color: 'sage',
    duration: '60 min',
    physician: 'Dr. Daniel Kim',
  },
  {
    id: 'APT-1006',
    patientId: 'PT-1043',
    date: '2026-12-01',
    time: '2:00 PM',
    name: 'Liam Anderson',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. Melissa Grant',
  },
  {
    id: 'APT-1007',
    patientId: 'PT-1046',
    date: '2026-12-02',
    time: '9:00 AM',
    name: 'Olivia Bennett',
    type: 'Initial evaluation',
    color: 'sage',
    duration: '60 min',
    physician: 'Dr. Priya Shah',
  },
  {
    id: 'APT-1008',
    patientId: 'PT-1045',
    date: '2026-12-02',
    time: '10:30 AM',
    name: 'Noah Williams',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. James Carter',
  },
  {
    id: 'APT-1009',
    patientId: 'PT-1044',
    date: '2026-12-02',
    time: '11:15 AM',
    name: 'Emma Davis',
    type: 'Follow-up visit',
    color: 'peach',
    duration: '30 min',
    physician: 'Dr. Daniel Kim',
  },
  {
    id: 'APT-1010',
    patientId: 'PT-1043',
    date: '2026-12-02',
    time: '1:00 PM',
    name: 'Liam Anderson',
    type: 'Progress check',
    color: 'sage',
    duration: '45 min',
    physician: 'Dr. Melissa Grant',
  },
  {
    id: 'APT-1011',
    patientId: 'PT-1048',
    date: '2026-12-03',
    time: '9:30 AM',
    name: 'Sarah Mitchell',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. James Carter',
  },
  {
    id: 'APT-1012',
    patientId: 'PT-1047',
    date: '2026-12-03',
    time: '11:00 AM',
    name: 'Michael Brooks',
    type: 'Progress check',
    color: 'peach',
    duration: '45 min',
    physician: 'Dr. Melissa Grant',
  },
  {
    id: 'APT-1013',
    patientId: 'PT-1045',
    date: '2026-12-03',
    time: '2:30 PM',
    name: 'Noah Williams',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. Priya Shah',
  },
  {
    id: 'APT-1014',
    patientId: 'PT-1044',
    date: '2026-12-04',
    time: '10:00 AM',
    name: 'Emma Davis',
    type: 'Follow-up visit',
    color: 'blue',
    duration: '30 min',
    physician: 'Dr. Daniel Kim',
  },
  {
    id: 'APT-1015',
    patientId: 'PT-1046',
    date: '2026-12-04',
    time: '1:30 PM',
    name: 'Olivia Bennett',
    type: 'Progress check',
    color: 'peach',
    duration: '45 min',
    physician: 'Dr. Priya Shah',
  },
]