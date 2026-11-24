import React, { useState } from 'react';
import { Camera, X, Download, Sliders, Sparkles, Eye, Sun, Image as ImageIcon } from 'lucide-react';
import { sound } from '../audio/soundEngine';

export type PhotoFilter = 'none' | 'fimbulwinter' | 'blood_moon' | 'sepia_odin' | 'aurora_glow' | 'nordic_noir';
export type AvatarPhotoPose = 'ready' | 'triumph' | 'shield_guard' | 'roar';

interface PhotoModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerName: string;
  playerClan: string;
  fov: number;
  onChangeFov: (fov: number) => void;
  onSelectPose: (pose: AvatarPhotoPose) => void;
  onCaptureScreenshot: (filter: PhotoFilter, showWatermark: boolean, showFrame: boolean) => void;
}

const PHOTO_FILTERS: { id: PhotoFilter; name: string; previewColor: string; description: string }[] = [
  { id: 'none', name: 'Vivid Fjord', previewColor: '#38bdf8', description: 'Natural Nordic lighting and vivid colors.' },
  { id: 'fimbulwinter', name: 'Fimbulwinter Frost', previewColor: '#67e8f9', description: 'Crisp cold cyan tint and ice contrast.' },
  { id: 'blood_moon', name: 'Blood Sun Raid', previewColor: '#ef4444', description: 'Fiery crimson dusk and high-drama shadows.' },
  { id: 'sepia_odin', name: 'Odin\'s Parchment', previewColor: '#d97706', description: 'Mythic warm golden sepia chronicle tone.' },
  { id: 'aurora_glow', name: 'Aurora Celestial', previewColor: '#10b981', description: 'Emerald Northern Lights glow and deep blacks.' },
  { id: 'nordic_noir', name: 'Glacial Noir', previewColor: '#94a3b8', description: 'Stark black-and-white Norse monochrome.' },
];

const PHOTO_POSES: { id: AvatarPhotoPose; name: string; icon: string }[] = [
  { id: 'ready', name: 'Battle Ready', icon: '⚔️' },
  { id: 'triumph', name: 'War Horn Triumph', icon: '📯' },
  { id: 'shield_guard', name: 'Shield Guard', icon: '🛡️' },
  { id: 'roar', name: 'Berserker Roar', icon: '🔥' },
];

export const PhotoModeModal: React.FC<PhotoModeModalProps> = ({
  isOpen,
  onClose,
  playerName,
  playerClan,
  fov,
  onChangeFov,
  onSelectPose,
  onCaptureScreenshot,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<PhotoFilter>('none');
  const [selectedPose, setSelectedPose] = useState<AvatarPhotoPose>('ready');
  const [showWatermark, setShowWatermark] = useState(true);
  const [showFrame, setShowFrame] = useState(true);
  const [isCapturing, setIsCapturing] = useState(false);

  if (!isOpen) return null;

  const handleCapture = () => {
    sound.playButtonClick();
    setIsCapturing(true);
    setTimeout(() => {
      onCaptureScreenshot(selectedFilter, showWatermark, showFrame);
      setIsCapturing(false);
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none select-none flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200">
      
      {/* Top Bar Overlay */}
      <div className="pointer-events-auto flex items-center justify-between bg-neutral-950/90 backdrop-blur-md border border-neutral-800 rounded-2xl px-5 py-3 shadow-2xl max-w-2xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
            <Camera className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider font-serif">
              Cinematic Viking Photo Mode [F2]
            </h3>
            <p className="text-[10px] text-neutral-400">
              Drag mouse to rotate orbit camera · Adjust cinematic lens &amp; filters
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white cursor-pointer transition"
          title="Exit Photo Mode [ESC]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Screen Frame Preview Guide Overlay */}
      {showFrame && (
        <div className="absolute inset-8 sm:inset-12 border-2 border-amber-500/30 rounded-3xl pointer-events-none flex flex-col justify-between p-4">
          <div className="flex justify-between text-[10px] text-amber-400/60 font-mono">
            <span>[4K UHD · 3840×2160]</span>
            <span>FOCOS LENS {Math.round(fov)}mm</span>
          </div>

          {showWatermark && (
            <div className="self-end text-right bg-neutral-950/80 backdrop-blur-sm border border-amber-500/40 px-3.5 py-1.5 rounded-xl shadow-lg">
              <div className="text-[8px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                Storysian Presents
              </div>
              <div className="text-[11px] font-black text-amber-300 font-serif tracking-wider">
                VIKING WAR COUNCIL: NORTHERN FURY
              </div>
              <div className="text-[9px] text-neutral-300 font-mono">
                {playerName} · Clan {playerClan}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bottom Control Drawer */}
      <div className="pointer-events-auto max-w-3xl mx-auto w-full bg-neutral-950/95 backdrop-blur-md border border-amber-500/50 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-3.5">
        
        {/* Controls Row: FOV Slider, Pose Selector, Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* FOV Lens Slider */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-neutral-300">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-amber-400" /> Field of View (FOV)
              </span>
              <span className="font-mono text-amber-300">{Math.round(fov)}°</span>
            </div>
            <input
              type="range"
              min="35"
              max="85"
              step="1"
              value={fov}
              onChange={(e) => onChangeFov(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-neutral-500">
              <span>Cinematic 35mm</span>
              <span>Standard 60mm</span>
              <span>Wide 85mm</span>
            </div>
          </div>

          {/* Action Pose Selector */}
          <div>
            <div className="text-[11px] font-bold text-neutral-300 mb-1">
              Warrior Stance
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {PHOTO_POSES.map((pose) => (
                <button
                  key={pose.id}
                  type="button"
                  onClick={() => {
                    sound.playButtonClick();
                    setSelectedPose(pose.id);
                    onSelectPose(pose.id);
                  }}
                  className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer flex items-center gap-1.5 ${
                    selectedPose === pose.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  <span>{pose.icon}</span>
                  <span className="truncate">{pose.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-col justify-center gap-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
                className="rounded accent-amber-400 cursor-pointer"
              />
              <span>Runic Watermark Badge</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showFrame}
                onChange={(e) => setShowFrame(e.target.checked)}
                className="rounded accent-amber-400 cursor-pointer"
              />
              <span>Golden Viewport Frame</span>
            </label>
          </div>

        </div>

        {/* Filter Palette Row */}
        <div>
          <div className="text-[11px] font-bold text-neutral-300 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Atmospheric Color Filters
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PHOTO_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  sound.playButtonClick();
                  setSelectedFilter(f.id);
                }}
                className={`p-2 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                  selectedFilter === f.id
                    ? 'bg-neutral-800 border-amber-400 shadow-md ring-1 ring-amber-400'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                  style={{ backgroundColor: f.previewColor }}
                />
                <span className="text-[10px] font-bold truncate w-full">{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Capture Action Button */}
        <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
          <div className="text-[10px] text-neutral-400">
            Exports pristine UI-free 4K snapshot ready for wallpaper &amp; social sharing.
          </div>

          <button
            type="button"
            onClick={handleCapture}
            disabled={isCapturing}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-500/25 transition cursor-pointer active:scale-95 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>{isCapturing ? 'Snapping...' : 'Export 4K Wallpaper'}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
