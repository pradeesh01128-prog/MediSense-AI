import React, { useState } from 'react';
import { 
  UserSquare2, 
  Activity, 
  Settings2, 
  Sparkles, 
  Plus, 
  Trash2, 
  CheckCircle,
  Accessibility,
  Moon,
  Sun,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { User } from '../types';

interface ProfileSettingsProps {
  user: User;
  onUpdateUser: (updated: User) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
}

export default function ProfileSettings({
  user,
  onUpdateUser,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleMotion
}: ProfileSettingsProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [weight, setWeight] = useState(user.weight);
  const [height, setHeight] = useState(user.height);
  const [bloodType, setBloodType] = useState(user.bloodType);

  // Allergies & Chronicles tag fields
  const [newAllergy, setNewAllergy] = useState('');
  const [newChronic, setNewChronic] = useState('');
  const [newVaccine, setNewVaccine] = useState('');

  const [isSaved, setIsSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: User = {
      ...user,
      name,
      email,
      phone,
      weight,
      height,
      bloodType
    };
    onUpdateUser(updatedUser);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleAddAllergy = () => {
    if (!newAllergy.trim()) return;
    onUpdateUser({
      ...user,
      allergies: [...user.allergies, newAllergy.trim()]
    });
    setNewAllergy('');
  };

  const handleRemoveAllergy = (idx: number) => {
    const updated = user.allergies.filter((_, i) => i !== idx);
    onUpdateUser({
      ...user,
      allergies: updated
    });
  };

  const handleAddChronic = () => {
    if (!newChronic.trim()) return;
    onUpdateUser({
      ...user,
      chronicConditions: [...user.chronicConditions, newChronic.trim()]
    });
    setNewChronic('');
  };

  const handleRemoveChronic = (idx: number) => {
    const updated = user.chronicConditions.filter((_, i) => i !== idx);
    onUpdateUser({
      ...user,
      chronicConditions: updated
    });
  };

  const handleAddVaccine = () => {
    if (!newVaccine.trim()) return;
    onUpdateUser({
      ...user,
      vaccinations: [...user.vaccinations, newVaccine.trim()]
    });
    setNewVaccine('');
  };

  const handleRemoveVaccine = (idx: number) => {
    const updated = user.vaccinations.filter((_, i) => i !== idx);
    onUpdateUser({
      ...user,
      vaccinations: updated
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Block - General Identity Form */}
      <form onSubmit={handleSaveProfile} className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-50 dark:border-slate-850">
          <div className="flex items-center gap-2.5">
            <span className="p-2.5 bg-sky-500/10 text-sky-500 rounded-xl">
              <UserSquare2 className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Personal Health Portfolio</h2>
              <p className="text-xs text-slate-500">Modify patient records and emergency vital indicators.</p>
            </div>
          </div>

          {isSaved && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              <CheckCircle className="w-3.5 h-3.5" /> Saved
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">PATIENT NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">EMAIL ADDRESS</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">PHONE NUMBER</label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">BLOOD GROUP TYPE</label>
            <select
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
            >
              <option value="A-Positive (A+)">A-Positive (A+)</option>
              <option value="A-Negative (A-)">A-Negative (A-)</option>
              <option value="B-Positive (B+)">B-Positive (B+)</option>
              <option value="O-Positive (O+)">O-Positive (O+)</option>
              <option value="O-Negative (O-)">O-Negative (O-)</option>
              <option value="AB-Positive (AB+)">AB-Positive (AB+)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">WEIGHT (LBS)</label>
            <input
              type="number"
              required
              value={weight}
              onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">HEIGHT</label>
            <input
              type="text"
              required
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          id="btn-save-profile"
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-display font-semibold py-2.5 rounded-xl shadow-lg hover:opacity-95 text-xs transition-all"
        >
          Save Clinical Profile Updates
        </button>
      </form>

      {/* Right Block - Medical History Tags & Vaccines */}
      <div className="lg:col-span-5 space-y-6">
        {/* Allergies & Chronic tag panels */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50 dark:border-slate-850">
            <Activity className="w-4 h-4 text-sky-500" />
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
              Medical Allergies Records
            </h3>
          </div>

          {/* Allergy tags list */}
          <div className="flex flex-wrap gap-1.5">
            {user.allergies.map((all, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 text-[10px] bg-rose-50 dark:bg-rose-950/30 border border-rose-100/40 text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-lg">
                <span>{all}</span>
                <button type="button" onClick={() => handleRemoveAllergy(idx)} className="text-rose-400 hover:text-rose-600">×</button>
              </span>
            ))}
          </div>

          {/* Add Allergy tool */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="E.g., Aspirin, Latex"
              value={newAllergy}
              onChange={(e) => setNewAllergy(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddAllergy}
              className="px-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chronic Conditions panel */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50 dark:border-slate-850">
            <Settings2 className="w-4 h-4 text-sky-500" />
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
              Chronic Conditions
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {user.chronicConditions.map((chr, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 text-[10px] bg-amber-50 dark:bg-amber-950/30 border border-amber-100/40 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-lg">
                <span>{chr}</span>
                <button type="button" onClick={() => handleRemoveChronic(idx)} className="text-amber-400 hover:text-amber-600">×</button>
              </span>
            ))}
          </div>

          {/* Add chronic */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="E.g., Acid Reflux"
              value={newChronic}
              onChange={(e) => setNewChronic(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddChronic}
              className="px-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Vaccination History panel */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50 dark:border-slate-850">
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
              Vaccination History logs
            </h3>
          </div>

          <div className="space-y-2">
            {user.vaccinations.map((vac, idx) => (
              <div key={idx} className="p-2.5 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100/60 dark:border-slate-850 rounded-xl flex items-center justify-between">
                <span className="text-[11px] text-slate-700 dark:text-slate-300 leading-normal">{vac}</span>
                <button 
                  type="button" 
                  onClick={() => handleRemoveVaccine(idx)} 
                  className="p-1 text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add vaccine */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="E.g., Tetanus (July 2026)"
              value={newVaccine}
              onChange={(e) => setNewVaccine(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddVaccine}
              className="px-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
