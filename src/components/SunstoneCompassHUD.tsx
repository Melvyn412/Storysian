import React from 'react';
import { Sun, Moon, Sparkles, Sunset, Sunrise, Play, Pause, X } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface SunstoneCompassHUDProps {
  isOpen: boolean;
  onClose: () => void;
  timeOfDay: number; // 0 to 24
  isAutoCycle: boolean;
  onSetTimeOfDay: (hour: number) => void;
  onToggleAutoCycle: () => void;
}

export const SunstoneCompassHUD: React.FC<SunstoneCompassHUDProps> = ({
  isOpen,
  onClose,
  timeOfDay,
  isAutoCycle,
  onSetTimeOfDay,
  onToggleAutoCycle,
}) => {
  if (!isOpen) return null;

  const formatTime = (hour: number) => {
    const h = Math.floor(hour);
    const m = Math.floor((hour - h) * 60);
    const hStr = h.toString().padStart(2, '0');
    const mStr = m.toString().padStart(2, '0');
    return `${hStr}:${mStr}`;
  };

  const getTimePeriodName = (hour: number) => {
    if (hour >= 21 || hour < 5) return '🌌 Aurora Midnight';
    if (hour >= 5 && hour < 8) return '🌅 Odin\'s Golden Dawn';
    if (hour >= 8 && hour < 17) return '☀️ High Fjord Noon';
    return '🌇 Crimson Sunset';
  };

  return (
    <div className="fixed top-16 right-4 z-40 w-80 bg-neutral-950/95 backdrop-blur-md border border-amber-500/50 rounded-2xl p-4 shadow-2xl shadow-black/80 select-none animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
            <Sun className="w-4 h-4 animate-spin duration-1000" />
          </div>
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider font-serif">
              Sunstone Compass
            </h4>
            <div className="text-[10px] text-amber-300 font-mono font-bold">
              {formatTime(timeOfDay)} · {getTimePeriodName(timeOfDay)}
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 rounded text-neutral-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="grid grid-cols-4 gap-1.5 py-3">
        <button
          type="button"
          onClick={() => {
            sound.playButtonClick();
            onSetTimeOfDay(6.5);
          }}
          className={`px-2 py-2 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
            timeOfDay >= 5 && timeOfDay < 8
              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
          }`}
        >
          <Sunrise className="w-4 h-4 text-amber-400" />
          <span className="text-[9px] font-bold">Dawn</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playButtonClick();
            onSetTimeOfDay(12.0);
          }}
          className={`px-2 py-2 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
            timeOfDay >= 8 && timeOfDay < 17
              ? 'bg-sky-500/20 border-sky-400 text-sky-200'
              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
          }`}
        >
          <Sun className="w-4 h-4 text-sky-400" />
          <span className="text-[9px] font-bold">Noon</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playButtonClick();
            onSetTimeOfDay(18.5);
          }}
          className={`px-2 py-2 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
            timeOfDay >= 17 && timeOfDay < 21
              ? 'bg-orange-500/20 border-orange-400 text-orange-200'
              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
          }`}
        >
          <Sunset className="w-4 h-4 text-orange-400" />
          <span className="text-[9px] font-bold">Sunset</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playButtonClick();
            onSetTimeOfDay(23.5);
          }}
          className={`px-2 py-2 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
            timeOfDay >= 21 || timeOfDay < 5
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 ring-1 ring-emerald-400'
              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
          }`}
          title="Northern Lights (Aurora Borealis) Celestial Sky"
        >
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-[9px] font-bold">Aurora</span>
        </button>
      </div>

      {/* Scrub Slider */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-[10px] text-neutral-400">
          <span>00:00 Midnight</span>
          <span>12:00 High Noon</span>
          <span>24:00</span>
        </div>
        <input
          type="range"
          min="0"
          max="24"
          step="0.25"
          value={timeOfDay}
          onChange={(e) => onSetTimeOfDay(parseFloat(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>

      {/* Auto cycle toggle footer */}
      <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
        <span className="text-[10px] text-neutral-400">Dynamic Celestial Flow</span>
        <button
          type="button"
          onClick={onToggleAutoCycle}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            isAutoCycle
              ? 'bg-amber-500 text-neutral-950 shadow-md'
              : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
          }`}
        >
          {isAutoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isAutoCycle ? 'Flowing Realtime' : 'Time Frozen'}</span>
        </button>
      </div>

    </div>
  );
};
