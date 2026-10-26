import React from 'react';
import {
  Skull,
  Zap,
  RotateCcw,
  Video,
  Shield,
  Coins,
  Sparkles,
  Heart,
} from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface RevivePromptModalProps {
  isOpen: boolean;
  silver: number;
  onWatchAdRevive: () => void;
  onSilverRevive: () => void;
  onCheckpointRespawn: () => void;
  activeNetwork: string;
}

export const RevivePromptModal: React.FC<RevivePromptModalProps> = ({
  isOpen,
  silver,
  onWatchAdRevive,
  onSilverRevive,
  onCheckpointRespawn,
  activeNetwork,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 select-none font-sans animate-fade-in">
      <div className="bg-neutral-950 border-2 border-red-500/70 rounded-2xl max-w-md w-full p-6 text-white shadow-2xl relative flex flex-col items-center text-center">
        {/* Skull / Defeat Emblem */}
        <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center text-red-400 mb-3 shadow-lg shadow-red-950">
          <Skull className="w-8 h-8 animate-pulse" />
        </div>

        <span className="text-[10px] font-black tracking-widest uppercase px-3 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/40 mb-1.5">
          Fallen in Norse Combat
        </span>

        <h2 className="text-xl sm:text-2xl font-black text-white font-['Cinzel',serif] tracking-wide mb-1">
          Valhalla Beckons!
        </h2>

        <p className="text-xs text-neutral-300 max-w-xs mb-5">
          Your shield-brothers call upon Odin! Revive on the spot with{' '}
          <strong className="text-emerald-400">150 Full Health</strong>, max stamina, and 3-second invulnerability.
        </p>

        {/* 3 Action Buttons */}
        <div className="w-full space-y-2.5">
          {/* Option 1: Rewarded Video Ad Revive (Poki / CrazyGames / H5) */}
          <button
            onClick={() => {
              sound.playButtonClick();
              onWatchAdRevive();
            }}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-black text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition cursor-pointer active:scale-95 group"
          >
            <Video className="w-4 h-4 text-neutral-950 group-hover:scale-110 transition" />
            <span>Watch Video Ad to Revive Free (150 HP)</span>
          </button>
          <div className="text-[10px] text-amber-300/80 font-mono">
            Powered by {activeNetwork === 'poki' ? 'Poki SDK' : activeNetwork === 'crazygames' ? 'CrazyGames SDK' : activeNetwork === 'google_h5' ? 'Google H5 Game Ads' : 'Rewarded Sponsor Break'}
          </div>

          {/* Option 2: Silver In-Game Revive */}
          <button
            onClick={() => {
              if (silver >= 60) {
                sound.playButtonClick();
                onSilverRevive();
              }
            }}
            disabled={silver < 60}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              silver >= 60
                ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 active:scale-95'
                : 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed'
            }`}
          >
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span>Instant Revive (60 Silver)</span>
          </button>

          {/* Option 3: Respawn at Checkpoint */}
          <button
            onClick={() => {
              sound.playButtonClick();
              onCheckpointRespawn();
            }}
            className="w-full py-2 px-4 rounded-xl text-xs text-neutral-400 hover:text-white hover:bg-neutral-900 transition cursor-pointer"
          >
            Respawn at Checkpoint Pad
          </button>
        </div>
      </div>
    </div>
  );
};
