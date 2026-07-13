import React, { useState } from 'react';
import { ToggleLeft, ToggleRight } from 'lucide-react';

interface BodyMapProps {
  selectedLocation: string;
  onSelectLocation: (location: string) => void;
  bodySide: 'front' | 'back';
  onToggleSide: (side: 'front' | 'back') => void;
}

export default function BodyMap({
  selectedLocation,
  onSelectLocation,
  bodySide,
  onToggleSide
}: BodyMapProps) {
  const frontRegions = [
    { id: 'Head', label: 'Head / Brain', cx: 100, cy: 30, r: 18, color: 'bg-sky-500' },
    { id: 'Neck', label: 'Neck / Throat', cx: 100, cy: 55, r: 8, color: 'bg-indigo-400' },
    { id: 'Chest / Lungs', label: 'Chest / Lungs', cx: 100, cy: 80, r: 16, color: 'bg-emerald-500' },
    { id: 'Heart', label: 'Heart', cx: 90, cy: 85, r: 10, color: 'bg-rose-500' },
    { id: 'Abdomen', label: 'Abdomen / Stomach', cx: 100, cy: 120, r: 18, color: 'bg-amber-500' },
    { id: 'Arms / Hands', label: 'Arms / Hands', cx: 55, cy: 105, r: 12, color: 'bg-teal-400' },
    { id: 'Legs / Feet', label: 'Legs / Feet', cx: 85, cy: 195, r: 14, color: 'bg-violet-400' },
  ];

  const backRegions = [
    { id: 'Head', label: 'Back of Head', cx: 100, cy: 30, r: 18, color: 'bg-sky-500' },
    { id: 'Neck', label: 'Neck / Cervical', cx: 100, cy: 55, r: 8, color: 'bg-indigo-400' },
    { id: 'Upper Back', label: 'Upper Back', cx: 100, cy: 85, r: 16, color: 'bg-emerald-500' },
    { id: 'Lower Back', label: 'Lower Back / Spine', cx: 100, cy: 125, r: 18, color: 'bg-amber-500' },
    { id: 'Arms / Hands', label: 'Shoulders & Arms', cx: 55, cy: 105, r: 12, color: 'bg-teal-400' },
    { id: 'Legs / Feet', label: 'Legs / Calves', cx: 85, cy: 195, r: 14, color: 'bg-violet-400' },
  ];

  const activeRegions = bodySide === 'front' ? frontRegions : backRegions;

  return (
    <div className="flex flex-col items-center bg-sky-50/40 dark:bg-slate-900/40 border border-sky-100 dark:border-slate-800 p-4 rounded-2xl">
      <div className="flex items-center justify-between w-full mb-4">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
          Interactive Anatomy Picker
        </span>
        <button
          type="button"
          onClick={() => onToggleSide(bodySide === 'front' ? 'back' : 'front')}
          className="flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:opacity-80 transition-opacity bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-sky-100 dark:border-slate-700"
        >
          <span>View: {bodySide === 'front' ? 'Anterior' : 'Posterior'}</span>
          {bodySide === 'front' ? (
            <ToggleLeft className="w-5 h-5 text-sky-500" />
          ) : (
            <ToggleRight className="w-5 h-5 text-sky-500" />
          )}
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 w-full">
        {/* Schematic Canvas representation using SVG */}
        <div className="relative w-48 h-64 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl shadow-inner flex items-center justify-center p-2 overflow-hidden">
          {/* Abstract anatomical silhouette background */}
          <svg className="w-full h-full text-slate-200 dark:text-slate-800 transition-colors" viewBox="0 0 200 260">
            {/* Outline body silhouette */}
            <path
              d="M 100 12 C 108 12, 118 20, 118 32 C 118 42, 108 50, 100 50 C 92 50, 82 42, 82 32 C 82 20, 92 12, 100 12 Z 
                 M 94 51 L 106 51 C 112 51, 134 56, 138 72 C 142 88, 148 110, 148 130 C 148 134, 142 136, 140 132 C 136 125, 131 105, 131 92 L 126 92 L 124 160 L 118 245 C 118 252, 110 252, 110 245 L 102 165 L 98 165 L 90 245 C 90 252, 82 252, 82 245 L 76 160 L 74 92 L 69 92 C 69 105, 64 125, 60 132 C 58 136, 52 134, 52 130 C 52 110, 58 88, 62 72 C 66 56, 88 51, 94 51 Z"
              fill="currentColor"
            />
            
            {/* Interactive Region hotspots */}
            {activeRegions.map((region) => {
              const isSelected = selectedLocation === region.id;
              return (
                <g key={region.id} className="cursor-pointer group" onClick={() => onSelectLocation(region.id)}>
                  <circle
                    cx={region.cx}
                    cy={region.cy}
                    r={isSelected ? region.r + 4 : region.r}
                    className={`transition-all duration-300 ${
                      isSelected
                        ? 'fill-sky-500/30 stroke-sky-500 stroke-2 ring-4 ring-sky-300'
                        : 'fill-slate-400/20 stroke-slate-400 group-hover:fill-sky-400/40 group-hover:stroke-sky-400'
                    }`}
                  />
                  <circle
                    cx={region.cx}
                    cy={region.cy}
                    r={isSelected ? 6 : 4}
                    className={`transition-all duration-300 ${
                      isSelected ? 'fill-sky-500 animate-pulse' : 'fill-slate-500 group-hover:fill-sky-400'
                    }`}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Dynamic selector list */}
        <div className="flex-1 w-full grid grid-cols-2 gap-2">
          {activeRegions.map((region) => {
            const isSelected = selectedLocation === region.id;
            return (
              <button
                key={region.id}
                type="button"
                id={`body-region-${region.id.toLowerCase().replace(/\s/g, '-')}`}
                onClick={() => onSelectLocation(region.id)}
                className={`text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20 translate-x-1'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : region.color}`} />
                  <span>{region.label}</span>
                </div>
              </button>
            );
          })}
          <button
            type="button"
            id="body-region-general"
            onClick={() => onSelectLocation('General Body')}
            className={`text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all col-span-2 ${
              selectedLocation === 'General Body'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700'
            }`}
          >
            <div className="flex items-center gap-2 justify-center">
              <span className={`w-2 h-2 rounded-full ${selectedLocation === 'General Body' ? 'bg-white' : 'bg-pink-400'}`} />
              <span>General / Systemic (Fever, chills, body aches)</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
