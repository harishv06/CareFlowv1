export type DoctorStatus = 'Available' | 'Busy' | 'Not Available';
export type LabTestStatus = 'Open' | 'Busy' | 'Closed';
export type EquipmentStatus = 'Operational' | 'Maintenance' | 'Out of Order';

export interface Doctor {
  id: number;
  name: string;
  department: string;
  status: DoctorStatus;
}

export interface Lab {
  id: number;
  name: string;
  testName: string;
  aiPredictedAvailability: LabTestStatus;
  currentAvailability: LabTestStatus;
  equipmentStatus: EquipmentStatus;
}

export const doctorsData: Doctor[] = [
  { id: 1, name: 'Dr. Anya Sharma', department: 'Cardiology', status: 'Available' },
  { id: 2, name: 'Dr. Vikram Singh', department: 'Neurology', status: 'Busy' },
  { id: 3, name: 'Dr. Priya Patel', department: 'Pediatrics', status: 'Available' },
  { id: 4, name: 'Dr. Rohan Gupta', department: 'Orthopedics', status: 'Not Available' },
];

export const labsData: Lab[] = [
  {
    id: 1,
    name: 'Hematology Lab',
    testName: 'Complete Blood Count (CBC)',
    aiPredictedAvailability: 'Open',
    currentAvailability: 'Open',
    equipmentStatus: 'Operational',
  },
  {
    id: 2,
    name: 'Biochemistry Lab',
    testName: 'Lipid Profile',
    aiPredictedAvailability: 'Busy',
    currentAvailability: 'Busy',
    equipmentStatus: 'Operational',
  },
  {
    id: 3,
    name: 'Microbiology Lab',
    testName: 'Urine Culture',
    aiPredictedAvailability: 'Open',
    currentAvailability: 'Open',
    equipmentStatus: 'Maintenance',
  },
  {
    id: 4,
    name: 'Radiology Dept',
    testName: 'X-Ray',
    aiPredictedAvailability: 'Closed',
    currentAvailability: 'Closed',
    equipmentStatus: 'Out of Order',
  },
];
