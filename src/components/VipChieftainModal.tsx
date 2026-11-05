import React, { useState, useEffect } from 'react';
import {
  Crown,
  X,
  Sparkles,
  Gift,
  Check,
  Zap,
  Shield,
  Coins,
  Clock,
  Heart,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { VIP_CHIEFTAIN_CONFIG } from '../game/monetizationConfig';
import { sound } from '../audio/soundEngine';

interface VipChieftainModalProps {
  isOpen: boolean;
  onClose: () => void;
  silver: number;
  valor: number;
  isVipChieftain: boolean;
  lastTributeClaimTimestamp: number;
  onActivateVip: (method: 'gbp' | 'silver') => void;
  onClaimDailyTribute: () => void;
}

export const VipChieftainModal: React.FC<VipChieftainModalProps> = ({
  isOpen,
  onClose,
  silver,
  valor,
  isVipChieftain,
  lastTributeClaimTimestamp,
  onActivateVip,
  onClaimDailyTribute,
}) => {
  const [timeLeftStr, setTimeLeftStr] = useState<string>('00:00:00');
  const [canClaimTribute, setCanClaimTribute] = useState<boolean>(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const elapsed = now - lastTributeClaimTimestamp;
      const remaining = VIP_CHIEFTAIN_CONFIG.dailyTributeIntervalMs - elapsed;

      if (remaining <= 0) {
        setTimeLeftStr('Ready to Claim!');
        setCanClaimTribute(true);
      } else {
        setCanClaimTribute(false);
        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
        setTimeLeftStr(
          `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        );
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lastTributeClaimTimestamp]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-neutral-950 border-2 border-yellow-500/80 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-yellow-950/50 text-neutral-100">
        {/* Glow Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-neutral-950 via-yellow-950/70 to-neutral-950 border-b border-yellow-600/40 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-500/60 flex items-center justify-center text-3xl shadow-inner shadow-yellow-500/30">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                  {isVipChieftain ? 'Valhalla Patron Active' : 'Premium Chieftain Club'}
                </span>
              </div>
              <h2 className="text-2xl font-black tracking-wide text-yellow-200 uppercase font-serif drop-shadow">
                Valhalla Chieftain VIP Crown
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playButtonClick();
              onClose();
            }}
            className="w-9 h-9 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/60 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh] custom-scrollbar">
          {/* Daily Tribute Shrine Box */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-amber-950/40 via-neutral-900 to-yellow-950/30 border border-yellow-500/50 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/40 flex items-center justify-center text-2xl">
                  🎁
                </div>
                <div>
                  <h3 className="font-bold text-base text-yellow-300 flex items-center gap-2">
                    Daily Sunstone Tribute Chest
                  </h3>
                  <p className="text-xs text-neutral-300">
                    High Jarl’s daily offering: <strong className="text-yellow-400">+650 Silver</strong> & <strong className="text-amber-400">+250 Valor</strong>
                  </p>
                </div>
              </div>

              <div>
                {isVipChieftain ? (
                  canClaimTribute ? (
                    <button
                      onClick={() => {
                        sound.playVictoryTriumph();
                        onClaimDailyTribute();
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-400 hover:from-yellow-400 hover:to-amber-400 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-yellow-500/40 transition-transform active:scale-95 animate-pulse flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Claim Tribute Now</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-xs font-mono text-neutral-300">
                      <Clock className="w-4 h-4 text-yellow-400 animate-spin" />
                      <span>Next in: {timeLeftStr}</span>
                    </div>
                  )
                ) : (
                  <button
                    onClick={() => {
                      sound.playButtonClick();
                      onActivateVip('gbp');
                    }}
                    className="px-4 py-2 rounded-xl bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/50 text-yellow-300 text-xs font-bold transition-colors"
                  >
                    Activate VIP to Claim
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Perks Grid */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-black text-neutral-400 mb-3">
              Included Valhalla Patron Privileges
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VIP_CHIEFTAIN_CONFIG.perks.map((perk, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800 flex items-start gap-3"
                >
                  <span className="text-2xl mt-0.5">{perk.icon}</span>
                  <div>
                    <h5 className="font-bold text-xs text-neutral-200">{perk.title}</h5>
                    <p className="text-[11px] text-neutral-400 leading-relaxed mt-0.5">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activation Footer */}
          {!isVipChieftain ? (
            <div className="p-4 rounded-xl bg-neutral-900 border border-yellow-600/40 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm font-black text-yellow-300">
                  Join the Valhalla Chieftain Club
                </div>
                <div className="text-xs text-neutral-400">
                  Cancel or renew anytime. 100% cloud persistent across sessions.
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    sound.playVictoryTriumph();
                    onActivateVip('silver');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-amber-600/50 text-amber-300 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Unlock (500 🪙)
                </button>
                <button
                  onClick={() => {
                    sound.playVictoryTriumph();
                    onActivateVip('gbp');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-yellow-500/30 transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <Crown className="w-4 h-4" />
                  <span>Join (£4.99/mo)</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-600/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Your Valhalla Chieftain VIP Crown is Active! Golden Wings & Perks Equipped.</span>
              </div>
              <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Lifetime / Monthly
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
