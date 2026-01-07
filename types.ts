
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  lastVisit: string;
  condition: string;
  status: 'Stable' | 'Critical' | 'Monitoring';
  vitals: {
    heartRate: number;
    bloodPressure: string;
    oxygen: number;
    temperature: number;
  };
}

export interface ClinicalReport {
  date: string;
  metric: string;
  value: number;
}
