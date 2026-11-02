import React, { useState, useEffect } from 'react';
import { Trophy, Cloud, Swords, Coins, Crown, X, Sparkles, LogIn, CheckCircle2 } from 'lucide-react';
import { cloudService, CloudLeaderboardEntry } from '../firebase/cloudService';
import { auth, googleProvider, signInWithPopup, signOut } from '../firebase/config';

interface GlobalCloudLeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlayerName: string;
  currentPlayerClan: string;
  currentPlayerLevel: number;
  currentPlayerSilver: number;
  currentPlayerValor: number;
}

export const GlobalCloudLeaderboardModal: React.FC<GlobalCloudLeaderboardModalProps> = ({
  isOpen,
  onClose,
  currentPlayerName,
  currentPlayerClan,
  currentPlayerLevel,
  currentPlayerSilver,
  currentPlayerValor,
}) => {
  const [activeCategory, setActiveCategory] = useState<'valor' | 'level' | 'silver'>('valor');
  const [entries, setEntries] = useState<CloudLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    setUserEmail(auth.currentUser?.email || null);
    const unbindAuth = auth.onAuthStateChanged((u) => {
      setUserEmail(u?.email || null);
    });

    setLoading(true);
    const unsubscribe = cloudService.subscribeLeaderboard(activeCategory, (list) => {
      setEntries(list);
      setLoading(false);
    });

    return () => {
      unbindAuth();
      unsubscribe();
    };
  }, [isOpen, activeCategory]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setUserEmail(res.user.email);
    } catch (err) {
      console.warn('Google Sign-in popup cancelled or error:', err);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUserEmail(null);
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 select-none font-sans">
      <div className="w-full max-w-xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-neutral-900 via-neutral-900 to-amber-950/30 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center text-xl">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white font-serif tracking-wide">
                  Global Hall of Chieftains
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
                  <Cloud className="w-2.5 h-2.5" /> Firestore Live Sync
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Persistent cross-server rankings saved to Odin’s Cloud Vault
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cloud Account Sync Bar */}
        <div className="px-6 py-2.5 bg-neutral-900/60 border-b border-neutral-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-neutral-300">
              {userEmail ? (
                <>Cloud Account: <strong className="text-amber-300">{userEmail}</strong></>
              ) : (
                <>Playing as: <strong className="text-neutral-200">Guest Warrior</strong> (Synced to device)</>
              )}
            </span>
          </div>

          {userEmail ? (
            <button
              onClick={handleSignOut}
              className="text-[11px] text-neutral-400 hover:text-red-400 underline cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={handleGoogleSignIn}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-medium text-[11px] border border-neutral-700 transition cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-amber-400" />
              Link Google Account
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 px-6 pt-4 pb-2 border-b border-neutral-800/60 bg-neutral-950">
          <button
            onClick={() => setActiveCategory('valor')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeCategory === 'valor'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            PvP Valor
          </button>

          <button
            onClick={() => setActiveCategory('level')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeCategory === 'level'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            Chieftain Level
          </button>

          <button
            onClick={() => setActiveCategory('silver')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeCategory === 'silver'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            Silver Bullion
          </button>
        </div>

        {/* Leaderboard Table */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-2">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-neutral-400 text-xs">
              <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <span>Fetching live global rankings from Firestore...</span>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">
              No entries logged in this category yet. Be the first to claim glory!
            </div>
          ) : (
            entries.map((entry, idx) => {
              const isTop3 = idx < 3;
              const isCurrentUser = entry.name === currentPlayerName;

              return (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl border transition ${
                    isCurrentUser
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                      : isTop3
                      ? 'bg-neutral-900/90 border-neutral-800 text-white'
                      : 'bg-neutral-900/40 border-neutral-800/60 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 text-center font-mono font-black text-xs ${
                        idx === 0
                          ? 'text-yellow-400 text-sm'
                          : idx === 1
                          ? 'text-neutral-300'
                          : idx === 2
                          ? 'text-amber-600'
                          : 'text-neutral-500'
                      }`}
                    >
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                    </span>

                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs truncate">{entry.name}</span>
                        {isCurrentUser && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500 text-neutral-950 font-black">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        Clan {entry.clan}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-mono font-bold text-sm text-amber-300">
                      {entry.score.toLocaleString()}
                    </span>
                    <span className="block text-[9px] text-neutral-500 font-mono uppercase">
                      {activeCategory}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Current Player Card Footer */}
        <div className="p-4 bg-neutral-900 border-t border-neutral-800 flex items-center justify-between text-xs">
          <div>
            <span className="text-neutral-400 block text-[10px]">Your Current Stats:</span>
            <span className="font-bold text-white">
              {currentPlayerName} ({currentPlayerClan})
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-neutral-400 text-[10px]">Lvl: </span>
              <strong className="text-amber-400">{currentPlayerLevel}</strong>
            </div>
            <div>
              <span className="text-neutral-400 text-[10px]">Valor: </span>
              <strong className="text-sky-400">{currentPlayerValor}</strong>
            </div>
            <div>
              <span className="text-neutral-400 text-[10px]">Silver: </span>
              <strong className="text-emerald-400">{currentPlayerSilver}</strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
