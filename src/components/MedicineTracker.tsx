import React, { useState } from 'react';
import { 
  Pill, 
  Calendar, 
  Plus, 
  Trash2, 
  Check, 
  Clock, 
  AlertCircle, 
  CalendarDays,
  Coffee,
  X,
  PlusCircle
} from 'lucide-react';
import { MedicineEntry } from '../types';

interface MedicineTrackerProps {
  medicines: MedicineEntry[];
  onAddMedicine: (med: MedicineEntry) => void;
  onDeleteMedicine: (id: string) => void;
  onToggleAdherence: (medId: string, date: string) => void;
}

export default function MedicineTracker({
  medicines,
  onAddMedicine,
  onDeleteMedicine,
  onToggleAdherence
}: MedicineTrackerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState<'Daily' | 'Twice Daily' | 'Weekly' | 'As Needed'>('Daily');
  const [timeOfDay, setTimeOfDay] = useState<string[]>(['Morning']);
  const [foodRelation, setFoodRelation] = useState<'Before Food' | 'After Food' | 'With Food' | 'No Constraint'>('No Constraint');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0]);

  // Calendar dates matrix setup (representing the last 5 days leading to today)
  const pastDates = Array.from({ length: 5 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - idx);
    return d.toISOString().split('T')[0];
  }).reverse();

  // Adherence rating calculation
  const calculateAdherence = () => {
    let totalScheduled = 0;
    let totalTaken = 0;

    medicines.forEach((med) => {
      pastDates.forEach((date) => {
        // Assume dose is scheduled if within date range
        if (date >= med.startDate && date <= med.endDate) {
          totalScheduled++;
          if (med.adherence[date]) {
            totalTaken++;
          }
        }
      });
    });

    if (totalScheduled === 0) return 100;
    return Math.round((totalTaken / totalScheduled) * 100);
  };

  const adherenceRate = calculateAdherence();

  const handleTimeToggle = (time: string) => {
    setTimeOfDay((prev) => 
      prev.includes(time) 
        ? prev.filter((t) => t !== time) 
        : [...prev, time]
    );
  };

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName || !dosage || timeOfDay.length === 0) return;

    const newMed: MedicineEntry = {
      id: `med-${Date.now()}`,
      name: medName,
      dosage,
      frequency,
      timeOfDay,
      foodRelation,
      startDate,
      endDate,
      adherence: {}
    };

    onAddMedicine(newMed);
    setShowAddModal(false);

    // Reset Form
    setMedName('');
    setDosage('');
    setFrequency('Daily');
    setTimeOfDay(['Morning']);
    setFoodRelation('No Constraint');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate(new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split('T')[0]);
  };

  return (
    <div className="space-y-6">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Adherence Ring and Description */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Medication Adherence Monitor</h2>
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              Achieving above 80% adherence is clinically correlated with stabilized therapeutic outcomes. Check off pills daily to preserve active streak tracking.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-100/30">
                <Check className="w-3 h-3" /> Taken on Schedule
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 px-2.5 py-1 rounded-full border border-rose-100/30">
                <AlertCircle className="w-3 h-3" /> Missed Dose Flag
              </span>
            </div>
          </div>

          {/* Circle Ring Progress */}
          <div className="relative w-32 h-32 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="48"
                stroke="currentColor"
                strokeWidth="10"
                fill="transparent"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="64"
                cy="64"
                r="48"
                stroke="url(#skyGradient)"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 48}
                strokeDashoffset={2 * Math.PI * 48 * (1 - adherenceRate / 100)}
                className="transition-all duration-500 ease-out"
              />
              <defs>
                <linearGradient id="skyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute text-center">
              <span className="text-xl font-display font-bold text-slate-800 dark:text-slate-100">{adherenceRate}%</span>
              <span className="block text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold">Rate</span>
            </div>
          </div>
        </div>

        {/* SOS Actionable panel / Trigger box */}
        <div className="lg:col-span-4 bg-gradient-to-br from-sky-50 to-sky-100/40 dark:from-slate-900 dark:to-slate-950 border border-sky-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-200 text-sm">Add New Reminder</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Add medications to configure custom timing schedules, food relations, and date ranges.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            id="btn-add-medicine"
            className="w-full mt-4 flex items-center justify-center gap-1.5 bg-sky-500 text-white font-display font-semibold py-2.5 rounded-2xl shadow-md shadow-sky-500/20 hover:opacity-95 transition-all text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Configure Reminder</span>
          </button>
        </div>
      </div>

      {/* Main Medicine Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Medication Schedule List (CRUD representation) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-50 dark:border-slate-850">
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Pill className="w-4 h-4 text-sky-500" />
              <span>Active Medication Schedule ({medicines.length})</span>
            </h3>
          </div>

          {medicines.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-8 text-center text-slate-500 text-xs">
              No reminders configured. Click &quot;Configure Reminder&quot; above to create one.
            </div>
          ) : (
            <div className="space-y-4">
              {medicines.map((med) => (
                <div 
                  key={med.id} 
                  id={`med-item-${med.id}`}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-sky-100 dark:hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                        <Pill className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{med.name}</h4>
                        <p className="text-[11px] text-slate-400 font-mono">Dosage: {med.dosage} • {med.frequency}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {med.timeOfDay.map((t) => (
                        <span key={t} className="inline-flex items-center gap-1 text-[9px] font-medium bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-lg border border-slate-100 dark:border-slate-700">
                          <Clock className="w-2.5 h-2.5 text-sky-500" />
                          <span>{t}</span>
                        </span>
                      ))}
                      <span className="inline-flex items-center gap-1 text-[9px] font-medium bg-sky-50/50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 px-2 py-0.5 rounded-lg border border-sky-100/30">
                        <Coffee className="w-2.5 h-2.5" />
                        <span>{med.foodRelation}</span>
                      </span>
                    </div>
                  </div>

                  {/* Days Log Checklist for last 5 days */}
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-slate-400 uppercase tracking-wider font-mono font-bold mb-1">Checklist (Last 5 Days)</span>
                      <div className="flex gap-1">
                        {pastDates.map((date) => {
                          const isTaken = !!med.adherence[date];
                          const dateObj = new Date(date);
                          const dayNum = dateObj.getDate();
                          return (
                            <button
                              key={date}
                              type="button"
                              onClick={() => onToggleAdherence(med.id, date)}
                              title={`${dateObj.toLocaleDateString()}: ${isTaken ? 'Taken' : 'Tap to check took'}`}
                              className={`w-8 h-8 rounded-lg text-[10px] font-semibold flex flex-col items-center justify-center transition-all ${
                                isTaken
                                  ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20 hover:bg-emerald-600'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-sky-100 hover:text-sky-600'
                              }`}
                            >
                              <span className="scale-75 text-[8px] font-mono opacity-60">
                                {dateObj.toLocaleDateString('en', { weekday: 'short' })[0]}
                              </span>
                              <span className="-mt-0.5 font-mono">{dayNum}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => onDeleteMedicine(med.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors md:ml-4 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20"
                      title="Remove reminder"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Adherence Index and Missed dose logs */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4 text-sky-500" />
            <span>Missed Dose Flags</span>
          </h3>

          <div className="space-y-3">
            {medicines.some((m) => pastDates.some((d) => m.adherence[d] === false)) ? (
              medicines.map((med) => {
                const missedDates = pastDates.filter((date) => med.adherence[date] === false);
                if (missedDates.length === 0) return null;
                return (
                  <div key={med.id} className="p-3.5 bg-rose-50/30 dark:bg-rose-950/10 border border-rose-100/40 dark:border-rose-900/40 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">{med.name}</span>
                      <span className="text-[9px] font-mono font-bold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 px-2 py-0.5 rounded">
                        {missedDates.length} Missed
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {missedDates.map((date) => (
                        <span key={date} className="text-[9px] font-mono bg-white dark:bg-slate-850 px-2 py-0.5 rounded border border-rose-100 text-rose-600">
                          {new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-6 bg-emerald-50/20 border border-emerald-100/30 rounded-2xl text-center text-xs text-emerald-600 space-y-1">
                <Check className="w-6 h-6 mx-auto animate-bounce" />
                <p className="font-semibold font-display">Pristine Record</p>
                <p className="text-[10px] text-slate-400">All medications scheduled in the past 5 days have been checked off taken.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Medicine Modal Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-850 pb-3">
              <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Configure Reminder</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddMed} className="space-y-4">
              {/* Med Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">MEDICINE NAME</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., Lisinopril, Metformin"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                />
              </div>

              {/* Dosage */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">DOSAGE STRENGTH</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., 10mg, 1 Capsule, 2 Puffs"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                />
              </div>

              {/* Frequency */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">FREQUENCY</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                >
                  <option value="Daily">Daily</option>
                  <option value="Twice Daily">Twice Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="As Needed">As Needed</option>
                </select>
              </div>

              {/* Timing */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">TIMING SCHEDULE</label>
                <div className="flex gap-2">
                  {['Morning', 'Afternoon', 'Night'].map((time) => {
                    const active = timeOfDay.includes(time);
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeToggle(time)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-sky-500 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Food Relation */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">RELATION TO FOOD</label>
                <select
                  value={foodRelation}
                  onChange={(e) => setFoodRelation(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                >
                  <option value="No Constraint">No Constraint</option>
                  <option value="Before Food">Before Food</option>
                  <option value="After Food">After Food</option>
                  <option value="With Food">With Food</option>
                </select>
              </div>

              {/* Date Limits */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-semibold text-slate-500 font-mono">START DATE</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-semibold text-slate-500 font-mono">END DATE</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-display font-semibold py-2.5 rounded-xl shadow-lg hover:opacity-95 text-xs"
              >
                Confirm Reminder Schedule
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
