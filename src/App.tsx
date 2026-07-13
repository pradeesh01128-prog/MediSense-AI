import React, { useState, useEffect } from 'react';
import { translations, languageNames, LanguageCode } from './translations';
import { auth, db } from './lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  onSnapshot, 
  deleteDoc, 
  updateDoc 
} from 'firebase/firestore';
import { 
  Activity, 
  User, 
  Calendar, 
  Pill, 
  FileText, 
  Stethoscope, 
  ShieldAlert, 
  Cpu, 
  Bot, 
  LogOut, 
  Sparkles, 
  Check, 
  PlusCircle, 
  Flame, 
  Droplet, 
  Heart,
  Accessibility,
  ArrowRight,
  Shield,
  Clock,
  BookOpen,
  Moon,
  Sun
} from 'lucide-react';
import { 
  User as UserType, 
  Doctor, 
  MedicineEntry, 
  Appointment, 
  VitalsReading, 
  ChatMessage,
  SymptomReport
} from './types';
import { 
  INITIAL_USER, 
  INITIAL_DOCTORS, 
  INITIAL_MEDICINES, 
  INITIAL_APPOINTMENTS, 
  INITIAL_VITALS,
  INITIAL_SYMPTOM_REPORTS,
  INITIAL_CHAT_HISTORY
} from './data';

// Import our modular dashboard components
import AnatomicalBackground from './components/AnatomicalBackground';
import Sidebar from './components/Sidebar';
import SymptomChecker from './components/SymptomChecker';
import MedicineTracker from './components/MedicineTracker';
import HealthReports from './components/HealthReports';
import DoctorFinder from './components/DoctorFinder';
import EmergencyRoom from './components/EmergencyRoom';
import ProfileSettings from './components/ProfileSettings';
import AdminConsole from './components/AdminConsole';
import ChatbotDrawer from './components/ChatbotDrawer';

export default function App() {
  // Theme & Accessibility States
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('en');

  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [tempRegistrationData, setTempRegistrationData] = useState<UserType | null>(null);

  // Active view router
  const [currentView, setCurrentView] = useState<'dashboard' | 'symptom-checker' | 'medication' | 'reports' | 'doctors' | 'emergency' | 'profile' | 'admin'>('dashboard');

  // Global databases (synced with Firestore)
  const [user, setUser] = useState<UserType>(INITIAL_USER);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [medicines, setMedicines] = useState<MedicineEntry[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [vitals, setVitals] = useState<VitalsReading[]>([]);
  const [reports, setReports] = useState<SymptomReport[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(INITIAL_CHAT_HISTORY);
  const [chatbotOpen, setChatbotOpen] = useState(false);

  // Daily Tasks Checkoff States
  const [taskMedTaken, setTaskMedTaken] = useState(false);
  const [taskHydration, setTaskHydration] = useState(false);
  const [taskSymptomLogged, setTaskSymptomLogged] = useState(false);

  // Apply Theme effects on DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Apply Reduced Motion effects on DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [reducedMotion]);

  // Firebase Authentication & State Subscription
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const uid = firebaseUser.uid;
        const userDocRef = doc(db, 'users', uid);
        
        try {
          const userDoc = await getDoc(userDocRef);
          let userProfile: UserType;

          if (!userDoc.exists()) {
            // New user registration or first demo sign-in
            if (tempRegistrationData) {
              userProfile = { ...tempRegistrationData, id: uid };
            } else {
              userProfile = { ...INITIAL_USER, id: uid, email: firebaseUser.email || INITIAL_USER.email };
            }

            // Write user profile to Firestore
            await setDoc(userDocRef, userProfile);

            // Seed default data for new users
            for (const med of INITIAL_MEDICINES) {
              await setDoc(doc(db, 'users', uid, 'medicines', med.id), med);
            }
            for (const apt of INITIAL_APPOINTMENTS) {
              await setDoc(doc(db, 'users', uid, 'appointments', apt.id), apt);
            }
            for (const vit of INITIAL_VITALS) {
              await setDoc(doc(db, 'users', uid, 'vitals', vit.id), vit);
            }
            for (const rep of INITIAL_SYMPTOM_REPORTS) {
              await setDoc(doc(db, 'users', uid, 'reports', rep.id), rep);
            }
            for (const chat of INITIAL_CHAT_HISTORY) {
              await setDoc(doc(db, 'users', uid, 'chatHistory', chat.id), chat);
            }
            await setDoc(doc(db, 'users', uid, 'taskStates', 'daily'), {
              taskMedTaken: false,
              taskHydration: false,
              taskSymptomLogged: false
            });

            setTempRegistrationData(null);
          } else {
            userProfile = userDoc.data() as UserType;
          }

          setUser(userProfile);
          setIsAuthenticated(true);
          setIsRegistering(false);

          // Setup snapshot listeners for live synchronization
          const medUnsub = onSnapshot(collection(db, 'users', uid, 'medicines'), (snapshot) => {
            const list: MedicineEntry[] = [];
            snapshot.forEach((d) => list.push(d.data() as MedicineEntry));
            setMedicines(list);
          });

          const aptUnsub = onSnapshot(collection(db, 'users', uid, 'appointments'), (snapshot) => {
            const list: Appointment[] = [];
            snapshot.forEach((d) => list.push(d.data() as Appointment));
            setAppointments(list);
          });

          const vitUnsub = onSnapshot(collection(db, 'users', uid, 'vitals'), (snapshot) => {
            const list: VitalsReading[] = [];
            snapshot.forEach((d) => list.push(d.data() as VitalsReading));
            list.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
            setVitals(list);
          });

          const repUnsub = onSnapshot(collection(db, 'users', uid, 'reports'), (snapshot) => {
            const list: SymptomReport[] = [];
            snapshot.forEach((d) => list.push(d.data() as SymptomReport));
            list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
            setReports(list);
          });

          const chatUnsub = onSnapshot(collection(db, 'users', uid, 'chatHistory'), (snapshot) => {
            const list: ChatMessage[] = [];
            snapshot.forEach((d) => list.push(d.data() as ChatMessage));
            list.sort((a, b) => {
              const aTime = a.id.startsWith("chat-") ? parseInt(a.id.split("-")[1]) || 0 : 0;
              const bTime = b.id.startsWith("chat-") ? parseInt(b.id.split("-")[1]) || 0 : 0;
              return aTime - bTime;
            });
            if (list.length === 0) {
              setChatHistory(INITIAL_CHAT_HISTORY);
            } else {
              setChatHistory(list);
            }
          });

          const taskUnsub = onSnapshot(doc(db, 'users', uid, 'taskStates', 'daily'), (snapshot) => {
            if (snapshot.exists()) {
              const data = snapshot.data();
              setTaskMedTaken(data.taskMedTaken || false);
              setTaskHydration(data.taskHydration || false);
              setTaskSymptomLogged(data.taskSymptomLogged || false);
            }
          });

          return () => {
            medUnsub();
            aptUnsub();
            vitUnsub();
            repUnsub();
            chatUnsub();
            taskUnsub();
          };
        } catch (err) {
          console.error("Error fetching patient profile:", err);
        }
      } else {
        setIsAuthenticated(false);
        setUser(INITIAL_USER);
        setMedicines([]);
        setAppointments([]);
        setVitals([]);
        setReports([]);
        setChatHistory(INITIAL_CHAT_HISTORY);
        setCurrentView('dashboard');
      }
    });

    return () => unsubscribe();
  }, [tempRegistrationData]);

  // Handle Medication interactions
  const handleAddMedicine = async (newMed: MedicineEntry) => {
    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'users', auth.currentUser.uid, 'medicines', newMed.id), newMed);
    } catch (err) {
      console.error("Firestore error adding medication:", err);
    }
  };

  const handleDeleteMedicine = async (medId: string) => {
    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, 'users', auth.currentUser.uid, 'medicines', medId));
    } catch (err) {
      console.error("Firestore error deleting medication:", err);
    }
  };

  const handleToggleAdherence = async (medId: string, date: string) => {
    if (!auth.currentUser) return;
    try {
      const medRef = doc(db, 'users', auth.currentUser.uid, 'medicines', medId);
      const med = medicines.find(m => m.id === medId);
      if (!med) return;
      const currentAd = med.adherence[date];
      const newAdherence = {
        ...med.adherence,
        [date]: currentAd === undefined ? true : currentAd === true ? false : true
      };
      await updateDoc(medRef, { adherence: newAdherence });
    } catch (err) {
      console.error("Firestore error updating adherence:", err);
    }
  };

  // Handle Appointments interactions
  const handleBookAppointment = async (apt: Appointment) => {
    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, 'users', auth.currentUser.uid, 'appointments', apt.id), apt);
    } catch (err) {
      console.error("Firestore error booking appointment:", err);
    }
  };

  const handleCancelAppointment = async (id: string) => {
    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid, 'appointments', id), { status: 'Cancelled' });
    } catch (err) {
      console.error("Firestore error cancelling appointment:", err);
    }
  };

  const handleApproveAppointment = async (id: string) => {
    if (!auth.currentUser) return;
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid, 'appointments', id), { status: 'Approved' });
    } catch (err) {
      console.error("Firestore error approving appointment:", err);
    }
  };

  // Chat message callback
  const handleAddChatMessage = async (msg: ChatMessage) => {
    if (!auth.currentUser) return;
    try {
      const msgId = `chat-${Date.now()}`;
      const cleanMsg = { ...msg, id: msgId };
      await setDoc(doc(db, 'users', auth.currentUser.uid, 'chatHistory', msgId), cleanMsg);
    } catch (err) {
      console.error("Firestore error logging chat message:", err);
    }
  };

  // Registration callback
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const regName = formData.get('reg-name') as string;
    const regEmail = formData.get('reg-email') as string;
    const regGender = formData.get('reg-gender') as string;
    const regBlood = formData.get('reg-blood') as string;
    const regHeight = formData.get('reg-height') as string;
    const regWeight = parseInt(formData.get('reg-weight') as string) || 160;

    const registeredUser: UserType = {
      id: "", // filled by listener with uid
      name: regName,
      email: regEmail,
      phone: "+91 94440 12345",
      gender: regGender,
      bloodType: regBlood,
      dateOfBirth: "1995-06-15",
      weight: regWeight,
      height: regHeight,
      allergies: [],
      chronicConditions: [],
      vaccinations: ["Flu Vaccine (Sept 2025)", "COVID Booster (Jan 2026)"]
    };

    setTempRegistrationData(registeredUser);

    try {
      await createUserWithEmailAndPassword(auth, regEmail, "password123");
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        try {
          await signInWithEmailAndPassword(auth, regEmail, "password123");
        } catch (signInErr) {
          console.error("Sign-in after duplicate email failed:", signInErr);
          alert("Email is already registered. Please login or try another email.");
        }
      } else {
        console.error("Registration failed:", error);
        alert("Registration failed: " + error.message);
      }
    }
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, "arun.kumar.tn@medisense.ai", "password123");
    } catch (error: any) {
      // If the default user doesn't exist yet, we can create it automatically
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          await createUserWithEmailAndPassword(auth, "arun.kumar.tn@medisense.ai", "password123");
        } catch (regError) {
          console.error("Demo registration failed:", regError);
        }
      } else {
        console.error("Login failed:", error);
      }
    }
  };

  const handleQuickLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, "arun.kumar.tn@medisense.ai", "password123");
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          await createUserWithEmailAndPassword(auth, "arun.kumar.tn@medisense.ai", "password123");
        } catch (regError) {
          console.error("Demo registration failed:", regError);
        }
      } else {
        console.error("Quick login failed:", error);
      }
    }
  };

  // Task checkoff helper functions
  const handleToggleTaskMedTaken = async () => {
    if (!auth.currentUser) return;
    const newValue = !taskMedTaken;
    setTaskMedTaken(newValue);
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid, 'taskStates', 'daily'), {
        taskMedTaken: newValue
      });
    } catch (err) {
      console.error("Firestore error updating daily tasks:", err);
    }
  };

  const handleToggleTaskHydration = async () => {
    if (!auth.currentUser) return;
    const newValue = !taskHydration;
    setTaskHydration(newValue);
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid, 'taskStates', 'daily'), {
        taskHydration: newValue
      });
    } catch (err) {
      console.error("Firestore error updating daily tasks:", err);
    }
  };

  const handleToggleTaskSymptomLogged = async () => {
    if (!auth.currentUser) return;
    const newValue = !taskSymptomLogged;
    setTaskSymptomLogged(newValue);
    try {
      await updateDoc(doc(db, 'users', auth.currentUser.uid, 'taskStates', 'daily'), {
        taskSymptomLogged: newValue
      });
    } catch (err) {
      console.error("Firestore error updating daily tasks:", err);
    }
  };

  const handleUpdateUser = async (updatedUser: UserType) => {
    setUser(updatedUser);
    if (auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), updatedUser);
      } catch (err) {
        console.error("Firestore error updating user profile:", err);
      }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 relative ${
      theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      {/* Visual Ambient Background */}
      <AnatomicalBackground reducedMotion={reducedMotion} theme={theme} />

      {/* Persistent Chatbot Drawer */}
      {isAuthenticated && (
        <ChatbotDrawer
          chatHistory={chatHistory}
          onAddChatMessage={handleAddChatMessage}
          isOpen={chatbotOpen}
          onToggle={() => setChatbotOpen(!chatbotOpen)}
          language={language}
        />
      )}

      {/* OUT-OF-APP: LANDING & AUTH SYSTEM */}
      {!isAuthenticated ? (
        <div className="max-w-6xl mx-auto px-4 py-8 relative z-10 flex flex-col min-h-screen justify-between">
          {/* Top disclaimer brand header */}
          <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                <Activity className="w-5 h-5 animate-pulse" />
              </span>
              <span className="font-display font-bold text-slate-800 dark:text-slate-100 tracking-tight text-sm">
                MediSense AI
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                title="Toggle visual theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-all ${
                  reducedMotion 
                    ? 'bg-amber-50 text-amber-600 border-amber-100/40' 
                    : 'text-slate-400 border-transparent hover:bg-slate-100'
                }`}
                title="Reduce layout motion"
              >
                <Accessibility className="w-4 h-4" />
                <span className="hidden sm:inline">Motion Limit</span>
              </button>
            </div>
          </div>

          {/* Conditional Layout: Landing or Registration Sign-up Form */}
          {!isRegistering ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 flex-1">
              {/* Left description details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 px-3 py-1 rounded-full border border-sky-100/30">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" /> Clinical Symptom Checker Cockpit
                  </span>
                  <h1 className="font-display font-bold text-slate-900 dark:text-white text-3xl md:text-5xl tracking-tight leading-none">
                    Digital Precision For Patient Symptoms
                  </h1>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl">
                    MediSense AI bridges clinical intelligence and patient diagnostics. Log vital trends, check medication adherence schedules, discover medical specialists, and triage symptoms using our advanced Gemini AI narrator.
                  </p>
                </div>

                {/* Medical Warning callout */}
                <div className="p-4 bg-amber-50/55 dark:bg-amber-950/10 border border-amber-100/30 dark:border-amber-900/30 rounded-2xl max-w-xl">
                  <p className="text-[10px] text-amber-700 dark:text-amber-400 leading-relaxed font-medium">
                    ⚠️ MEDICAL DISCLAIMER: MediSense AI is a digital screening assistant and is not equivalent to professional therapeutic advice. If experiencing chest pain, severe breathlessness, or SpO2 &lt; 90%, seek immediate emergency hospital care.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setIsRegistering(true)}
                    id="btn-signup-start"
                    className="flex items-center gap-1.5 bg-sky-500 text-white font-display font-semibold py-3 px-6 rounded-2xl shadow-lg shadow-sky-500/20 hover:opacity-95 transition-all text-xs"
                  >
                    <span>Register Medical Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleQuickLogin}
                    id="btn-login-quick"
                    className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-sky-200 text-slate-600 dark:text-slate-300 font-display font-semibold py-3 px-6 rounded-2xl transition-all text-xs"
                  >
                    <span>Log In as Demo Patient</span>
                  </button>
                </div>
              </div>

              {/* Right Login Box */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-xl space-y-5">
                <div className="text-center space-y-1">
                  <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Demo Patient Login</h3>
                  <p className="text-[11px] text-slate-400">Authenticate to access vital summaries.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4 text-xs">
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">DEMO PASSWORD (ANY TEXT)</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      defaultValue="password123"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="btn-demo-login-submit"
                    className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-display font-semibold py-2.5 rounded-xl shadow-md"
                  >
                    Launch MediSense Platform
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* Sign-up Multi-field custom registration */
            <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-xl space-y-6 my-12 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-50 dark:border-slate-850">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                    <Shield className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Create Encrypted Portfolio</h3>
                    <p className="text-[10px] text-slate-400">Initialize medical identifiers for emergency telemetry matches.</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsRegistering(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleRegister} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">PATIENT NAME</label>
                    <input
                      type="text"
                      required
                      name="reg-name"
                      placeholder="Alexander Mercer"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      name="reg-email"
                      placeholder="alex.mercer@medisense.ai"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">GENDER IDENTITY</label>
                    <select
                      name="reg-gender"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Non-Binary">Non-Binary</option>
                      <option value="Prefer Not to Say">Prefer Not to Say</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">BLOOD GROUP TYPE</label>
                    <select
                      name="reg-blood"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    >
                      <option value="A+">A-Positive (A+)</option>
                      <option value="A-">A-Negative (A-)</option>
                      <option value="B+">B-Positive (B+)</option>
                      <option value="O+">O-Positive (O+)</option>
                      <option value="O-">O-Negative (O-)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">HEIGHT (E.G., 5&apos;11&quot;)</label>
                    <input
                      type="text"
                      required
                      name="reg-height"
                      placeholder="5'11\"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">WEIGHT (LBS)</label>
                    <input
                      type="number"
                      required
                      name="reg-weight"
                      placeholder="178"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">Patient Verification Notice</p>
                  <p className="text-[10px] text-slate-400">By finalizing this patient intake, you acknowledge that in-memory metrics are temporary. In physical hospitals, database syncing ensures persistent patient records.</p>
                </div>

                <button
                  type="submit"
                  id="btn-finish-registration"
                  className="w-full bg-sky-500 text-white font-display font-semibold py-2.5 rounded-xl shadow-lg"
                >
                  Create & Initialize Medical Portfolio
                </button>
              </form>
            </div>
          )}

          {/* Bottom disclaimer footer */}
          <div className="py-4 border-t border-slate-100 dark:border-slate-800/80 text-center text-[10px] text-slate-400">
            © 2026 MediSense AI Platform. All rights reserved. Built for immediate clinical triage screening mockups.
          </div>
        </div>
      ) : (
        /* IN-APP CONTAINER STRUCTURE */
        <div className="flex min-h-screen">
          
          {/* Dashboard Left Sidebar Drawer */}
          <Sidebar 
            currentView={currentView} 
            onViewChange={(v: any) => setCurrentView(v)} 
            user={user}
            theme={theme}
            onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            reducedMotion={reducedMotion}
            onToggleMotion={() => setReducedMotion(!reducedMotion)}
            onLogout={async () => {
              try {
                await signOut(auth);
              } catch (err) {
                console.error("Logout error:", err);
              }
            }}
            language={language}
          />

          {/* Right Main Page Canvas Wrapper */}
          <div className="flex-1 min-w-0 flex flex-col">
            
            {/* Top Navigation Bar with Telemetry metrics & buttons */}
            <header className="px-6 py-4 bg-white/70 dark:bg-slate-950/20 border-b border-slate-100 dark:border-white/5 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sticky top-0 z-30">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                  {translations[language].activeSession}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">
                    {translations[language].welcomeBack}, <span className="text-cyan-400 font-extrabold">{user.name}</span>
                  </h1>
                  <div className="flex items-center bg-slate-100/80 dark:bg-slate-900/50 rounded-full px-2.5 py-1 border border-slate-200/50 dark:border-white/5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse" />
                    <span className="text-[9px] text-slate-600 dark:text-slate-300 font-bold tracking-wider uppercase font-mono">
                      {translations[language].aiDiagnosticLive}
                    </span>
                  </div>
                </div>
              </div>

              {/* Utility shortcuts panel */}
              <div className="flex flex-wrap items-center gap-2.5 self-end md:self-center">
                
                {/* Language Dropdown Selector */}
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                    className="appearance-none bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200/50 dark:border-white/5 rounded-xl px-3 py-1.5 pr-8 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer backdrop-blur-md"
                  >
                    {Object.entries(languageNames).map(([code, name]) => (
                      <option key={code} value={code} className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
                        {name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-slate-500">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                {/* Reduced Motion button */}
                <button
                  onClick={() => setReducedMotion(!reducedMotion)}
                  className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all ${
                    reducedMotion 
                      ? 'bg-amber-50 text-amber-600 border-amber-100/40 dark:bg-amber-950/20' 
                      : 'text-slate-400 dark:text-slate-500 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                  title="Toggle reduced motion limits"
                >
                  <Accessibility className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline text-[10px]">Motion Lock</span>
                </button>

                {/* Dark mode button */}
                <button
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="p-2 text-slate-400 dark:text-slate-500 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl transition-all"
                  title="Toggle view theme"
                >
                  {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                </button>

                {/* Immediate SOS Dispatch shortcut */}
                <button
                  onClick={() => setCurrentView('emergency')}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900 rounded-xl flex items-center gap-1 text-[10px] font-mono font-bold transition-all"
                  title="Immediate SOS Panel"
                >
                  <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
                  <span>SOS DISPATCH</span>
                </button>

                {/* Sign-out button */}
                <button
                  onClick={async () => {
                    try {
                      await signOut(auth);
                    } catch (err) {
                      console.error("Logout error:", err);
                    }
                  }}
                  className="p-2 text-slate-400 hover:text-rose-500 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl transition-all"
                  title="Logout patient portfolio"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </header>

            {/* Main Interactive Panel Content */}
            <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
              
              {/* VIEW SWITCH COCKPIT */}
              {currentView === 'dashboard' && (
                <div className="space-y-6">
                  {/* Dynamic Interactive welcome panel with DNA visualizer */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Welcome card */}
                    <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 px-2.5 py-1 rounded-full border border-sky-100/30">
                          <Cpu className="w-3.5 h-3.5" /> Clinical Dashboard Online
                        </span>
                        <h2 className="font-display font-bold text-slate-800 dark:text-slate-100 text-lg md:text-xl">
                          Review patient telemetry summaries
                        </h2>
                        <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                          Your medical metrics indicate stable parameters. Use the diagnostics symptom checker below if experiencing minor health fluctuations, or consult with specialized board physicians.
                        </p>
                      </div>

                      {/* Sparkline style metrics tracker */}
                      <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-50 dark:border-slate-850">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 font-mono block">SYS/DIA BP</span>
                          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">120/75 mmHg</span>
                          <span className="text-[9px] text-emerald-500 font-mono block">● Normal</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 font-mono block">HEART RATE</span>
                          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">71 bpm</span>
                          <span className="text-[9px] text-emerald-500 font-mono block">● Stable</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 font-mono block">SPO2 %</span>
                          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">99% Oxygen</span>
                          <span className="text-[9px] text-emerald-500 font-mono block">● Excellent</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Daily Health Tasks checklist */}
                    <div className="lg:col-span-4 bg-gradient-to-br from-indigo-50/50 to-sky-50/40 dark:from-slate-900 dark:to-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Patient Daily Actions</h3>
                        <p className="text-xs text-slate-500">Log routine events to optimize historical algorithms.</p>
                      </div>

                      {/* Interactive checkboxes */}
                      <div className="space-y-2.5 mt-4">
                        <button
                          type="button"
                          onClick={handleToggleTaskMedTaken}
                          className="w-full text-left p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs transition-colors hover:border-sky-200"
                        >
                          <div className="flex items-center gap-2">
                            <span className={`p-1 rounded ${taskMedTaken ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                              <Check className="w-3 h-3" />
                            </span>
                            <span className={taskMedTaken ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}>Take Morning Dosage</span>
                          </div>
                          <Pill className="w-3.5 h-3.5 text-slate-400" />
                        </button>

                        <button
                          type="button"
                          onClick={handleToggleTaskHydration}
                          className="w-full text-left p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs transition-colors hover:border-sky-200"
                        >
                          <div className="flex items-center gap-2">
                            <span className={`p-1 rounded ${taskHydration ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                              <Check className="w-3 h-3" />
                            </span>
                            <span className={taskHydration ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}>Log 8oz Water Intake</span>
                          </div>
                          <Droplet className="w-3.5 h-3.5 text-sky-400" />
                        </button>

                        <button
                          type="button"
                          onClick={handleToggleTaskSymptomLogged}
                          className="w-full text-left p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs transition-colors hover:border-sky-200"
                        >
                          <div className="flex items-center gap-2">
                            <span className={`p-1 rounded ${taskSymptomLogged ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
                              <Check className="w-3 h-3" />
                            </span>
                            <span className={taskSymptomLogged ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}>Evaluate Symptoms Triage</span>
                          </div>
                          <Activity className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Feature Router Cards Grid (Quick Jump links) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    {/* Symptom Checker Route */}
                    <button
                      onClick={() => setCurrentView('symptom-checker')}
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:border-sky-100 dark:hover:border-slate-700 hover:shadow-md transition-all text-left flex flex-col justify-between h-36"
                    >
                      <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl self-start">
                        <Activity className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-0.5">Symptom Evaluator</h4>
                        <p className="text-[10px] text-slate-400 leading-normal">Clinical evaluation forms & AI analysis.</p>
                      </div>
                    </button>

                    {/* Medication schedule */}
                    <button
                      onClick={() => setCurrentView('medication')}
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:border-sky-100 dark:hover:border-slate-700 hover:shadow-md transition-all text-left flex flex-col justify-between h-36"
                    >
                      <span className="p-2 bg-indigo-500/10 text-indigo-500 rounded-xl self-start">
                        <Pill className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-0.5">Medicine Scheduler</h4>
                        <p className="text-[10px] text-slate-400 leading-normal">Track drug dosages, timing & adherence rates.</p>
                      </div>
                    </button>

                    {/* Telemetry charts */}
                    <button
                      onClick={() => setCurrentView('reports')}
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:border-sky-100 dark:hover:border-slate-700 hover:shadow-md transition-all text-left flex flex-col justify-between h-36"
                    >
                      <span className="p-2 bg-amber-500/10 text-amber-500 rounded-xl self-start">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-0.5">Telemetry Reports</h4>
                        <p className="text-[10px] text-slate-400 leading-normal">Visual vital charts and PDF downloads.</p>
                      </div>
                    </button>

                    {/* Specialized Doctors finder */}
                    <button
                      onClick={() => setCurrentView('doctors')}
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:border-sky-100 dark:hover:border-slate-700 hover:shadow-md transition-all text-left flex flex-col justify-between h-36"
                    >
                      <span className="p-2 bg-teal-500/10 text-teal-500 rounded-xl self-start">
                        <Stethoscope className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-0.5">Specialist Directory</h4>
                        <p className="text-[10px] text-slate-400 leading-normal">Schedule video consultation appointments.</p>
                      </div>
                    </button>
                  </div>

                  {/* Scheduled consultation listings */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-sky-500" />
                      <span>Scheduled Consultation Records ({appointments.filter(a => a.status !== 'Cancelled').length})</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {appointments.filter(a => a.status !== 'Cancelled').map((apt) => (
                        <div key={apt.id} className="p-4 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100/60 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400 px-2 py-0.5 rounded">
                              {apt.doctorSpecialty}
                            </span>
                            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{apt.doctorName}</h4>
                            <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{apt.date} @ {apt.time} ({apt.consultationType})</span>
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-full ${
                              apt.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {apt.status}
                            </span>
                            <button
                              onClick={() => handleCancelAppointment(apt.id)}
                              className="text-[10px] text-rose-500 hover:underline font-mono"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ))}

                      {appointments.filter(a => a.status !== 'Cancelled').length === 0 && (
                        <div className="col-span-full p-6 text-center text-slate-500 text-xs">
                          No active consults scheduled.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'symptom-checker' && (
                <SymptomChecker 
                  reports={reports}
                  onAddReport={async (newReport) => {
                    if (auth.currentUser) {
                      try {
                        await setDoc(doc(db, 'users', auth.currentUser.uid, 'reports', newReport.id), newReport);
                      } catch (err) {
                        console.error("Firestore error saving symptom report:", err);
                      }
                    }
                  }}
                  language={language}
                />
              )}

              {currentView === 'medication' && (
                <MedicineTracker
                  medicines={medicines}
                  onAddMedicine={handleAddMedicine}
                  onDeleteMedicine={handleDeleteMedicine}
                  onToggleAdherence={handleToggleAdherence}
                />
              )}

              {currentView === 'reports' && (
                <HealthReports vitals={vitals} />
              )}

              {currentView === 'doctors' && (
                <DoctorFinder
                  doctors={doctors}
                  appointments={appointments}
                  onBookAppointment={handleBookAppointment}
                />
              )}

              {currentView === 'emergency' && (
                <EmergencyRoom />
              )}

              {currentView === 'profile' && (
                <ProfileSettings
                  user={user}
                  onUpdateUser={handleUpdateUser}
                  theme={theme}
                  onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  reducedMotion={reducedMotion}
                  onToggleMotion={() => setReducedMotion(!reducedMotion)}
                />
              )}

              {currentView === 'admin' && (
                <AdminConsole
                  doctors={doctors}
                  appointments={appointments}
                  onAddDoctor={(newDoc) => setDoctors((prev) => [newDoc, ...prev])}
                  onCancelAppointment={handleCancelAppointment}
                  onApproveAppointment={handleApproveAppointment}
                />
              )}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
