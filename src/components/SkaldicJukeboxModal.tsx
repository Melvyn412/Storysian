import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, Volume2, Music, Waves, Wind, Flame, Disc, Radio } from 'lucide-react';
import { skaldicJukebox, SKALD_TRACKS, SkaldTrackId } from '../audio/SkaldicJukebox';
import { sound } from '../audio/soundEngine';

interface SkaldicJukeboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SkaldicJukeboxModal: React.FC<SkaldicJukeboxModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState<SkaldTrackId>('valkyrie_fjord');
  const [masterVol, setMasterVol] = useState(0.65);
  const [waveVol, setWaveVol] = useState(0.35);
  const [windVol, setWindVol] = useState(0.25);
  const [fireVol, setFireVol] = useState(0.30);
  const [freqBars, setFreqBars] = useState<number[]>(new Array(16).fill(10));
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIsPlaying(skaldicJukebox.getIsPlaying());
      setCurrentTrackId(skaldicJukebox.getCurrentTrack().id);
    }
  }, [isOpen]);

  // Real-time Audio Spectrum Visualizer Loop
  useEffect(() => {
    if (!isOpen) return;

    const renderSpectrum = () => {
      const data = skaldicJukebox.getFrequencyData();
      if (data && data.length > 0) {
        const step = Math.floor(data.length / 16);
        const bars: number[] = [];
        for (let i = 0; i < 16; i++) {
          const val = data[i * step] || 0;
          bars.push(Math.max(6, Math.min(64, Math.round((val / 255) * 64))));
        }
        setFreqBars(bars);
      }
      animFrameRef.current = requestAnimationFrame(renderSpectrum);
    };

    animFrameRef.current = requestAnimationFrame(renderSpectrum);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTogglePlay = (trackId?: SkaldTrackId) => {
    sound.playButtonClick();
    const nextPlaying = skaldicJukebox.togglePlay(trackId);
    setIsPlaying(nextPlaying);
    if (trackId) {
      setCurrentTrackId(trackId);
    }
  };

  const handleMasterVolChange = (val: number) => {
    setMasterVol(val);
    skaldicJukebox.setMasterVolume(val);
  };

  const handleAmbientVolChange = (type: 'wave' | 'wind' | 'fire', val: number) => {
    if (type === 'wave') setWaveVol(val);
    else if (type === 'wind') setWindVol(val);
    else if (type === 'fire') setFireVol(val);
    skaldicJukebox.setAmbientVolume(type, val);
  };

  const currentTrack = SKALD_TRACKS.find((t) => t.id === currentTrackId) || SKALD_TRACKS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skaldic-jukebox-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/85 backdrop-blur-md select-none animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-neutral-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-950 border-b border-amber-900/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Music className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 id="skaldic-jukebox-heading" className="text-lg font-black text-white font-serif tracking-wide flex items-center gap-2">
                Skaldic Mead-Hall Jukebox
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  Synthesized Soundscape
                </span>
              </h2>
              <p className="text-xs text-neutral-400">
                Procedural Nordic melodies, war horns, ocean swell &amp; campfire ambiance.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition cursor-pointer"
            title="Close [ESC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Jukebox Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          
          {/* Visualizer & Now Playing Theater Card */}
          <div className="bg-neutral-950/90 border border-amber-500/30 rounded-2xl p-5 shadow-inner flex flex-col justify-between gap-4">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 ${isPlaying ? 'animate-pulse' : ''}`}>
                  <Disc className={`w-6 h-6 ${isPlaying ? 'animate-spin duration-3000' : ''}`} />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
                    {isPlaying ? 'Now Playing' : 'Paused'} · {currentTrack.mood}
                  </span>
                  <h3 className="text-base font-black text-white font-serif">{currentTrack.title}</h3>
                  <div className="text-xs text-neutral-400">{currentTrack.subtitle}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleTogglePlay()}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-neutral-950 flex items-center justify-center shadow-lg hover:shadow-amber-400/30 transition cursor-pointer active:scale-95 shrink-0"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>
            </div>

            {/* Live Audio Visualizer Bars */}
            <div className="h-16 bg-neutral-900/80 border border-neutral-800 rounded-xl px-4 flex items-end justify-between gap-1.5 pt-2 pb-2">
              {freqBars.map((height, idx) => (
                <div
                  key={idx}
                  className="w-full rounded-t transition-all duration-75"
                  style={{
                    height: isPlaying ? `${height}px` : '4px',
                    backgroundColor: idx % 2 === 0 ? '#f59e0b' : '#38bdf8',
                    opacity: isPlaying ? 0.9 : 0.25,
                  }}
                />
              ))}
            </div>

          </div>

          {/* Track Selector List */}
          <div>
            <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
              Select Skaldic Melody
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SKALD_TRACKS.map((track) => {
                const isSelected = track.id === currentTrackId;

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleTogglePlay(track.id)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-400 text-white shadow-md'
                        : 'bg-neutral-950/80 hover:bg-neutral-800/60 border-neutral-800 text-neutral-300'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 text-amber-400" />
                        <span>{track.title}</span>
                      </div>
                      <div className="text-[10px] text-neutral-400 mt-0.5">{track.subtitle}</div>
                    </div>

                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-amber-300">
                      {track.tempoBpm} BPM
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ambient Soundscapes Layer Mixer */}
          <div className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-4 space-y-3">
            <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-amber-400" /> Natural Fjord Soundscape Mixer
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Waves */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-neutral-300 font-semibold">
                  <span className="flex items-center gap-1">
                    <Waves className="w-3.5 h-3.5 text-sky-400" /> Fjord Waves
                  </span>
                  <span className="text-[10px] font-mono text-sky-300">{Math.round(waveVol * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={waveVol}
                  onChange={(e) => handleAmbientVolChange('wave', parseFloat(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>

              {/* Wind */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-neutral-300 font-semibold">
                  <span className="flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-cyan-300" /> Mountain Wind
                  </span>
                  <span className="text-[10px] font-mono text-cyan-300">{Math.round(windVol * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={windVol}
                  onChange={(e) => handleAmbientVolChange('wind', parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Campfire */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-neutral-300 font-semibold">
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-orange-400" /> Campfire Crackle
                  </span>
                  <span className="text-[10px] font-mono text-orange-300">{Math.round(fireVol * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={fireVol}
                  onChange={(e) => handleAmbientVolChange('fire', parseFloat(e.target.value))}
                  className="w-full accent-orange-400 cursor-pointer"
                />
              </div>

            </div>

            {/* Master Jukebox Volume */}
            <div className="pt-2 border-t border-neutral-850 flex items-center justify-between gap-4">
              <span className="text-xs text-neutral-400 font-semibold">Master Jukebox Volume</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={masterVol}
                onChange={(e) => handleMasterVolChange(parseFloat(e.target.value))}
                className="w-48 accent-amber-400 cursor-pointer"
              />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
