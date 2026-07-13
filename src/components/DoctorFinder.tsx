import React, { useState } from 'react';
import { 
  UserSquare2, 
  Star, 
  MapPin, 
  Video, 
  Clock, 
  X, 
  Check, 
  Stethoscope, 
  Heart, 
  Sparkles, 
  Brain, 
  Wind, 
  Activity,
  FileText
} from 'lucide-react';
import { Doctor, Appointment } from '../types';

interface DoctorFinderProps {
  doctors: Doctor[];
  appointments: Appointment[];
  onBookAppointment: (apt: Appointment) => void;
}

export default function DoctorFinder({ doctors, appointments, onBookAppointment }: DoctorFinderProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Booking Flow state
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingTime, setBookingTime] = useState('');
  const [bookingNotes, setBookingNotes] = useState('');
  const [consultType, setConsultType] = useState<'In-person' | 'Video'>('In-person');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Specialties list
  const specialties = ['All', 'General Medicine', 'Cardiology', 'Neurology', 'Dermatology', 'Pulmonology', 'Endocrinology'];

  // Filtered doctors list
  const filteredDoctors = doctors.filter((doc) => {
    const matchSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchType = selectedType === 'All' || doc.consultationType === selectedType || doc.consultationType === 'Both';
    return matchSpecialty && matchType;
  });

  const getDoctorIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-5 h-5 text-rose-500" />;
      case 'Brain': return <Brain className="w-5 h-5 text-indigo-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-pink-500" />;
      case 'Wind': return <Wind className="w-5 h-5 text-teal-500" />;
      case 'Activity': return <Activity className="w-5 h-5 text-amber-500" />;
      default: return <Stethoscope className="w-5 h-5 text-sky-500" />;
    }
  };

  const handleOpenBooking = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setBookingTime(doc.availability[0] || '');
    setBookingNotes('');
    setBookingConfirmed(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !bookingTime) return;

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialty: selectedDoctor.specialty,
      date: bookingDate,
      time: bookingTime,
      status: 'Upcoming',
      notes: bookingNotes,
      consultationType: consultType
    };

    onBookAppointment(newApt);
    setBookingConfirmed(true);
    setTimeout(() => {
      setSelectedDoctor(null);
      setBookingConfirmed(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Directory Filter Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Recommender Directory</h2>
            <p className="text-xs text-slate-500">Find medical specialists matched to your clinical parameters.</p>
          </div>

          {/* Quick Consultation Type Filter */}
          <div className="flex gap-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-100 dark:border-slate-800 self-start md:self-center">
            <button
              onClick={() => setSelectedType('All')}
              className={`px-3 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                selectedType === 'All' ? 'bg-sky-500 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setSelectedType('In-person')}
              className={`px-3 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                selectedType === 'In-person' ? 'bg-sky-500 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              In-person
            </button>
            <button
              onClick={() => setSelectedType('Video')}
              className={`px-3 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                selectedType === 'Video' ? 'bg-sky-500 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Video Call
            </button>
          </div>
        </div>

        {/* Specialty Filter Buttons */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50 dark:border-slate-850">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                selectedSpecialty === spec
                  ? 'bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-800'
                  : 'bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-850 text-slate-500 dark:text-slate-400 hover:border-sky-100'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor directory grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => (
          <div 
            key={doc.id} 
            id={`doctor-card-${doc.id}`}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:border-sky-100 dark:hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Doctor Info Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/50 flex items-center justify-center font-bold">
                    {getDoctorIcon(doc.image)}
                  </span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100">{doc.name}</h4>
                    <span className="text-[10px] font-medium text-sky-600 dark:text-sky-400 font-mono bg-sky-50 dark:bg-sky-950/30 px-2 py-0.5 rounded-md">
                      {doc.specialty}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border border-amber-100/30">
                  <Star className="w-3 h-3 fill-amber-500 stroke-amber-500" />
                  <span>{doc.rating}</span>
                </div>
              </div>

              {/* Bio brief */}
              <p className="text-[11px] text-slate-500 leading-relaxed truncate-2-lines">
                {doc.bio}
              </p>

              {/* Clinic and distance */}
              <div className="space-y-1.5 text-[10px] text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{doc.clinic} ({doc.distance})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Video className="w-3 h-3 text-sky-500" />
                  <span>Consultations: {doc.consultationType}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2.5 pt-4 mt-4 border-t border-slate-50 dark:border-slate-850">
              <button
                onClick={() => handleOpenBooking(doc)}
                className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-display font-semibold py-2.5 rounded-xl text-xs shadow-md shadow-sky-500/10 transition-all"
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}

        {filteredDoctors.length === 0 && (
          <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center text-slate-500 text-xs">
            No doctors found matching the active directory criteria.
          </div>
        )}
      </div>

      {/* Appointment Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-xl space-y-6 relative overflow-hidden">
            
            {/* Confirmation slide-over */}
            {bookingConfirmed ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <span className="p-4 bg-emerald-500 text-white rounded-full animate-bounce">
                  <Check className="w-8 h-8" />
                </span>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Booking Confirmed!</h3>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Your consultation with {selectedDoctor.name} has been scheduled. Details added to your dashboard.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-850 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2.5 bg-sky-500/10 text-sky-500 rounded-2xl">
                      <Stethoscope className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Consultation Booking</h3>
                      <p className="text-[10px] text-slate-400 font-mono">{selectedDoctor.name} • {selectedDoctor.specialty}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs">
                  {/* Bio details */}
                  <div className="p-4 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100/40 dark:border-slate-800/40 space-y-2">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">About the Doctor</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{selectedDoctor.bio}</p>
                    <p className="text-[11px] text-slate-400 font-mono">Clinic: {selectedDoctor.clinic} • {selectedDoctor.phone}</p>
                  </div>

                  {/* Booking Date */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">CONSULTATION DATE</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">CONSULTATION TYPE</label>
                      <select
                        value={consultType}
                        onChange={(e) => setConsultType(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                      >
                        {selectedDoctor.consultationType === 'Both' ? (
                          <>
                            <option value="In-person">In-person Visit</option>
                            <option value="Video">Video Call</option>
                          </>
                        ) : (
                          <option value={selectedDoctor.consultationType as any}>{selectedDoctor.consultationType} Call</option>
                        )}
                      </select>
                    </div>
                  </div>

                  {/* Availability Slots */}
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">AVAILABLE TIME SLOTS</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedDoctor.availability.map((time) => {
                        const isSel = bookingTime === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setBookingTime(time)}
                            className={`px-3 py-2 rounded-lg font-mono font-semibold transition-all border ${
                              isSel
                                ? 'bg-sky-500 text-white border-sky-400'
                                : 'bg-slate-50 dark:bg-slate-850 text-slate-600 dark:text-slate-400 border-slate-100 hover:border-sky-200'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Booking notes */}
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 font-mono">CONSULTATION NOTES (OPTIONAL)</label>
                    <textarea
                      rows={2}
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder="Explain symptoms briefly to prepare the practitioner..."
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-display font-semibold py-2.5 rounded-xl shadow-lg shadow-sky-500/25 hover:opacity-95 text-xs"
                  >
                    Confirm Booking Schedule
                  </button>
                  </form>
                </>
              )}
          </div>
        </div>
      )}
    </div>
  );
}
