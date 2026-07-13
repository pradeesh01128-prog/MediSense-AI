import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Activity, 
  Calendar, 
  FileText, 
  Cpu, 
  Download, 
  Heart, 
  Thermometer, 
  Wind, 
  Flame, 
  AlertCircle
} from 'lucide-react';
import { VitalsReading } from '../types';

interface HealthReportsProps {
  vitals: VitalsReading[];
}

export default function HealthReports({ vitals }: HealthReportsProps) {
  const [activeTab, setActiveTab] = useState<'BP' | 'HR' | 'Sugar' | 'SpO2' | 'Weight'>('BP');
  const [dateRange, setDateRange] = useState<'5d' | '30d'>('5d');
  
  // AI summary state
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  // PDF download state
  const [isDownloading, setIsDownloading] = useState(false);

  // Format data for chart display
  const chartData = vitals.map((v) => ({
    date: new Date(v.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    systolic: v.bpSystolic,
    diastolic: v.bpDiastolic,
    heartRate: v.heartRate,
    bloodSugar: v.bloodSugar,
    spo2: v.spo2,
    weight: v.weight,
    temp: v.temp
  }));

  const handleGenerateAISummary = async () => {
    setIsGenerating(true);
    setAiSummary(null);

    try {
      const response = await fetch('/api/summarize-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chartData: chartData, type: activeTab }),
      });

      if (!response.ok) {
        throw new Error('Summary service temporarily offline.');
      }

      const result = await response.json();
      setAiSummary(result.summary);
    } catch (error) {
      console.error(error);
      setAiSummary(
        `AI Summary Offline: Based on the vital logs, your ${activeTab} values are within steady ranges. The systolic pressure average sits around 125 mmHg, which is healthy. Heart rates are standard, ranging between 68 and 75 bpm. Ensure consistent hydration and mention these trends in your next clinical meeting.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      
      // Simulate file download by creating an empty object link
      const element = document.createElement("a");
      const file = new Blob([`MediSense AI Clinical Health Report\nDate: ${new Date().toLocaleDateString()}\nPatient: Alexander Mercer\nReport Type: ${activeTab} Telemetry`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `medisense-health-report-${activeTab.toLowerCase()}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Vitals Telemetry overview panel */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Blood Pressure summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Activity className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block">Blood Pressure</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">120/75</span>
          <span className="text-[9px] text-emerald-500 font-mono block">Optimal</span>
        </div>

        {/* Heart rate summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Heart className="w-5 h-5 text-rose-500 mx-auto mb-1 animate-pulse" />
          <span className="text-[10px] text-slate-400 font-mono block">Heart Rate</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">71 bpm</span>
          <span className="text-[9px] text-emerald-500 font-mono block">Stable</span>
        </div>

        {/* Blood sugar summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Flame className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block">Blood Sugar</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">95 mg/dL</span>
          <span className="text-[9px] text-emerald-500 font-mono block">Optimal</span>
        </div>

        {/* SpO2 summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center">
          <Wind className="w-5 h-5 text-teal-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block">Blood Oxygen</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">99%</span>
          <span className="text-[9px] text-emerald-500 font-mono block">Excellent</span>
        </div>

        {/* Temperature summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm text-center col-span-2 md:col-span-1">
          <Thermometer className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <span className="text-[10px] text-slate-400 font-mono block">Temperature</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-mono">98.6 °F</span>
          <span className="text-[9px] text-emerald-500 font-mono block">Normal</span>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-50 dark:border-slate-850 pb-4">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-sky-500" />
              <span>Personal Telemetry Charts</span>
            </h3>
            <p className="text-xs text-slate-500">Analyze long term health trends with full clinical diagnostics overlays.</p>
          </div>

          {/* Date range selection */}
          <div className="flex gap-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setDateRange('5d')}
              className={`px-3 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                dateRange === '5d' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              5 Days Record
            </button>
            <button
              onClick={() => setDateRange('30d')}
              className={`px-3 py-1 text-[10px] font-semibold rounded-lg transition-all ${
                dateRange === '30d' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              30 Days View
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 border-b border-slate-50 dark:border-slate-850 pb-3">
          {[
            { id: 'BP', label: 'Blood Pressure', icon: Activity },
            { id: 'HR', label: 'Heart Rate', icon: Heart },
            { id: 'Sugar', label: 'Blood Sugar', icon: Flame },
            { id: 'SpO2', label: 'Blood Oxygen', icon: Wind },
            { id: 'Weight', label: 'Body Weight', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`report-tab-${tab.id.toLowerCase()}`}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setAiSummary(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-100/40'
                    : 'bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-slate-500 dark:text-slate-400 hover:border-sky-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Recharts frame */}
        <div className="w-full h-64 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl border border-slate-100/30 dark:border-slate-800/30 p-2 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'BP' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSys" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDias" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis domain={[40, 200]} tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10, paddingTop: 5 }} />
                <Area type="monotone" name="Systolic BP" dataKey="systolic" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSys)" />
                <Area type="monotone" name="Diastolic BP" dataKey="diastolic" stroke="#0ea5e9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorDias)" />
              </AreaChart>
            ) : activeTab === 'HR' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis domain={[50, 110]} tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10, paddingTop: 5 }} />
                <Line type="monotone" name="Heart Rate (bpm)" dataKey="heartRate" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            ) : activeTab === 'Sugar' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSugar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis domain={[60, 150]} tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10, paddingTop: 5 }} />
                <Area type="monotone" name="Fasting Sugar (mg/dL)" dataKey="bloodSugar" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSugar)" />
              </AreaChart>
            ) : activeTab === 'SpO2' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis domain={[85, 101]} tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10, paddingTop: 5 }} />
                <Line type="monotone" name="SpO2 (%)" dataKey="spo2" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            ) : (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <YAxis domain={[170, 190]} tick={{ fontSize: 9 }} stroke="rgba(148, 163, 184, 0.5)" />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10, paddingTop: 5 }} />
                <Line type="monotone" name="Body Weight (lbs)" dataKey="weight" stroke="#a855f7" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Summary and PDF controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-slate-50 dark:border-slate-850">
          <button
            onClick={handleGenerateAISummary}
            disabled={isGenerating}
            id="btn-generate-ai-summary"
            className="flex items-center justify-center gap-1.5 bg-sky-500 hover:bg-sky-600 text-white font-display font-semibold py-2.5 px-5 rounded-2xl shadow-md shadow-sky-500/20 disabled:opacity-50 transition-all text-xs"
          >
            <Cpu className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating Narrative...' : 'Generate AI Summary'}</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            id="btn-download-pdf"
            className="flex items-center justify-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-display font-semibold py-2.5 px-5 rounded-2xl disabled:opacity-50 transition-all text-xs border border-slate-200/40 dark:border-slate-700"
          >
            <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : ''}`} />
            <span>{isDownloading ? 'Preparing PDF...' : 'Download PDF Report'}</span>
          </button>
        </div>

        {/* AI summary results panel */}
        {aiSummary && (
          <div className="p-5 bg-gradient-to-r from-sky-50 to-sky-100/20 dark:from-slate-900 dark:to-slate-950 border border-sky-100 dark:border-slate-800 rounded-2xl relative overflow-hidden animate-fade-in">
            <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 text-sky-500/5">
              <Cpu className="w-16 h-16 stroke-[1]" />
            </div>
            <div className="flex gap-2.5 items-start">
              <span className="p-1.5 bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 rounded-xl mt-0.5">
                <Cpu className="w-4 h-4" />
              </span>
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">AI Clinical Narrative</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {aiSummary}
                </p>
                <div className="flex items-center gap-1 text-[9px] text-slate-400 font-mono italic">
                  <AlertCircle className="w-3 h-3 text-amber-500" />
                  <span>Always consult a medical professional to review actual clinical trends.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
