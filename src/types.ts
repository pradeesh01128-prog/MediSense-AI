export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  bloodType: string;
  dateOfBirth: string;
  weight: number; // in lbs or kg
  height: string; // e.g. "5'10\""
  allergies: string[];
  chronicConditions: string[];
  vaccinations: string[];
}

export interface VitalsReading {
  id: string;
  timestamp: string; // ISO Date String
  temp: number; // °F
  heartRate: number; // bpm
  bpSystolic: number; // mmHg
  bpDiastolic: number; // mmHg
  spo2: number; // %
  bloodSugar: number; // mg/dL
  weight: number; // lbs
}

export interface SymptomReport {
  id: string;
  timestamp: string;
  freeText: string;
  bodyLocation: string;
  bodySide: 'front' | 'back';
  painScale: number; // 1-10
  duration: string;
  vitals: {
    temp?: number;
    heartRate?: number;
    bpSystolic?: number;
    bpDiastolic?: number;
    spo2?: number;
    bloodSugar?: number;
  };
  analysis?: {
    possibleConditions: {
      name: string;
      probability: number;
      description: string;
    }[];
    severity: 'low' | 'moderate' | 'high';
    riskIndicator: 'green' | 'yellow' | 'red';
    recommendedAction: string;
    homeRemedies: string[];
    otcCategorySuggestions: string[];
    lifestyleAdvice: string[];
    dietRecommendation: string[];
    exerciseSuggestion: string[];
    emergencyWarning: string | null;
  };
}

export interface MedicineEntry {
  id: string;
  name: string;
  dosage: string;
  frequency: 'Daily' | 'Twice Daily' | 'Weekly' | 'As Needed';
  timeOfDay: string[]; // e.g., ["Morning", "Night"]
  foodRelation: 'Before Food' | 'After Food' | 'With Food' | 'No Constraint';
  startDate: string;
  endDate: string;
  adherence: { [date: string]: boolean }; // maps YYYY-MM-DD -> taken status
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  notes?: string;
  consultationType: 'In-person' | 'Video';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  distance: string; // e.g., "1.2 miles"
  consultationType: 'In-person' | 'Video' | 'Both';
  image: string; // Icon or avatar
  availability: string[]; // List of times
  bio: string;
  clinic: string;
  phone: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string; // e.g. "10:32 AM"
}
