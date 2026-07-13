import React, { useState, useEffect } from 'react';
import { 
  AlertOctagon, 
  Phone, 
  MapPin, 
  Activity, 
  Clock, 
  ShieldAlert, 
  Compass, 
  Check, 
  X,
  Navigation
} from 'lucide-react';

export default function EmergencyRoom() {
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);
  const [sosActive, setSosActive] = useState(false);
  const [ambulanceDispatched, setAmbulanceDispatched] = useState(false);

  const emergencyHospitals = [
    { name: "Apollo Greams Road Emergency Trauma Center", address: "Greams Road, Thousand Lights, Chennai, Tamil Nadu", distance: "1.2 km", phone: "1066", traumaLevel: "Level I Super Specialty", status: "Open" },
    { name: "Rajiv Gandhi Government General Hospital (RGGGH)", address: "Poonamallee High Rd, Park Town, Chennai, Tamil Nadu", distance: "2.5 km", phone: "044-25305000", traumaLevel: "Level I Apex Trauma", status: "Open" },
    { name: "Ganga Hospital - Trauma & Orthopedics Center", address: "313 Mettupalayam Road, Coimbatore, Tamil Nadu", distance: "4.8 km", phone: "0422-2250000", traumaLevel: "Level I Trauma", status: "Busy" },
    { name: "Christian Medical College (CMC) ER", address: "CMC Hospital Campus, Ida Scudder Rd, Vellore, Tamil Nadu", distance: "6.5 km", phone: "0416-2281000", traumaLevel: "Level I Trauma", status: "Open" }
  ];

  useEffect(() => {
    if (sosCountdown === null) return;
    if (sosCountdown === 0) {
      setSosCountdown(null);
      setSosActive(true);
      setAmbulanceDispatched(true);
      return;
    }

    const timer = setTimeout(() => {
      setSosCountdown(sosCountdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [sosCountdown]);

  const handleTriggerSOS = () => {
    setSosCountdown(3);
    setAmbulanceDispatched(false);
  };

  const handleCancelSOS = () => {
    setSosCountdown(null);
    setSosActive(false);
  };

  return (
    <div className="space-y-6">
      {/* SOS Giant CTA Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        {sosCountdown !== null ? (
          <div className="space-y-4 py-8">
            <span className="w-24 h-24 rounded-full bg-rose-600 text-white flex items-center justify-center text-3xl font-display font-bold animate-ping mx-auto">
              {sosCountdown}
            </span>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-rose-600 text-lg">SOS COUNTDOWN TRIGGERED</h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Emergency dispatchers will be called automatically when countdown reaches 0.
              </p>
            </div>
            <button
              onClick={handleCancelSOS}
              className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-display font-bold rounded-xl text-xs transition-all"
            >
              Cancel SOS Dispatch
            </button>
          </div>
        ) : ambulanceDispatched ? (
          <div className="space-y-4 py-8">
            <span className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <Check className="w-10 h-10 animate-bounce" />
            </span>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-emerald-600 dark:text-emerald-400 text-lg">Ambulance Dispatched!</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm">
                A Level I paramedic unit has been dispetched to your detected location coordinates. First responders are on route. Keep line clear.
              </p>
            </div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={handleCancelSOS}
                className="px-5 py-2.5 bg-rose-50 text-rose-600 font-display font-semibold rounded-xl text-xs hover:bg-rose-100 transition-colors"
              >
                Reset SOS Status
              </button>
              <a
                href="tel:108"
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-display font-semibold rounded-xl text-xs transition-all"
              >
                Call Tamil Nadu Emergency Line (108)
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-6">
            <button
              onClick={handleTriggerSOS}
              id="btn-trigger-sos"
              className="w-36 h-36 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex flex-col items-center justify-center shadow-xl shadow-rose-600/30 border-8 border-rose-500/20 transition-all scale-100 hover:scale-105 active:scale-95 duration-200 group relative"
            >
              <AlertOctagon className="w-10 h-10 animate-pulse mb-1" />
              <span className="font-display font-bold text-xs uppercase tracking-widest">Trigger</span>
              <span className="font-display font-bold text-base uppercase -mt-0.5">SOS</span>
              
              {/* Outer pulse effect */}
              <span className="absolute inset-0 rounded-full border border-rose-500 animate-ping opacity-30" />
            </button>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Press and Hold for immediate SOS</h3>
              <p className="text-xs text-slate-500 max-w-md">
                Triggering SOS will instantly simulate contact with regional ambulance dispatchers, transmit medical allergies records, and alert emergency contacts.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Hospital details & Map Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Nearby Emergency Rooms directory */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-50 dark:border-slate-850">
            <span className="p-2 bg-rose-500/10 text-rose-500 rounded-xl">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Nearby Trauma Centers & ER Directories
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {emergencyHospitals.map((hosp, idx) => (
              <div 
                key={idx} 
                className="p-4 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100/60 dark:border-slate-800/60 rounded-2xl hover:border-rose-100 dark:hover:border-rose-950/30 transition-colors flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{hosp.name}</h4>
                    <span className="text-[9px] font-mono font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 px-2 py-0.5 rounded">
                      {hosp.traumaLevel}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{hosp.address} ({hosp.distance})</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                    hosp.status === 'Open' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {hosp.status}
                  </span>
                  <a
                    href={`tel:${hosp.phone}`}
                    className="p-2 bg-white dark:bg-slate-850 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-500 hover:text-rose-600 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors"
                    title={`Call ${hosp.name}`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Placeholder Graphic */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-1 pb-3">
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-rose-500" />
              <span>Patient Geolocation Coordinates</span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">LAT: 13.0827° N, LON: 80.2707° E • Chennai, Tamil Nadu</p>
          </div>

          {/* Interactive looking map visual placeholder using styled lines */}
          <div className="relative w-full h-44 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex items-center justify-center overflow-hidden">
            {/* Map lines */}
            <div className="absolute inset-0 opacity-[0.12] dark:opacity-[0.15]">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-sky-500" />
              <div className="absolute top-0 left-1/3 w-1 h-full bg-sky-500" />
              <div className="absolute top-1/4 left-0 w-full h-1 bg-sky-500 rotate-12" />
              <div className="absolute top-0 left-2/3 w-1.5 h-full bg-sky-500 -rotate-45" />
            </div>

            {/* Target Crosshair */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-rose-600/20 flex items-center justify-center animate-ping">
                <div className="w-3 h-3 rounded-full bg-rose-600" />
              </div>
              <span className="text-[8px] font-mono bg-rose-600 text-white px-1.5 py-0.5 rounded mt-1 shadow font-bold">
                PATIENT LOCATED
              </span>
            </div>

            {/* Nearby Hospital Nodes */}
            <div className="absolute top-8 left-12 w-2.5 h-2.5 rounded-full bg-sky-600 animate-pulse" title="St. Jude" />
            <div className="absolute bottom-10 right-16 w-2.5 h-2.5 rounded-full bg-sky-600 animate-pulse" title="Oakwood" />
          </div>

          <div className="flex items-center gap-2 border-t border-slate-50 dark:border-slate-850 pt-4 mt-4">
            <Navigation className="w-4 h-4 text-sky-500" />
            <p className="text-[10px] text-slate-500 leading-normal">
              Emergency Services are synchronized with your device GPS telemetry, ensuring active medical dispatch is exact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
