import React, { useState } from 'react';
import {
  X,
  Crown,
  Trophy,
  Flame,
  Check,
  Lock,
  Sparkles,
  ChevronRight,
  Shield,
  Coins,
  Scroll,
  Calendar,
  Zap,
} from 'lucide-react';
import {
  SEASON_1_BATTLE_PASS_TIERS,
  DEFAULT_SEASON_QUESTS,
  BattlePassTierReward,
  DailyBattlePassQuest,
} from '../game/monetizationConfig';
import { sound } from '../audio/soundEngine';

interface RagnarokBattlePassModalProps {
  isOpen: boolean;
  onClose: () => void;
  silver: number;
  valor: number;
  currentXp: number;
  currentLevel: number;
  hasGoldPass: boolean;
  claimedFreeTiers: number[];
  claimedGoldTiers: number[];
  onClaimTier: (tierNum: number, isGold: boolean) => void;
  onClaimAll: () => void;
  onUnlockGoldPass: () => void;
  onFastForwardTier: () => void;
}

export const RagnarokBattlePassModal: React.FC<RagnarokBattlePassModalProps> = ({
  isOpen,
  onClose,
  silver,
  valor,
  currentXp,
  currentLevel,
  hasGoldPass,
  claimedFreeTiers,
  claimedGoldTiers,
  onClaimTier,
  onClaimAll,
  onUnlockGoldPass,
  onFastForwardTier,
}) => {
  const [activeTab, setActiveTab] = useState<'tiers' | 'quests'>('tiers');
  const [quests, setQuests] = useState<DailyBattlePassQuest[]>(DEFAULT_SEASON_QUESTS);

  if (!isOpen) return null;

  // Calculate XP progress to next tier
  const currentTierObj = SEASON_1_BATTLE_PASS_TIERS.find((t) => t.tier === currentLevel) || SEASON_1_BATTLE_PASS_TIERS[0];
  const nextTierObj = SEASON_1_BATTLE_PASS_TIERS.find((t) => t.tier === currentLevel + 1);
  const xpCurrentStep = currentXp - (currentTierObj ? currentTierObj.requiredXp : 0);
  const xpNeededStep = nextTierObj ? nextTierObj.requiredXp - currentTierObj.requiredXp : 1000;
  const progressPercent = nextTierObj
    ? Math.min(100, Math.max(0, Math.round(((currentXp - currentTierObj.requiredXp) / xpNeededStep) * 100)))
    : 100;

  // Check if any unclaimed rewards exist
  const unclaimedCount = SEASON_1_BATTLE_PASS_TIERS.reduce((acc, t) => {
    let count = 0;
    if (currentLevel >= t.tier && !claimedFreeTiers.includes(t.tier)) count++;
    if (hasGoldPass && currentLevel >= t.tier && !claimedGoldTiers.includes(t.tier)) count++;
    return acc + count;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl h-[92vh] max-h-[820px] bg-neutral-950 border-2 border-amber-600/70 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-amber-950/40 text-neutral-100">
        {/* Top Banner / Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-neutral-950 via-amber-950/60 to-neutral-950 border-b border-amber-700/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-2xl shadow-inner">
              ⚔️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Season 1 • 54 Days Left
                </span>
                {hasGoldPass && (
                  <span className="text-xs uppercase tracking-widest font-black px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 flex items-center gap-1">
                    <Crown className="w-3 h-3 text-yellow-400" /> Gold Chieftain Active
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-black tracking-wide text-amber-200 uppercase font-serif drop-shadow-md">
                Ragnarök War Council Pass
              </h2>
              <p className="text-xs text-neutral-400">
                Blood of the Einherjar — Earn Season XP from raids, outposts, fish & crypts to unlock legendary spoils.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Fast Forward Button */}
            <button
              onClick={() => {
                sound.playButtonClick();
                onFastForwardTier();
              }}
              title="Fast-forward +1 Battle Pass Tier for 150 Silver"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-neutral-300 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Fast-Forward Tier</span>
              <span className="text-amber-400 font-bold ml-1">(150 🪙)</span>
            </button>

            {/* Claim All Available */}
            {unclaimedCount > 0 && (
              <button
                onClick={() => {
                  sound.playVictoryTriumph();
                  onClaimAll();
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-600/30 transition-transform active:scale-95 animate-pulse"
              >
                <Sparkles className="w-4 h-4" />
                <span>Claim All ({unclaimedCount})</span>
              </button>
            )}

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
        </div>

        {/* Level Progression & Gold Upgrade Banner */}
        <div className="px-6 py-4 bg-neutral-900/60 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-[260px]">
            <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-b from-neutral-800 to-neutral-900 border-2 border-amber-500/60 shadow-lg">
              <span className="text-[10px] font-black uppercase text-amber-400">Tier</span>
              <span className="text-xl font-black text-amber-100">{currentLevel}</span>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className="text-neutral-300">
                  Total Season Points: <strong className="text-amber-300">{currentXp} XP</strong>
                </span>
                <span className="text-neutral-400">
                  {nextTierObj ? `Next Tier at ${nextTierObj.requiredXp} XP` : 'Max Tier Achieved'}
                </span>
              </div>
              <div className="w-full h-3 bg-neutral-950 rounded-full border border-neutral-800 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {!hasGoldPass && (
            <div className="flex items-center gap-3 bg-gradient-to-r from-yellow-950/60 via-amber-900/40 to-yellow-950/60 border border-yellow-500/50 p-2.5 rounded-xl">
              <div className="text-xs">
                <div className="font-bold text-yellow-300 flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5 text-yellow-400" /> Upgrade to Gold Chieftain Pass
                </div>
                <div className="text-[11px] text-yellow-100/70">
                  Unlock 10 extra mythic tiers, titles & 3,500 bonus silver!
                </div>
              </div>
              <button
                onClick={() => {
                  sound.playVictoryTriumph();
                  onUnlockGoldPass();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-neutral-950 text-xs font-black uppercase tracking-wider shadow transition-transform active:scale-95"
              >
                Unlock (£6.99 / 500 📯)
              </button>
            </div>
          )}
        </div>

        {/* Tab Selection */}
        <div className="px-6 pt-3 bg-neutral-950 flex gap-4 border-b border-neutral-800">
          <button
            onClick={() => {
              sound.playButtonClick();
              setActiveTab('tiers');
            }}
            className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'tiers'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>50-Tier Rewards Path</span>
          </button>
          <button
            onClick={() => {
              sound.playButtonClick();
              setActiveTab('quests');
            }}
            className={`pb-2.5 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'quests'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Daily Season Quests</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar bg-neutral-950">
          {activeTab === 'tiers' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {SEASON_1_BATTLE_PASS_TIERS.map((tierItem) => {
                  const isUnlocked = currentLevel >= tierItem.tier;
                  const isFreeClaimed = claimedFreeTiers.includes(tierItem.tier);
                  const isGoldClaimed = claimedGoldTiers.includes(tierItem.tier);

                  return (
                    <div
                      key={tierItem.tier}
                      className={`relative flex flex-col rounded-xl border p-3.5 transition-all ${
                        isUnlocked
                          ? 'bg-neutral-900/90 border-amber-600/60 shadow-lg shadow-amber-950/20'
                          : 'bg-neutral-950/70 border-neutral-800 opacity-80'
                      }`}
                    >
                      {/* Tier Number Header */}
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-neutral-800">
                        <span className="text-xs font-black uppercase text-amber-400 flex items-center gap-1">
                          Tier {tierItem.tier}
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          {tierItem.requiredXp} XP
                        </span>
                      </div>

                      {/* 1. Free Track Reward */}
                      <div className="mb-3 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800/80">
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-neutral-400 mb-1">
                          <span>Einherjar Free</span>
                          {isFreeClaimed ? (
                            <span className="text-emerald-400 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Claimed
                            </span>
                          ) : isUnlocked ? (
                            <span className="text-amber-400 animate-pulse">Ready</span>
                          ) : (
                            <span className="text-neutral-600 flex items-center gap-0.5">
                              <Lock className="w-3 h-3" /> Locked
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{tierItem.freeReward.icon}</span>
                          <span className="text-xs font-semibold text-neutral-200 line-clamp-1">
                            {tierItem.freeReward.label}
                          </span>
                        </div>
                        {isUnlocked && !isFreeClaimed && (
                          <button
                            onClick={() => {
                              sound.playCoinJingle();
                              onClaimTier(tierItem.tier, false);
                            }}
                            className="mt-2 w-full py-1 text-[11px] font-bold rounded bg-amber-600 hover:bg-amber-500 text-neutral-950 transition-colors uppercase tracking-wider"
                          >
                            Claim Free
                          </button>
                        )}
                      </div>

                      {/* 2. Gold Chieftain Track Reward */}
                      <div className="p-2.5 rounded-lg bg-gradient-to-b from-yellow-950/30 to-amber-950/20 border border-yellow-600/40 relative">
                        {tierItem.goldReward.badgeText && (
                          <span className="absolute -top-2 right-2 text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-yellow-500 text-neutral-950 shadow">
                            {tierItem.goldReward.badgeText}
                          </span>
                        )}
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-yellow-400 mb-1">
                          <span className="flex items-center gap-1">
                            <Crown className="w-3 h-3 text-yellow-400" /> Gold Track
                          </span>
                          {isGoldClaimed ? (
                            <span className="text-emerald-400 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Claimed
                            </span>
                          ) : !hasGoldPass ? (
                            <span className="text-yellow-600 flex items-center gap-0.5">
                              <Lock className="w-3 h-3" /> Pass Req
                            </span>
                          ) : isUnlocked ? (
                            <span className="text-yellow-400 animate-pulse">Ready</span>
                          ) : (
                            <span className="text-neutral-600 flex items-center gap-0.5">
                              <Lock className="w-3 h-3" /> Locked
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{tierItem.goldReward.icon}</span>
                          <span className="text-xs font-semibold text-yellow-200 line-clamp-1">
                            {tierItem.goldReward.label}
                          </span>
                        </div>
                        {hasGoldPass && isUnlocked && !isGoldClaimed && (
                          <button
                            onClick={() => {
                              sound.playVictoryTriumph();
                              onClaimTier(tierItem.tier, true);
                            }}
                            className="mt-2 w-full py-1 text-[11px] font-black rounded bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-neutral-950 transition-colors uppercase tracking-wider shadow"
                          >
                            Claim Gold
                          </button>
                        )}
                        {!hasGoldPass && (
                          <button
                            onClick={() => {
                              sound.playButtonClick();
                              onUnlockGoldPass();
                            }}
                            className="mt-2 w-full py-1 text-[10px] font-bold rounded bg-neutral-900 hover:bg-neutral-800 text-yellow-400 border border-yellow-700/50 transition-colors uppercase"
                          >
                            Unlock Pass
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3.5 max-w-3xl mx-auto">
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-amber-300">Daily War Council Directives</h3>
                  <p className="text-xs text-neutral-400">
                    Resets in 14 hours. Complete to harvest rapid Season Pass XP and Silver pouches.
                  </p>
                </div>
                <div className="text-xs font-semibold text-neutral-400">
                  Quests: <span className="text-amber-400 font-bold">{quests.filter((q) => q.completed).length}/{quests.length}</span>
                </div>
              </div>

              {quests.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-700 flex items-center justify-center text-xl">
                      {q.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-neutral-200">{q.title}</h4>
                      <p className="text-xs text-neutral-400">{q.description}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-[11px] font-semibold text-neutral-500">
                        <span className="text-amber-400">+{q.xpReward} Season XP</span>
                        <span className="text-yellow-400">+{q.silverReward} Silver</span>
                        <span>Progress: {q.currentCount}/{q.targetCount}</span>
                      </div>
                    </div>
                  </div>

                  {q.completed ? (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-600/40 text-emerald-300 text-xs font-bold">
                      <Check className="w-4 h-4" /> Completed
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        sound.playCoinJingle();
                        setQuests((prev) =>
                          prev.map((item) =>
                            item.id === q.id
                              ? { ...item, currentCount: item.targetCount, completed: true }
                              : item
                          )
                        );
                      }}
                      className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 text-xs font-semibold transition-colors"
                    >
                      Quick-Check
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
