export type Role = 'doctor' | 'receptionist' | 'admin';
export type SubscriptionPlan = 'free' | 'pro';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  subscriptionPlan: SubscriptionPlan;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  contact: string;
  createdBy: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  medicines: string[];
  instructions: string;
  notes?: string;
  createdAt: string;
}

export interface DiagnosisLog {
  id: string;
  patientId: string;
  symptoms: string;
  aiResponse: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
}

// Mock initial data
export const USERS: User[] = [
  { id: 'u1', name: 'Dr. Sarah Wilson', email: 'doctor@mediflow.com', role: 'doctor', subscriptionPlan: 'pro' },
  { id: 'u2', name: 'John Admin', email: 'admin@mediflow.com', role: 'admin', subscriptionPlan: 'pro' },
  { id: 'u3', name: 'Alice Receptionist', email: 'alice@mediflow.com', role: 'receptionist', subscriptionPlan: 'free' },
];

export const PATIENTS: Patient[] = [
  { id: 'p1', name: 'Robert Smith', age: 45, gender: 'male', contact: '+1234567890', createdBy: 'u3', createdAt: new Date(Date.now() - 10000000).toISOString() },
  { id: 'p2', name: 'Emma Johnson', age: 29, gender: 'female', contact: '+1987654321', createdBy: 'u3', createdAt: new Date(Date.now() - 5000000).toISOString() },
];

export const APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: 'p1', doctorId: 'u1', date: new Date().toISOString(), status: 'confirmed' },
  { id: 'a2', patientId: 'p2', doctorId: 'u1', date: new Date(Date.now() + 86400000).toISOString(), status: 'pending' },
];

export const PRESCRIPTIONS: Prescription[] = [
  { id: 'pr1', patientId: 'p1', doctorId: 'u1', appointmentId: 'a1', medicines: ['Amoxicillin 500mg', 'Paracetamol 500mg'], instructions: 'Take twice daily after meals', createdAt: new Date(Date.now() - 1000000).toISOString() },
];

export const DIAGNOSIS_LOGS: DiagnosisLog[] = [
  { id: 'dl1', patientId: 'p1', symptoms: 'Fever, cough, body ache', aiResponse: 'Common flu suggested.', riskLevel: 'low', createdAt: new Date(Date.now() - 1000000).toISOString() },
];