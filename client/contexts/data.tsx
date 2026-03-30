import React, { createContext, useContext, useState, ReactNode } from 'react';

export type BloodType = 'O+' | 'O-' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-';
export type Specialization = 'Cardiology' | 'General Practice' | 'Blood Bank' | 'Internal Medicine' | 'Surgery';
export type AppointmentType = 'Blood Donation' | 'Check-up' | 'Consultation' | 'Follow-up';

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodType: BloodType;
  age: number;
  address: string;
  medicalHistory: string[];
  lastVisit: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: Specialization;
  experience: number;
  hospitalAffiliation: string;
  schedule: {
    day: string;
    startTime: string;
    endTime: string;
    available: boolean;
  }[];
  rating: number;
}

export interface BloodDonor {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodType: BloodType;
  age: number;
  donationCount: number;
  lastDonation: string;
  nextEligible: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

export interface BloodAlert {
  id: string;
  bloodType: BloodType;
  unitsNeeded: number;
  hospital: string;
  reason: string;
  createdAt: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Active' | 'Fulfilled' | 'Cancelled';
}

export interface BloodRequest {
  id: string;
  bloodType: BloodType;
  patientName: string;
  hospital: string;
  units: number;
  reason: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
  createdAt: string;
  status: 'Open' | 'Fulfilled' | 'Partial';
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: AppointmentType;
  location: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface DataContextType {
  patients: Patient[];
  doctors: Doctor[];
  donors: BloodDonor[];
  alerts: BloodAlert[];
  requests: BloodRequest[];
  appointments: Appointment[];
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  addDoctor: (doctor: Omit<Doctor, 'id'>) => void;
  updateDoctor: (id: string, doctor: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  addDonor: (donor: Omit<BloodDonor, 'id'>) => void;
  updateDonor: (id: string, donor: Partial<BloodDonor>) => void;
  addAlert: (alert: Omit<BloodAlert, 'id'>) => void;
  updateAlert: (id: string, alert: Partial<BloodAlert>) => void;
  addRequest: (request: Omit<BloodRequest, 'id'>) => void;
  updateRequest: (id: string, request: Partial<BloodRequest>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  cancelAppointment: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialPatients: Patient[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '555-0101',
    bloodType: 'O+',
    age: 45,
    address: '123 Main St, City',
    medicalHistory: ['Hypertension', 'Type 2 Diabetes'],
    lastVisit: '2024-03-01',
  },
  {
    id: '2',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    phone: '555-0102',
    bloodType: 'A-',
    age: 32,
    address: '456 Oak Ave, City',
    medicalHistory: ['Asthma'],
    lastVisit: '2024-03-05',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael@example.com',
    phone: '555-0103',
    bloodType: 'B+',
    age: 56,
    address: '789 Pine Rd, City',
    medicalHistory: ['Heart Disease', 'Hypertension'],
    lastVisit: '2024-02-28',
  },
];

const initialDoctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah@hospital.com',
    phone: '555-1001',
    specialization: 'Cardiology',
    experience: 12,
    hospitalAffiliation: 'City Hospital',
    schedule: [
      { day: 'Monday', startTime: '09:00', endTime: '17:00', available: true },
      { day: 'Tuesday', startTime: '09:00', endTime: '17:00', available: true },
      { day: 'Wednesday', startTime: '09:00', endTime: '12:00', available: true },
      { day: 'Thursday', startTime: '14:00', endTime: '17:00', available: true },
      { day: 'Friday', startTime: '09:00', endTime: '17:00', available: true },
    ],
    rating: 4.8,
  },
  {
    id: 'd2',
    name: 'Dr. Michael Chen',
    email: 'michael@hospital.com',
    phone: '555-1002',
    specialization: 'Blood Bank',
    experience: 8,
    hospitalAffiliation: 'Central Medical Center',
    schedule: [
      { day: 'Monday', startTime: '08:00', endTime: '16:00', available: true },
      { day: 'Wednesday', startTime: '08:00', endTime: '16:00', available: true },
      { day: 'Friday', startTime: '08:00', endTime: '16:00', available: true },
    ],
    rating: 4.9,
  },
  {
    id: 'd3',
    name: 'Dr. Emily Watson',
    email: 'emily@hospital.com',
    phone: '555-1003',
    specialization: 'General Practice',
    experience: 15,
    hospitalAffiliation: 'St. Mary Hospital',
    schedule: [
      { day: 'Monday', startTime: '09:00', endTime: '18:00', available: true },
      { day: 'Tuesday', startTime: '09:00', endTime: '18:00', available: true },
      { day: 'Wednesday', startTime: '09:00', endTime: '18:00', available: true },
      { day: 'Thursday', startTime: '09:00', endTime: '18:00', available: true },
      { day: 'Friday', startTime: '09:00', endTime: '18:00', available: true },
    ],
    rating: 4.7,
  },
];

const initialDonors: BloodDonor[] = [
  {
    id: 'bd1',
    name: 'Alex Rodriguez',
    email: 'alex@example.com',
    phone: '555-2001',
    bloodType: 'O+',
    age: 28,
    donationCount: 5,
    lastDonation: '2024-02-15',
    nextEligible: '2024-04-15',
    status: 'Active',
  },
  {
    id: 'bd2',
    name: 'Sarah Martinez',
    email: 'sarah@example.com',
    phone: '555-2002',
    bloodType: 'AB+',
    age: 35,
    donationCount: 3,
    lastDonation: '2024-01-20',
    nextEligible: '2024-03-20',
    status: 'Active',
  },
  {
    id: 'bd3',
    name: 'James Thompson',
    email: 'james@example.com',
    phone: '555-2003',
    bloodType: 'B-',
    age: 42,
    donationCount: 8,
    lastDonation: '2024-03-01',
    nextEligible: '2024-05-01',
    status: 'Active',
  },
];

const initialAlerts: BloodAlert[] = [
  {
    id: 'a1',
    bloodType: 'O-',
    unitsNeeded: 10,
    hospital: 'Central Hospital',
    reason: 'Emergency surgery',
    createdAt: '2024-03-10',
    urgency: 'Critical',
    status: 'Active',
  },
  {
    id: 'a2',
    bloodType: 'AB+',
    unitsNeeded: 5,
    hospital: 'St. Mary Hospital',
    reason: 'Routine stock replenishment',
    createdAt: '2024-03-09',
    urgency: 'Medium',
    status: 'Active',
  },
];

const initialRequests: BloodRequest[] = [
  {
    id: 'r1',
    bloodType: 'O+',
    patientName: 'Robert Johnson',
    hospital: 'City Hospital',
    units: 2,
    reason: 'Post-surgery transfusion',
    urgency: 'High',
    createdAt: '2024-03-10',
    status: 'Open',
  },
  {
    id: 'r2',
    bloodType: 'A-',
    patientName: 'Lisa Anderson',
    hospital: 'Community Health Center',
    units: 1,
    reason: 'Anemia treatment',
    urgency: 'Medium',
    createdAt: '2024-03-08',
    status: 'Partial',
  },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [donors, setDonors] = useState<BloodDonor[]>(initialDonors);
  const [alerts, setAlerts] = useState<BloodAlert[]>(initialAlerts);
  const [requests, setRequests] = useState<BloodRequest[]>(initialRequests);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const addPatient = (patient: Omit<Patient, 'id'>) => {
    setPatients([...patients, { ...patient, id: Date.now().toString() }]);
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(patients.map(p => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePatient = (id: string) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  const addDoctor = (doctor: Omit<Doctor, 'id'>) => {
    setDoctors([...doctors, { ...doctor, id: Date.now().toString() }]);
  };

  const updateDoctor = (id: string, updates: Partial<Doctor>) => {
    setDoctors(doctors.map(d => (d.id === id ? { ...d, ...updates } : d)));
  };

  const deleteDoctor = (id: string) => {
    setDoctors(doctors.filter(d => d.id !== id));
  };

  const addDonor = (donor: Omit<BloodDonor, 'id'>) => {
    setDonors([...donors, { ...donor, id: Date.now().toString() }]);
  };

  const updateDonor = (id: string, updates: Partial<BloodDonor>) => {
    setDonors(donors.map(d => (d.id === id ? { ...d, ...updates } : d)));
  };

  const addAlert = (alert: Omit<BloodAlert, 'id'>) => {
    setAlerts([...alerts, { ...alert, id: Date.now().toString() }]);
  };

  const updateAlert = (id: string, updates: Partial<BloodAlert>) => {
    setAlerts(alerts.map(a => (a.id === id ? { ...a, ...updates } : a)));
  };

  const addRequest = (request: Omit<BloodRequest, 'id'>) => {
    setRequests([...requests, { ...request, id: Date.now().toString() }]);
  };

  const updateRequest = (id: string, updates: Partial<BloodRequest>) => {
    setRequests(requests.map(r => (r.id === id ? { ...r, ...updates } : r)));
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    setAppointments([...appointments, { ...appointment, id: Date.now().toString() }]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(appointments.map(a => (a.id === id ? { ...a, ...updates } : a)));
  };

  const cancelAppointment = (id: string) => {
    updateAppointment(id, { status: 'Cancelled' });
  };

  return (
    <DataContext.Provider
      value={{
        patients,
        doctors,
        donors,
        alerts,
        requests,
        appointments,
        addPatient,
        updatePatient,
        deletePatient,
        addDoctor,
        updateDoctor,
        deleteDoctor,
        addDonor,
        updateDonor,
        addAlert,
        updateAlert,
        addRequest,
        updateRequest,
        addAppointment,
        updateAppointment,
        cancelAppointment,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
