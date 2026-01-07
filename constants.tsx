
import { Patient, ClinicalReport } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P001',
    name: 'Sarah Johnson',
    age: 45,
    gender: 'Female',
    bloodType: 'A+',
    lastVisit: '2023-10-24',
    condition: 'Hypertension',
    status: 'Stable',
    vitals: { heartRate: 72, bloodPressure: '120/80', oxygen: 98, temperature: 98.6 }
  },
  {
    id: 'P002',
    name: 'Robert Miller',
    age: 62,
    gender: 'Male',
    bloodType: 'O-',
    lastVisit: '2023-10-25',
    condition: 'Type 2 Diabetes',
    status: 'Monitoring',
    vitals: { heartRate: 85, bloodPressure: '145/95', oxygen: 96, temperature: 99.1 }
  },
  {
    id: 'P003',
    name: 'Emily Davis',
    age: 29,
    gender: 'Female',
    bloodType: 'B+',
    lastVisit: '2023-10-26',
    condition: 'Post-Op Recovery',
    status: 'Critical',
    vitals: { heartRate: 110, bloodPressure: '90/60', oxygen: 92, temperature: 101.5 }
  }
];

export const MOCK_TRENDS: ClinicalReport[] = [
  { date: 'Jan', metric: 'Glucose', value: 95 },
  { date: 'Feb', metric: 'Glucose', value: 102 },
  { date: 'Mar', metric: 'Glucose', value: 110 },
  { date: 'Apr', metric: 'Glucose', value: 98 },
  { date: 'May', metric: 'Glucose', value: 105 },
  { date: 'Jun', metric: 'Glucose', value: 115 },
];
