import React from 'react';
import { X, Calendar, Check, Gift, Sparkles } from 'lucide-react';
import { ODIN_DAILY_STREAK_REWARDS } from '../game/robloxFeaturesConfig';

interface DailyStreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakDay: number; // 1..7 current streak step
  claimedDays: number[];
  canClaimToday: boolean;
  onClaimToday: () => void;
}

export const DailyStreakModal: React.FC<DailyStreakModalProps> = ({
  isOpen,
  onClose,
  streakDay,
  claimedDays,
  canClaimToday,
  onClaimToday,
}) => {
  if (!isOpen) return null;

  const currentReward =
    ODIN_DAILY_STREAK_REWARDS.find((r) => r.day === streakDay) || ODIN_DAILY_STREAK_REWARDS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 select-none font-sans">
      <div className="w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-neutral-900 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-['Cinzel',serif]">
                Odin&apos;s 7-Day Daily Tribute Calendar
              </h2>
              <p className="text-xs text-neutral-400">
                Return daily to claim escalating Silver, Valor, Timber, Iron &amp; a Day 7 Mystic Pet Hatch
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer"
            aria-label="Close Daily Streak Calendar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary & Primary Action */}
        <div className="px-6 py-4 bg-neutral-900/50 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-neutral-400">
              Current Streak: <span className="font-bold text-amber-300 tabular-nums">Day {streakDay} of 7</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{currentReward.title}</span>
            </div>
            <div className="text-sm font-semibold text-white mt-0.5">{currentReward.rewardLabel}</div>
          </div>

          <button
            onClick={onClaimToday}
            disabled={!canClaimToday}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition whitespace-nowrap ${
              canClaimToday
                ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-lg cursor-pointer'
                : 'bg-neutral-800 text-neutral-400 cursor-not-allowed'
            }`}
          >
            {canClaimToday ? (
              <>
                <Gift className="w-4 h-4" />
                <span>Claim Day {streakDay} Tribute</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Today&apos;s Tribute Claimed — Return Tomorrow</span>
              </>
            )}
          </button>
        </div>

        {/* 7-Day Grid */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 flex-1">
          {ODIN_DAILY_STREAK_REWARDS.map((item) => {
            const isClaimed = claimedDays.includes(item.day);
            const isToday = item.day === streakDay;
            const isDay7 = item.day === 7;

            return (
              <div
                key={item.day}
                className={`p-4 rounded-xl border transition flex flex-col justify-between gap-3 ${
                  isDay7 ? 'sm:col-span-2 lg:col-span-2' : ''
                } ${
                  isToday && canClaimToday
                    ? 'bg-amber-950/30 border-amber-400 ring-1 ring-amber-400/50'
                    : isClaimed
                    ? 'bg-emerald-950/20 border-emerald-500/40'
                    : 'bg-neutral-900/75 border-neutral-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold tabular-nums text-amber-300">
                      Day {item.day}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isClaimed
                          ? 'text-emerald-400'
                          : isToday && canClaimToday
                          ? 'text-amber-300'
                          : 'text-neutral-500'
                      }`}
                    >
                      {isClaimed ? 'Claimed' : isToday && canClaimToday ? 'Ready Today' : 'Upcoming'}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                    {isDay7 && <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />}
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1">{item.rewardLabel}</p>
                </div>

                <div className="pt-2.5 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono tabular-nums text-neutral-400">
                  <span>+{item.silver.toLocaleString()} Silver</span>
                  <span>+{item.valor.toLocaleString()} Valor</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
