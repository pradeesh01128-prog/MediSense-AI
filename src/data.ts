import { User, Doctor, MedicineEntry, VitalsReading, Appointment, SymptomReport, ChatMessage } from "./types";

export const INITIAL_USER: User = {
  id: "user-1",
  name: "Arun Kumar",
  email: "arun.kumar.tn@medisense.ai",
  phone: "+91 94440 12345",
  gender: "Male",
  bloodType: "A-Positive (A+)",
  dateOfBirth: "1988-11-14",
  weight: 178,
  height: "5'11\"",
  allergies: ["Penicillin", "Peanuts", "Dust Mites"],
  chronicConditions: ["Mild Hypertension", "Seasonal Asthma"],
  vaccinations: ["COVID-19 Booster (Oct 2025)", "Flu Vaccine (Sep 2025)", "Tetanus Tdap (Feb 2022)"]
};

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Elena Jayakaran",
    specialty: "Cardiology",
    rating: 4.9,
    distance: "1.4 km",
    consultationType: "Both",
    image: "Heart",
    availability: ["09:00 AM", "10:30 AM", "01:30 PM", "03:00 PM"],
    bio: "Dr. Jayakaran is an esteemed cardiologist specializing in preventive cardiology, hypertension management, and non-invasive cardiovascular imaging. She previously practiced at Madras Medical Mission (MMM) Chennai.",
    clinic: "MMM Heart & Vascular Center, Chennai",
    phone: "044-26565961"
  },
  {
    id: "doc-2",
    name: "Dr. Marcus Varghese",
    specialty: "Neurology",
    rating: 4.8,
    distance: "2.8 km",
    consultationType: "Video",
    image: "Brain",
    availability: ["11:00 AM", "02:00 PM", "04:30 PM"],
    bio: "Dr. Varghese is a leading neurologist in Tamil Nadu focusing on chronic headache/migraine therapy, neuromuscular disorder diagnostics, and sleep science. He trained at Madras Medical College.",
    clinic: "Apollo Hospitals Greams Road - Neurological Wing",
    phone: "044-28290200"
  },
  {
    id: "doc-3",
    name: "Dr. Srividya Ramakrishnan",
    specialty: "Dermatology",
    rating: 4.7,
    distance: "0.8 km",
    consultationType: "In-person",
    image: "Sparkles",
    availability: ["08:30 AM", "10:00 AM", "11:30 AM", "02:30 PM"],
    bio: "Dr. Ramakrishnan is an expert in clinical dermatology, skin cancer screening, inflammatory conditions like eczema, and cosmetic lasers. She runs a patient-centric practice in South Chennai.",
    clinic: "Adyar Skin & Laser Clinic, Chennai",
    phone: "044-24451234"
  },
  {
    id: "doc-4",
    name: "Dr. K. Anbarasan",
    specialty: "General Medicine",
    rating: 4.9,
    distance: "0.5 km",
    consultationType: "Both",
    image: "Stethoscope",
    availability: ["08:00 AM", "09:30 AM", "11:00 AM", "01:00 PM", "03:30 PM"],
    bio: "Dr. Anbarasan is a prominent general practitioner with over 20 years of dedication to family healthcare, geriatric wellness, and diabetes management in Chennai community health circles.",
    clinic: "Mylapore Family Clinic, Chennai",
    phone: "044-24985678"
  },
  {
    id: "doc-5",
    name: "Dr. Chitra Selvan",
    specialty: "Pulmonology",
    rating: 4.6,
    distance: "3.2 km",
    consultationType: "Video",
    image: "Wind",
    availability: ["10:30 AM", "01:00 PM", "04:00 PM"],
    bio: "Dr. Selvan is a respiratory medicine specialist dealing with severe asthma, COPD, and sleep apnea. She is an active advisor for pulmonology studies in state clinical programs.",
    clinic: "Nungambakkam Lung & Allergy Center",
    phone: "044-28271212"
  },
  {
    id: "doc-6",
    name: "Dr. R. Madhavan",
    specialty: "Endocrinology",
    rating: 4.8,
    distance: "1.9 km",
    consultationType: "In-person",
    image: "Activity",
    availability: ["09:00 AM", "11:00 AM", "02:00 PM", "03:30 PM"],
    bio: "Dr. Madhavan is a pioneer in continuous glucose monitoring (CGM) systems, thyroid regulation, and metabolic health. He leads one of Coimbatore's premier endocrine specialty centers.",
    clinic: "Madhavan Endocrinology & Diabetes Center, Coimbatore",
    phone: "0422-2314500"
  }
];

export const INITIAL_MEDICINES: MedicineEntry[] = [
  {
    id: "med-1",
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Daily",
    timeOfDay: ["Morning"],
    foodRelation: "Before Food",
    startDate: "2026-06-01",
    endDate: "2026-12-01",
    adherence: {
      "2026-07-05": true,
      "2026-07-06": true,
      "2026-07-07": false,
      "2026-07-08": true,
      "2026-07-09": true
    }
  },
  {
    id: "med-2",
    name: "Albuterol Inhaler",
    dosage: "2 Puffs",
    frequency: "As Needed",
    timeOfDay: ["Morning", "Night"],
    foodRelation: "No Constraint",
    startDate: "2026-05-15",
    endDate: "2026-11-15",
    adherence: {
      "2026-07-05": true,
      "2026-07-06": true,
      "2026-07-07": true,
      "2026-07-08": true,
      "2026-07-09": true
    }
  },
  {
    id: "med-3",
    name: "Metformin",
    dosage: "500mg",
    frequency: "Twice Daily",
    timeOfDay: ["Morning", "Night"],
    foodRelation: "After Food",
    startDate: "2026-01-10",
    endDate: "2027-01-10",
    adherence: {
      "2026-07-05": true,
      "2026-07-06": false,
      "2026-07-07": true,
      "2026-07-08": true,
      "2026-07-09": false
    }
  },
  {
    id: "med-4",
    name: "Omega-3 Fish Oil",
    dosage: "1000mg",
    frequency: "Daily",
    timeOfDay: ["Night"],
    foodRelation: "With Food",
    startDate: "2026-04-01",
    endDate: "2027-04-01",
    adherence: {
      "2026-07-05": true,
      "2026-07-06": true,
      "2026-07-07": true,
      "2026-07-08": false,
      "2026-07-09": true
    }
  },
  {
    id: "med-5",
    name: "Montelukast",
    dosage: "10mg",
    frequency: "Daily",
    timeOfDay: ["Night"],
    foodRelation: "No Constraint",
    startDate: "2026-06-20",
    endDate: "2026-09-20",
    adherence: {
      "2026-07-05": true,
      "2026-07-06": true,
      "2026-07-07": true,
      "2026-07-08": true,
      "2026-07-09": true
    }
  }
];

export const INITIAL_VITALS: VitalsReading[] = [
  {
    id: "vit-1",
    timestamp: "2026-07-05T08:00:00Z",
    temp: 98.4,
    heartRate: 72,
    bpSystolic: 128,
    bpDiastolic: 82,
    spo2: 98,
    bloodSugar: 105,
    weight: 180
  },
  {
    id: "vit-2",
    timestamp: "2026-07-06T08:15:00Z",
    temp: 98.6,
    heartRate: 75,
    bpSystolic: 125,
    bpDiastolic: 80,
    spo2: 99,
    bloodSugar: 98,
    weight: 179
  },
  {
    id: "vit-3",
    timestamp: "2026-07-07T08:00:00Z",
    temp: 98.2,
    heartRate: 68,
    bpSystolic: 130,
    bpDiastolic: 84,
    spo2: 97,
    bloodSugar: 112,
    weight: 179
  },
  {
    id: "vit-4",
    timestamp: "2026-07-08T08:30:00Z",
    temp: 98.5,
    heartRate: 70,
    bpSystolic: 122,
    bpDiastolic: 78,
    spo2: 98,
    bloodSugar: 101,
    weight: 178
  },
  {
    id: "vit-5",
    timestamp: "2026-07-09T08:00:00Z",
    temp: 98.6,
    heartRate: 71,
    bpSystolic: 120,
    bpDiastolic: 75,
    spo2: 99,
    bloodSugar: 95,
    weight: 178
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    doctorId: "doc-4",
    doctorName: "Dr. K. Anbarasan",
    doctorSpecialty: "General Medicine",
    date: "2026-07-15",
    time: "09:30 AM",
    status: "Upcoming",
    notes: "Routine quarterly consultation on mild hypertension and allergy status.",
    consultationType: "In-person"
  },
  {
    id: "apt-2",
    doctorId: "doc-1",
    doctorName: "Dr. Elena Jayakaran",
    doctorSpecialty: "Cardiology",
    date: "2026-07-20",
    time: "01:30 PM",
    status: "Upcoming",
    notes: "Baseline echocardiography report discussion.",
    consultationType: "In-person"
  },
  {
    id: "apt-3",
    doctorId: "doc-5",
    doctorName: "Dr. Chitra Selvan",
    doctorSpecialty: "Pulmonology",
    date: "2026-06-15",
    time: "04:00 PM",
    status: "Completed",
    notes: "Inhaler usage adjustments and seasonal breathing assessment.",
    consultationType: "Video"
  },
  {
    id: "apt-4",
    doctorId: "doc-3",
    doctorName: "Dr. Srividya Ramakrishnan",
    doctorSpecialty: "Dermatology",
    date: "2026-05-10",
    time: "10:00 AM",
    status: "Completed",
    notes: "Annual full-body preventive skin mapping.",
    consultationType: "In-person"
  }
];

export const INITIAL_SYMPTOM_REPORTS: SymptomReport[] = [
  {
    id: "symp-1",
    timestamp: "2026-07-04T14:20:00Z",
    freeText: "Persistent dry irritating cough with a scratchy throat for the last 3 days. No fever, but slight wheezing at night.",
    bodyLocation: "Chest / Lungs",
    bodySide: "front",
    painScale: 4,
    duration: "3 days",
    vitals: {
      temp: 98.6,
      heartRate: 74,
      bpSystolic: 122,
      bpDiastolic: 80,
      spo2: 97,
      bloodSugar: 102
    },
    analysis: {
      possibleConditions: [
        { name: "Seasonal Allergic Bronchitis", probability: 75, description: "Inflammation of the airways triggered by summer allergens. Often associated with nighttime wheezing and mild throat irritation." },
        { name: "Viral Upper Respiratory Infection", probability: 55, description: "A localized cold virus infecting the mucosal lining. Typically resolves within 7-10 days with self-care." },
        { name: "Mild Cough Variant Asthma", probability: 40, description: "A presentation of asthma where the primary symptom is a chronic dry cough, often exacerbated by environmental changes." }
      ],
      severity: "low",
      riskIndicator: "green",
      recommendedAction: "Maintain strong hydration, use an OTC warm steam inhaler, and use a humidifier at night. If wheezing escalates, consult your pulmonologist.",
      homeRemedies: ["Warm honey and lemon water", "Steam inhalation twice daily", "Saltwater gargle to soothe throat irritation"],
      otcCategorySuggestions: ["Demulcent cough lozenges", "OTC Antihistamines (e.g., Cetirizine)", "Saline nasal sprays"],
      lifestyleAdvice: ["Avoid outdoor exercise during high pollen counts", "Use allergen-proof bedding covers", "Wash face and hands after returning from outdoors"],
      dietRecommendation: ["Warm fluids, herbal teas (ginger/chamomile)", "Anti-inflammatory spices like turmeric", "Avoid excessively cold drinks"],
      exerciseSuggestion: ["Low-intensity indoor yoga or stretching", "Avoid strenuous cardiovascular routines until the cough resolves"],
      emergencyWarning: null
    }
  },
  {
    id: "symp-2",
    timestamp: "2026-06-12T19:45:00Z",
    freeText: "Sudden onset of moderate dull lower back stiffness and minor muscular ache after lifting heavy boxes yesterday.",
    bodyLocation: "Lower Back",
    bodySide: "back",
    painScale: 5,
    duration: "24 hours",
    vitals: {
      temp: 98.4,
      heartRate: 78,
      bpSystolic: 125,
      bpDiastolic: 82,
      spo2: 99
    },
    analysis: {
      possibleConditions: [
        { name: "Acute Lumbar Muscle Strain", probability: 85, description: "Stretching or micro-tearing of muscle fibers in the lower back due to improper lifting mechanics or fatigue." },
        { name: "Mild Facet Joint Irritation", probability: 45, description: "Temporary inflammation of the small spinal joints, leading to stiffness that peaks after static positions." }
      ],
      severity: "moderate",
      riskIndicator: "yellow",
      recommendedAction: "Apply gentle heat, avoid heavy lifting, and rest on a firm surface. Use gentle dynamic stretching if tolerable. See a physical therapist if stiffness doesn't improve in 5 days.",
      homeRemedies: ["Alternating ice pack (first 24h) and warm compress", "Sleeping on the side with a pillow between knees to relieve spinal strain", "Gentle hamstring stretches"],
      otcCategorySuggestions: ["OTC Non-Steroidal Anti-inflammatory Drugs (NSAIDs e.g., Ibuprofen)", "OTC topical pain relief creams (e.g., Menthol, Capsaicin)"],
      lifestyleAdvice: ["Avoid prolonged sitting or static standing", "Always bend from the knees when lifting objects", "Ensure ergonomic desk chair alignment"],
      dietRecommendation: ["Hydration to support muscle recovery", "Magnesium-rich foods (spinach, nuts) to ease muscular spasms"],
      exerciseSuggestion: ["Extremely gentle walks on flat ground", "Cat-cow yoga stretch and pelvic tilts (avoid any twisting movements)"],
      emergencyWarning: null
    }
  }
];

export const INITIAL_CHAT_HISTORY: ChatMessage[] = [
  {
    id: "chat-1",
    role: "model",
    text: "Hello! I am **MediSense AI**, your clinical digital companion. How can I assist with your wellness today?\n\n*Note: I provide intelligent screening and clinical categories for educational purposes. For immediate emergencies, please consult local emergency rooms.*",
    timestamp: "09:00 AM"
  }
];
