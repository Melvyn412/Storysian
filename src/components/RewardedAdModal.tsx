import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  Award,
  Video,
  Play,
  CheckCircle,
} from 'lucide-react';
import { AdRewardType, NORSE_SPONSORS, AdSponsorInfo } from '../game/AdMediationService';
import { sound } from '../audio/soundEngine';

interface RewardedAdModalProps {
  isOpen: boolean;
  placement: AdRewardType | null;
  onRewardComplete: () => void;
  onClose: () => void;
  activeNetwork: string;
}

export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  isOpen,
  placement,
  onRewardComplete,
  onClose,
  activeNetwork,
}) => {
  const [timeLeft, setTimeLeft] = useState(10);
  const [isMuted, setIsMuted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [sponsor, setSponsor] = useState<AdSponsorInfo>(NORSE_SPONSORS[0]);

  useEffect(() => {
    if (!isOpen) return;

    // Pick random sponsor
    const randomSponsor = NORSE_SPONSORS[Math.floor(Math.random() * NORSE_SPONSORS.length)];
    setSponsor(randomSponsor);
    setTimeLeft(10);
    setIsCompleted(false);

    sound.playButtonClick();

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsCompleted(true);
          sound.playVictoryTriumph();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen || !placement) return null;

  const rewardLabel =
    placement === 'rune_wheel'
      ? '+1 Free Prize Wheel Spin'
      : placement === 'revive_heal'
      ? 'Valhalla Full Restore (150 HP)'
      : 'Immediate Battle Revive (150 HP)';

  const progressPercent = Math.min(100, Math.round(((10 - timeLeft) / 10) * 100));

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 select-none font-sans animate-fade-in">
      <div className="bg-neutral-950 border-2 border-amber-500/70 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative flex flex-col text-white">
        {/* Top Ad Network Status Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-neutral-300 uppercase tracking-wider text-[10px]">
              Sponsor Video Break ·{' '}
              <span className="text-amber-400 font-mono">
                {activeNetwork === 'poki'
                  ? 'Poki SDK'
                  : activeNetwork === 'crazygames'
                  ? 'CrazyGames SDK'
                  : activeNetwork === 'google_h5'
                  ? 'Google H5 Game Ads'
                  : 'Viking Ad Network'}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white cursor-pointer transition"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            {isCompleted ? (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white cursor-pointer transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="px-2 py-0.5 rounded bg-neutral-800 text-[11px] font-mono font-bold text-amber-300">
                Reward in {timeLeft}s
              </span>
            )}
          </div>
        </div>

        {/* Video Player Display Screen */}
        <div className="relative aspect-video w-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-amber-950/40 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
          {/* Animated Background Ambience */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${sponsor.accentColor} 0%, transparent 70%)`,
            }}
          />

          {/* Sponsor Emblems & Clip Content */}
          <div className="relative z-10 flex flex-col items-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl border-2 mb-3 transform hover:scale-105 transition"
              style={{
                backgroundColor: `${sponsor.accentColor}25`,
                borderColor: sponsor.accentColor,
              }}
            >
              {sponsor.icon}
            </div>

            <span
              className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-1.5"
              style={{
                backgroundColor: `${sponsor.accentColor}20`,
                color: sponsor.accentColor,
              }}
            >
              {sponsor.category}
            </span>

            <h3 className="text-xl sm:text-2xl font-black text-white font-['Cinzel',serif] tracking-wide mb-1 drop-shadow">
              {sponsor.name}
            </h3>

            <p className="text-xs text-neutral-300 max-w-sm line-clamp-2 leading-relaxed">
              {sponsor.tagline}
            </p>
          </div>

          {/* Video Playhead Simulation Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-neutral-800">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Bottom Reward Action Bar */}
        <div className="p-4 bg-neutral-900 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">
                Target Reward
              </div>
              <div className="text-xs font-bold text-amber-300">{rewardLabel}</div>
            </div>
          </div>

          {isCompleted ? (
            <button
              onClick={() => {
                onRewardComplete();
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer active:scale-95 animate-bounce-once"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Claim Your Reward!</span>
            </button>
          ) : (
            <div className="text-xs text-neutral-400 font-semibold flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-amber-400 border-t-transparent animate-spin shrink-0" />
              <span>Viewing sponsor video ({timeLeft}s left)...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
