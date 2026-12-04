export type PhysicianRecord = {
  id: string
  name: string
  specialty: string
}

export const physicianDirectory: PhysicianRecord[] = [
  {
    id: 'PHY-001',
    name: 'Dr. James Carter',
    specialty: 'Family Medicine',
  },
  {
    id: 'PHY-002',
    name: 'Dr. Melissa Grant',
    specialty: 'Orthopedics',
  },
  {
    id: 'PHY-003',
    name: 'Dr. Priya Shah',
    specialty: 'Sports Medicine',
  },
  {
    id: 'PHY-004',
    name: 'Dr. Daniel Kim',
    specialty: 'Neurology',
  },
]