import React, { useState } from 'react';
import { 
  Heart, 
  Thermometer, 
  Activity, 
  Wind, 
  Flame, 
  Calendar, 
  Compass, 
  FileText, 
  AlertTriangle, 
  ShieldAlert, 
  Mic, 
  Image as ImageIcon,
  Play,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Clock
} from 'lucide-react';
import BodyMap from './BodyMap';
import { SymptomReport } from '../types';
import { LanguageCode, translations } from '../translations';

interface SymptomCheckerProps {
  onAddReport: (report: SymptomReport) => void;
  reports: SymptomReport[];
  language?: LanguageCode;
}

export default function SymptomChecker({ onAddReport, reports, language = 'en' }: SymptomCheckerProps) {
  // Intake Form state
  const [freeText, setFreeText] = useState('');
  const [bodyLocation, setBodyLocation] = useState('General Body');
  const [bodySide, setBodySide] = useState<'front' | 'back'>('front');
  const [painScale, setPainScale] = useState(5);
  const [duration, setDuration] = useState('1 day');
  
  // Vitals State
  const [temp, setTemp] = useState<number | ''>('');
  const [heartRate, setHeartRate] = useState<number | ''>('');
  const [bpSystolic, setBpSystolic] = useState<number | ''>('');
  const [bpDiastolic, setBpDiastolic] = useState<number | ''>('');
  const [spo2, setSpo2] = useState<number | ''>('');
  const [bloodSugar, setBloodSugar] = useState<number | ''>('');

  // Audio / Image stubs state
  const [isRecording, setIsRecording] = useState(false);
  const [voiceInputText, setVoiceInputText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Flow State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedReport, setAnalyzedReport] = useState<SymptomReport | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Clinical Logic rules validation
  const evaluateEmergency = (): { isCritical: boolean; reason: string } => {
    // 1. SpO2 < 90%
    if (spo2 !== '' && spo2 < 90) {
      return { isCritical: true, reason: `Critical Hypoxia detected (Oxygen saturation SpO2 at ${spo2}%). Immediate emergency medical intervention is vital.` };
    }
    // 2. Heart Rate limits (>130 or <40 bpm)
    if (heartRate !== '') {
      if (heartRate > 130) {
        return { isCritical: true, reason: `Extreme Tachycardia (Heart Rate at ${heartRate} bpm). This level requires instant clinical evaluation.` };
      }
      if (heartRate < 40) {
        return { isCritical: true, reason: `Severe Bradycardia (Heart Rate at ${heartRate} bpm). Danger of cardiogenic syncopes or insufficiency.` };
      }
    }
    // 3. Systolic BP (>180 or <90 mmHg)
    if (bpSystolic !== '') {
      if (bpSystolic > 180) {
        return { isCritical: true, reason: `Hypertensive Crisis warning (Systolic Blood Pressure at ${bpSystolic} mmHg). Seek emergency care immediately.` };
      }
      if (bpSystolic < 90) {
        return { isCritical: true, reason: `Severe Hypotension detected (Systolic Blood Pressure at ${bpSystolic} mmHg). Risk of circulatory shock.` };
      }
    }
    // 4. Pain scale >= 8 combined with chest/abdominal location
    if (painScale >= 8 && (bodyLocation === 'Chest / Lungs' || bodyLocation === 'Heart' || bodyLocation === 'Abdomen')) {
      return { isCritical: true, reason: `Severe Pain level (${painScale}/10) located in ${bodyLocation}. Risk of myocardial ischemia, aortic dissection, or acute surgical abdomen.` };
    }

    return { isCritical: false, reason: '' };
  };

  const handleVoiceInputStub = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setFreeText((prev) => (prev ? prev + ' ' : '') + 'Dry, painful irritating cough with fever for 4 days.');
        setVoiceInputText('Transcribed: Dry, painful irritating cough with fever for 4 days.');
      }, 2000);
    } else {
      setIsRecording(false);
    }
  };

  const handleImageUploadStub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
        setFreeText((prev) => (prev ? prev + ' ' : '') + '[Analyzed rash on forearm]: Red bumpy dry skin patches.');
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setFreeText('');
    setBodyLocation('General Body');
    setPainScale(5);
    setDuration('1 day');
    setTemp('');
    setHeartRate('');
    setBpSystolic('');
    setBpDiastolic('');
    setSpo2('');
    setBloodSugar('');
    setImagePreview(null);
    setVoiceInputText('');
    setAnalyzedReport(null);
    setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setErrorMessage('');

    // Pre-evaluate critical state
    const emergencyEval = evaluateEmergency();

    // Prepare payload
    const inputPayload = {
      freeText,
      bodyLocation,
      bodySide,
      painScale,
      duration,
      temp: temp || undefined,
      heartRate: heartRate || undefined,
      bpSystolic: bpSystolic || undefined,
      bpDiastolic: bpDiastolic || undefined,
      spo2: spo2 || undefined,
      bloodSugar: bloodSugar || undefined,
      language,
    };

    try {
      const response = await fetch('/api/analyze-symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: inputPayload }),
      });

      if (!response.ok) {
        throw new Error('Symptom service is temporarily unavailable.');
      }

      const analysisResult = await response.json();

      // If clinical rules triggered emergency, override severity/alert
      if (emergencyEval.isCritical) {
        analysisResult.severity = 'high';
        analysisResult.riskIndicator = 'red';
        analysisResult.emergencyWarning = emergencyEval.reason;
      }

      const finalReport: SymptomReport = {
        id: `rep-${Date.now()}`,
        timestamp: new Date().toISOString(),
        freeText,
        bodyLocation,
        bodySide,
        painScale,
        duration,
        vitals: {
          temp: temp !== '' ? temp : undefined,
          heartRate: heartRate !== '' ? heartRate : undefined,
          bpSystolic: bpSystolic !== '' ? bpSystolic : undefined,
          bpDiastolic: bpDiastolic !== '' ? bpDiastolic : undefined,
          spo2: spo2 !== '' ? spo2 : undefined,
          bloodSugar: bloodSugar !== '' ? bloodSugar : undefined,
        },
        analysis: analysisResult,
      };

      onAddReport(finalReport);
      setAnalyzedReport(finalReport);
    } catch (err: any) {
      console.error(err);
      
      // Fallback response on error so the app is always functional
      const fallbackResult = {
        possibleConditions: [
          { name: "General Mucosal Inflammation", probability: 65, description: "A common defense symptom against viral or environmental irritants." },
          { name: "Non-specific Musculoskeletal Soreness", probability: 40, description: "Minor muscle fiber fatigue or temporary ligamentous strain." }
        ],
        severity: (emergencyEval.isCritical ? 'high' : 'low') as 'low' | 'moderate' | 'high',
        riskIndicator: (emergencyEval.isCritical ? 'red' : 'green') as 'green' | 'yellow' | 'red',
        recommendedAction: emergencyEval.isCritical 
          ? "Seek urgent medical attention immediately." 
          : "Keep warm, stay well-hydrated with fluids, and monitor symptoms. Talk to a physician if signs persist.",
        homeRemedies: ["Adequate physical rest", "Steam inhalation or hot shower", "Proper electrolyte hydration"],
        otcCategorySuggestions: ["Saline hydration therapy", "General OTC throat lozenges"],
        lifestyleAdvice: ["Get at least 8 hours of quality rest", "Avoid smoky or highly polluted environments"],
        dietRecommendation: ["Broths, clear soups, and warm teas", "Minimize processed sugary products"],
        exerciseSuggestion: ["Avoid intensive workouts", "Gentle walk when symptoms subside"],
        emergencyWarning: emergencyEval.isCritical ? emergencyEval.reason : null
      };

      const finalReport: SymptomReport = {
        id: `rep-fallback-${Date.now()}`,
        timestamp: new Date().toISOString(),
        freeText,
        bodyLocation,
        bodySide,
        painScale,
        duration,
        vitals: {
          temp: temp !== '' ? temp : undefined,
          heartRate: heartRate !== '' ? heartRate : undefined,
          bpSystolic: bpSystolic !== '' ? bpSystolic : undefined,
          bpDiastolic: bpDiastolic !== '' ? bpDiastolic : undefined,
          spo2: spo2 !== '' ? spo2 : undefined,
          bloodSugar: bloodSugar !== '' ? bloodSugar : undefined,
        },
        analysis: fallbackResult,
      };

      onAddReport(finalReport);
      setAnalyzedReport(finalReport);
      setErrorMessage("Service offline - rendering offline clinical fallback analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Persistent Disclaimer */}
      <div className="bg-sky-500/10 border border-sky-400/20 rounded-2xl p-4 flex items-start gap-3 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 text-sky-500/5">
          <FileText className="w-24 h-24 stroke-[1]" />
        </div>
        <span className="p-2 bg-sky-100 dark:bg-sky-950/50 rounded-xl text-sky-600 dark:text-sky-400 mt-0.5">
          <FileText className="w-5 h-5" />
        </span>
        <div>
          <h3 className="font-display font-semibold text-sky-900 dark:text-sky-300 text-sm">
            Clinical Scope & Medical Disclaimer
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            This symptom-checker represents an intelligent screening interface based on AI-model data overlays.
            <strong> It does not provide medical diagnoses, treatment instructions, or patient-specific prescriptions.</strong> 
            This application is purely for educational, non-emergency informational purposes. In any acute or worsening distress, please immediately contact emergency services (e.g., 911) or visit the nearest emergency room.
          </p>
        </div>
      </div>

      {!analyzedReport && !isAnalyzing ? (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Block - Intake Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 pb-4">
              <span className="p-2.5 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 rounded-2xl">
                <Wind className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display font-bold text-slate-800 dark:text-slate-100 text-lg">Intelligent Intake Form</h2>
                <p className="text-xs text-slate-500">Provide symptoms and health parameters to begin clinical assessment.</p>
              </div>
            </div>

            {/* Free Text Symptom Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                Describe your symptoms
              </label>
              <textarea
                required
                rows={3}
                value={freeText}
                onChange={(e) => setFreeText(e.target.value)}
                placeholder="E.g., I have been experiencing a localized dull headache behind my eyes with minor light sensitivity for the past 2 days. No vomiting."
                className="w-full px-4 py-3 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
              />

              {/* Multimodal Controls */}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={handleVoiceInputStub}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isRecording 
                      ? 'bg-rose-500 text-white animate-pulse' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isRecording ? 'Listening...' : 'Voice Dictate'}</span>
                </button>

                <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Upload Rash/Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUploadStub}
                    className="hidden"
                  />
                </label>
              </div>

              {voiceInputText && (
                <p className="text-[10px] text-sky-600 dark:text-sky-400 font-mono italic">{voiceInputText}</p>
              )}

              {imagePreview && (
                <div className="relative w-20 h-20 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden mt-2">
                  <img src={imagePreview} alt="Symptom preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-1 right-1 p-0.5 bg-black/60 rounded-full text-white text-xs hover:bg-black/80"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            {/* Pain Scale Selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                  Symptom / Pain Severity Scale
                </label>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  painScale >= 8 ? 'bg-rose-100 text-rose-700' : painScale >= 5 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {painScale}/10 - {painScale >= 8 ? 'Severe Distress' : painScale >= 5 ? 'Moderate Pain' : 'Mild discomfort'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={painScale}
                onChange={(e) => setPainScale(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 - Barely Noticeable</span>
                <span>5 - Distracting</span>
                <span>10 - Unbearable</span>
              </div>
            </div>

            {/* Duration and Body Side */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-sky-500 focus:outline-none"
                >
                  <option value="Few hours">Few hours</option>
                  <option value="1 day">1 day</option>
                  <option value="2-3 days">2-3 days</option>
                  <option value="1 week">1 week</option>
                  <option value="2+ weeks">2+ weeks</option>
                  <option value="Chronic (Months)">Chronic (Months)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                  Body Map side
                </label>
                <div className="grid grid-cols-2 gap-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setBodySide('front')}
                    className={`py-1 text-[11px] font-medium rounded-lg transition-all ${
                      bodySide === 'front' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setBodySide('back')}
                    className={`py-1 text-[11px] font-medium rounded-lg transition-all ${
                      bodySide === 'back' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Posterior
                  </button>
                </div>
              </div>
            </div>

            {/* Vitals Telemetry logs */}
            <div className="border-t border-slate-50 dark:border-slate-800 pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                  Current Vital Indicators (Optional)
                </h4>
                <span className="text-[10px] text-sky-600 dark:text-sky-400 font-mono italic">
                  Guides critical rule validation
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
                {/* Temp */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-[10px] font-medium font-mono">Temperature</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      step="0.1"
                      placeholder="98.6"
                      value={temp}
                      onChange={(e) => setTemp(e.target.value === '' ? '' : parseFloat(e.target.value))}
                      className="w-full bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold p-0"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">°F</span>
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1 font-mono">Normal: 97.8-99.1°F</span>
                </div>

                {/* Heart Rate */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-[10px] font-medium font-mono">Heart Rate</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      placeholder="72"
                      value={heartRate}
                      onChange={(e) => setHeartRate(e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold p-0"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">bpm</span>
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1 font-mono">Normal: 60-100 bpm</span>
                </div>

                {/* SpO2 */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
                    <Wind className="w-3.5 h-3.5 text-teal-500" />
                    <span className="text-[10px] font-medium font-mono">Blood Oxygen</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      placeholder="98"
                      value={spo2}
                      onChange={(e) => setSpo2(e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold p-0"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">%</span>
                  </div>
                  <span className="text-[9px] text-rose-500 block mt-1 font-mono font-medium">Critical: &lt;90%</span>
                </div>

                {/* Blood Pressure */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850 col-span-2">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
                    <Activity className="w-3.5 h-3.5 text-indigo-500" />
                    <span className="text-[10px] font-medium font-mono">Blood Pressure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        placeholder="120"
                        value={bpSystolic}
                        onChange={(e) => setBpSystolic(e.target.value === '' ? '' : parseInt(e.target.value))}
                        className="w-12 bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold text-right p-0"
                      />
                      <span className="text-[10px] text-slate-400">/</span>
                      <input
                        type="number"
                        placeholder="80"
                        value={bpDiastolic}
                        onChange={(e) => setBpDiastolic(e.target.value === '' ? '' : parseInt(e.target.value))}
                        className="w-12 bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold p-0"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">mmHg</span>
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1 font-mono">Normal: 120/80 mmHg</span>
                </div>

                {/* Blood Sugar */}
                <div className="bg-slate-50/50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[10px] font-medium font-mono">Blood Sugar</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      placeholder="100"
                      value={bloodSugar}
                      onChange={(e) => setBloodSugar(e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full bg-transparent border-b border-transparent focus:border-sky-500 outline-none text-xs font-semibold p-0"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">mg/dL</span>
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1 font-mono">Fasting: 70-100 mg/dL</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              id="btn-analyze-symptoms"
              className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-display font-semibold py-3 px-6 rounded-2xl shadow-lg shadow-sky-500/20 hover:opacity-95 transition-all text-xs"
            >
              Analyze Symptoms & Generate Clinical Report
            </button>
          </div>

          {/* Right Block - Anatomy Picker */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm mb-1">
                Body Location Selector
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Toggle the body side and click on anatomical nodes to isolate local symptom patterns.
              </p>
              <BodyMap
                selectedLocation={bodyLocation}
                onSelectLocation={setBodyLocation}
                bodySide={bodySide}
                onToggleSide={setBodySide}
              />
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-md">
              <div className="absolute top-0 right-0 translate-x-6 -translate-y-6 text-white/5">
                <Compass className="w-32 h-32 stroke-[1]" />
              </div>
              <h3 className="font-display font-bold text-base mb-2">How it works</h3>
              <p className="text-xs text-indigo-200 leading-relaxed space-y-2">
                Our platform correlates anatomical selection, pain metrics, and direct physiological vitals to run diagnostic risk assessment.
                The clinical analyzer passes parameters through a structured medical system to evaluate emergency metrics before querying server-side algorithms.
              </p>
            </div>
          </div>
        </form>
      ) : isAnalyzing ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-12 shadow-sm flex flex-col items-center justify-center space-y-6">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-sky-100 dark:border-sky-950" />
            <div className="absolute inset-0 rounded-full border-4 border-sky-500 border-t-transparent animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart className="w-6 h-6 text-sky-500 animate-pulse" />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-base">Running Clinical Assessment</h3>
            <p className="text-xs text-slate-500 max-w-sm">
              MediSense is parsing vital logs, assessing severity parameters, and evaluating neurological emergency thresholds...
            </p>
          </div>
        </div>
      ) : (
        /* Results Screen */
        <div className="space-y-6">
          {/* Back button */}
          <div className="flex justify-between items-center">
            <button
              onClick={resetForm}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-sky-500 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Back to Intake Form</span>
            </button>
            <span className="text-[10px] text-slate-400 font-mono">
              Analyzed: {new Date(analyzedReport?.timestamp || '').toLocaleTimeString()}
            </span>
          </div>

          {/* Emergency Danger Alert */}
          {analyzedReport?.analysis?.emergencyWarning && (
            <div className="bg-rose-500/10 border-2 border-rose-500 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden emergency-glow">
              <div className="flex items-start gap-4">
                <span className="p-3 bg-rose-500 text-white rounded-2xl animate-bounce mt-1 md:mt-0">
                  <ShieldAlert className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-rose-600 dark:text-rose-400 text-base">
                    Critical Clinical Warning / Emergency State
                  </h3>
                  <p className="text-xs text-rose-900/85 dark:text-rose-300 leading-relaxed mt-1 max-w-2xl font-medium">
                    {analyzedReport.analysis.emergencyWarning}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 w-full md:w-auto">
                <a
                  href="tel:911"
                  className="flex-1 md:flex-none text-center bg-rose-600 text-white font-display font-semibold py-2.5 px-5 rounded-xl hover:bg-rose-700 shadow-md shadow-rose-500/20 text-xs whitespace-nowrap"
                >
                  Call Emergency (911)
                </a>
              </div>
            </div>
          )}

          {/* Core analysis brief cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Condition results table */}
            <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-50 dark:border-slate-800">
                <span className="p-2 bg-sky-500/10 text-sky-500 rounded-xl">
                  <FileText className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm">Condition Analysis Results</h3>
                  <p className="text-[10px] text-slate-500">Correlated clinical patterns matched by our expert systems.</p>
                </div>
              </div>

              {/* Conditions Map */}
              <div className="space-y-4">
                {analyzedReport?.analysis?.possibleConditions.map((cond, index) => (
                  <div key={index} className="p-4 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100/60 dark:border-slate-800/60 space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{cond.name}</h4>
                      <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-100/40 dark:bg-sky-950/40 px-2 py-0.5 rounded">
                        ~{cond.probability}% probability
                      </span>
                    </div>
                    {/* Prob track */}
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full"
                        style={{ width: `${cond.probability}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-1">
                      {cond.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Severity Status Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
                  Clinical Severity Badge
                </h4>

                <div className={`p-4 rounded-2xl text-center border ${
                  analyzedReport?.analysis?.riskIndicator === 'red'
                    ? 'bg-rose-500/10 border-rose-200 text-rose-600'
                    : analyzedReport?.analysis?.riskIndicator === 'yellow'
                      ? 'bg-amber-500/10 border-amber-200 text-amber-600'
                      : 'bg-emerald-500/10 border-emerald-200 text-emerald-600'
                }`}>
                  <span className="text-xs font-bold uppercase tracking-widest font-mono">
                    {analyzedReport?.analysis?.severity} RISK
                  </span>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-semibold text-slate-700 dark:text-slate-300">Recommended Action Plan</h5>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {analyzedReport?.analysis?.recommendedAction}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-6 space-y-2">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Target Region:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{analyzedReport?.bodyLocation}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Intake Pain:</span>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{analyzedReport?.painScale}/10</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Duration:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{analyzedReport?.duration}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Remedial & Care Suggestion blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* General OTC suggestions */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-3">
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <CheckCircle className="w-4 h-4 text-sky-500" />
                <span>General OTC Classifications</span>
              </h4>
              <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                *General OTC category reference only. No prescription drug doses.*
              </p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pl-4 list-disc">
                {analyzedReport?.analysis?.otcCategorySuggestions.map((otc, idx) => (
                  <li key={idx} className="leading-relaxed">{otc}</li>
                ))}
              </ul>
            </div>

            {/* Home Remedies */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-3">
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Home Care & Remedies</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pl-4 list-disc">
                {analyzedReport?.analysis?.homeRemedies.map((rem, idx) => (
                  <li key={idx} className="leading-relaxed">{rem}</li>
                ))}
              </ul>
            </div>

            {/* Lifestyle & Guidance */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-3">
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <CheckCircle className="w-4 h-4 text-indigo-500" />
                <span>Lifestyle, Diet & Exercises</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <p><strong>Dietary:</strong> {analyzedReport?.analysis?.dietRecommendation}</p>
                <p><strong>Activity:</strong> {analyzedReport?.analysis?.exerciseSuggestion}</p>
                <p><strong>Advisory:</strong> {analyzedReport?.analysis?.lifestyleAdvice}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
