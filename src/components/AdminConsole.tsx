import React, { useState } from 'react';
import { 
  UserCheck, 
  Activity, 
  Cpu, 
  Users, 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  AlertCircle, 
  Check, 
  X,
  MessageSquareHeart,
  Bot
} from 'lucide-react';
import { Doctor, Appointment, User } from '../types';

interface AdminConsoleProps {
  doctors: Doctor[];
  appointments: Appointment[];
  onAddDoctor: (doc: Doctor) => void;
  onCancelAppointment: (id: string) => void;
  onApproveAppointment: (id: string) => void;
}

export default function AdminConsole({
  doctors,
  appointments,
  onAddDoctor,
  onCancelAppointment,
  onApproveAppointment
}: AdminConsoleProps) {
  const [showAddDoctorForm, setShowAddDoctorForm] = useState(false);
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('General Medicine');
  const [docClinic, setDocClinic] = useState('');
  const [docAvailability, setDocAvailability] = useState('09:00 AM, 11:30 AM, 03:00 PM');

  const adminUsers: User[] = [
    { id: "u-1", name: "Alexander Mercer", email: "alex.mercer@medisense.ai", phone: "+1 (555) 432-8921", gender: "Male", bloodType: "A+", dateOfBirth: "1988-11-14", weight: 178, height: "5'11\"", allergies: ["Penicillin"], chronicConditions: ["Mild Hypertension"], vaccinations: [] },
    { id: "u-2", name: "Bianca Sinclair", email: "b.sinclair@glink.com", phone: "+1 (555) 987-1234", gender: "Female", bloodType: "O-", dateOfBirth: "1994-04-20", weight: 135, height: "5'6\"", allergies: ["Pollen"], chronicConditions: [], vaccinations: [] },
    { id: "u-3", name: "Charles DuPont", email: "charles.dupont@health.net", phone: "+1 (555) 765-4321", gender: "Male", bloodType: "AB+", dateOfBirth: "1972-09-05", weight: 205, height: "6'1\"", allergies: ["Sulfa Drugs"], chronicConditions: ["Type 2 Diabetes"], vaccinations: [] },
    { id: "u-4", name: "Danya Al-Jamil", email: "danya.al@telehealth.org", phone: "+1 (555) 345-6789", gender: "Female", bloodType: "B+", dateOfBirth: "1985-02-18", weight: 152, height: "5'7\"", allergies: [], chronicConditions: ["Asthma"], vaccinations: [] }
  ];

  const adminFeedback = [
    { name: "Bianca Sinclair", rating: 5, comment: "The interactive body map is incredibly intuitive. The symptom analyzer fallback worked great even when offline." },
    { name: "Charles DuPont", rating: 4, comment: "Appreciated the persistent clinical disclaimers. Highly professional and cautious." },
    { name: "Danya Al-Jamil", rating: 5, comment: "The medicine reminder adherence checklists help me stick to my routine. Missed dose flagging is highly active." }
  ];

  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !docClinic) return;

    const newDoc: Doctor = {
      id: `doc-${Date.now()}`,
      name: docName,
      specialty: docSpecialty,
      rating: 4.8,
      distance: "0.2 miles",
      consultationType: "Both",
      image: "Stethoscope",
      availability: docAvailability.split(',').map((t) => t.trim()),
      bio: `Board-certified ${docSpecialty} practitioner based in ${docClinic}.`,
      clinic: docClinic,
      phone: "+1 (555) 000-1111"
    };

    onAddDoctor(newDoc);
    setShowAddDoctorForm(false);
    setDocName('');
    setDocClinic('');
  };

  return (
    <div className="space-y-6">
      {/* Admin Title Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl flex items-center justify-between relative overflow-hidden shadow">
        <div className="space-y-1 z-10">
          <span className="text-[10px] bg-sky-500 font-mono font-bold uppercase px-2.5 py-0.5 rounded-full">DEMO COCKPIT</span>
          <h2 className="font-display font-bold text-lg">Platform Administration Console</h2>
          <p className="text-xs text-slate-400">Review clinical queues, examine server-side API models, and manage medical registries.</p>
        </div>
        <UserCheck className="w-12 h-12 text-slate-800 absolute right-6 top-6 stroke-[1]" />
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Users */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Users className="w-5 h-5 text-sky-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Total Patients</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-mono">248</span>
        </div>

        {/* Consultations */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Calendar className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Consultations</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-mono">{appointments.length + 8}</span>
        </div>

        {/* AI Diagnostics */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Cpu className="w-5 h-5 text-teal-500 mx-auto mb-1 animate-pulse" />
          <span className="text-[10px] text-slate-400 font-mono block uppercase">AI Screenings</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-mono">1,104</span>
        </div>

        {/* API Telemetry Status */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Bot className="w-5 h-5 text-rose-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block uppercase">Model Status</span>
          <span className="text-xs font-bold text-emerald-500 block uppercase mt-1">ONLINE (3.5-flash)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col - Patient roster & oversight */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Patients table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
              Patient Registry Overview
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-400 border-collapse">
                <thead>
                  <tr className="border-b border-slate-50 dark:border-slate-850 text-[10px] text-slate-400 font-mono uppercase">
                    <th className="py-2.5">Name</th>
                    <th className="py-2.5">Blood</th>
                    <th className="py-2.5">Allergies</th>
                    <th className="py-2.5">Conditions</th>
                    <th className="py-2.5">Access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-850">
                  {adminUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                      <td className="py-3 font-semibold text-slate-800 dark:text-slate-200">{u.name}</td>
                      <td className="py-3 font-mono">{u.bloodType}</td>
                      <td className="py-3 max-w-[120px] truncate">{u.allergies.join(', ') || 'None'}</td>
                      <td className="py-3 max-w-[120px] truncate">{u.chronicConditions.join(', ') || 'None'}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 bg-sky-50 text-sky-600 rounded-md font-mono text-[9px] font-bold">Standard</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Appointment oversight queue */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
              Clinical Appointment Oversight Queue
            </h3>

            <div className="space-y-3">
              {appointments.filter(a => a.status === 'Upcoming').map((apt) => (
                <div key={apt.id} className="p-4 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100/60 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{apt.doctorName}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Date: {apt.date} • Time: {apt.time} • ({apt.consultationType})
                    </p>
                    {apt.notes && <p className="text-[10px] text-slate-500 italic">Notes: &quot;{apt.notes}&quot;</p>}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onApproveAppointment(apt.id)}
                      className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors"
                      title="Approve Consultation"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onCancelAppointment(apt.id)}
                      className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"
                      title="Reject/Cancel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {appointments.filter(a => a.status === 'Upcoming').length === 0 && (
                <p className="text-xs text-slate-500 text-center py-4">No pending scheduling requests in queue.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Col - Doctor roster management & AI-model telemetry */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Doctor roster */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Medical Doctor Roster
              </h3>
              <button
                onClick={() => setShowAddDoctorForm(!showAddDoctorForm)}
                className="p-1 text-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/20 rounded-lg"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {showAddDoctorForm && (
              <form onSubmit={handleCreateDoctor} className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500 font-mono">DOCTOR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Dr. Peter Parker"
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500 font-mono">SPECIALTY</label>
                  <select
                    value={docSpecialty}
                    onChange={(e) => setDocSpecialty(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                  >
                    <option value="General Medicine">General Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Dermatology">Dermatology</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500 font-mono">CLINIC / FACILITY</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Bellevue Health"
                    value={docClinic}
                    onChange={(e) => setDocClinic(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-500 text-white font-semibold py-1.5 rounded-lg text-[10px]"
                >
                  Save Doctor Profile
                </button>
              </form>
            )}

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {doctors.map((d) => (
                <div key={d.id} className="p-2.5 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100/60 dark:border-slate-850 rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">{d.name}</h4>
                    <span className="text-[9px] text-sky-600 dark:text-sky-400 font-mono">{d.specialty} • {d.clinic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback inbox logs */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1">
              <MessageSquareHeart className="w-4 h-4 text-sky-500" />
              <span>Patient Experience Feedbacks</span>
            </h3>

            <div className="space-y-3">
              {adminFeedback.map((fb, idx) => (
                <div key={idx} className="p-3 bg-sky-50/20 dark:bg-slate-950/40 rounded-xl border border-sky-100/30 dark:border-slate-850">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-semibold text-slate-800 dark:text-slate-200">{fb.name}</span>
                    <span className="text-[9px] font-mono text-amber-500 font-bold">★ {fb.rating}.0</span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal italic">&quot;{fb.comment}&quot;</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
