import React, { useState } from 'react';
import { X, Sparkles, Zap, Flame, Shield, Snowflake, Coins, Wind, Hammer, CheckCircle2 } from 'lucide-react';
import { ELDER_FUTHARK_RUNES, RuneDefinition, RuneId } from '../game/RuneForgeConfig';
import { sound } from '../audio/soundEngine';

interface RuneForgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  silver: number;
  activeRuneId: RuneId | null;
  onSocketRune: (rune: RuneDefinition) => void;
}

export const RuneForgeModal: React.FC<RuneForgeModalProps> = ({
  isOpen,
  onClose,
  silver,
  activeRuneId,
  onSocketRune,
}) => {
  const [selectedRuneId, setSelectedRuneId] = useState<RuneId>(activeRuneId || 'thurisaz');
  const [isForging, setIsForging] = useState(false);
  const [forgeSuccess, setForgeSuccess] = useState(false);

  if (!isOpen) return null;

  const selectedRune =
    ELDER_FUTHARK_RUNES.find((r) => r.id === selectedRuneId) || ELDER_FUTHARK_RUNES[0];

  const handleCarveAndSocket = () => {
    if (silver < selectedRune.silverCost && activeRuneId !== selectedRune.id) return;
    setIsForging(true);
    sound.playHammerBuild();

    setTimeout(() => {
      sound.playVictoryTriumph();
      setIsForging(false);
      setForgeSuccess(true);
      onSocketRune(selectedRune);
      setTimeout(() => setForgeSuccess(false), 2400);
    }, 600);
  };

  const getElementIcon = (element: RuneDefinition['element']) => {
    switch (element) {
      case 'Lightning':
        return <Zap className="w-4 h-4 text-sky-400" />;
      case 'Frost':
        return <Snowflake className="w-4 h-4 text-cyan-300" />;
      case 'Sunfire':
        return <Flame className="w-4 h-4 text-orange-400" />;
      case 'Sanctuary':
        return <Shield className="w-4 h-4 text-purple-400" />;
      case 'Bullion':
        return <Coins className="w-4 h-4 text-amber-400" />;
      case 'Tempest':
        return <Wind className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rune-forge-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/85 backdrop-blur-md select-none animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl bg-neutral-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-950 border-b border-amber-900/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xl font-bold">
              ᚲ
            </div>
            <div>
              <h2 id="rune-forge-heading" className="text-lg font-black text-white font-serif tracking-wide flex items-center gap-2">
                Runesmith's Anvil · Elder Futhark Forge
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  Sacred Carving
                </span>
              </h2>
              <p className="text-xs text-neutral-400">
                Carve ancient runic inscriptions onto your weapons for elemental combat auras.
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

        {/* Body Container */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Left Column: 6 Elder Futhark Runes Selection Grid */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-neutral-400 font-bold uppercase tracking-wider pb-1">
              <span>Choose Sacred Rune</span>
              <span className="text-amber-400 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-amber-400" /> {silver} Silver
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {ELDER_FUTHARK_RUNES.map((rune) => {
                const isSelected = rune.id === selectedRuneId;
                const isEquipped = rune.id === activeRuneId;

                return (
                  <button
                    key={rune.id}
                    onClick={() => {
                      sound.playButtonClick();
                      setSelectedRuneId(rune.id);
                    }}
                    className={`relative p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-neutral-800 border-amber-400 shadow-lg shadow-amber-500/10 ring-2 ring-amber-400/30'
                        : 'bg-neutral-950/80 hover:bg-neutral-800/60 border-neutral-800'
                    }`}
                  >
                    {isEquipped && (
                      <span className="absolute top-2 right-2 text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                        Socketed
                      </span>
                    )}

                    <div className="flex items-center justify-between">
                      <span
                        className="text-3xl font-black drop-shadow"
                        style={{ color: rune.colorHex }}
                      >
                        {rune.runeChar}
                      </span>
                      {getElementIcon(rune.element)}
                    </div>

                    <div>
                      <div className="text-xs font-bold text-white flex items-center justify-between">
                        <span>{rune.name}</span>
                        <span className="text-[10px] text-neutral-400 font-mono">{rune.silverCost} Sil</span>
                      </div>
                      <div className="text-[10px] text-neutral-400 truncate">{rune.translation}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Runesmith Carving Tablet & Socketing Preview */}
          <div className="md:col-span-7 flex flex-col justify-between bg-neutral-950/90 border border-neutral-800 rounded-2xl p-5 shadow-inner">
            
            {/* Rune Showcase Header */}
            <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl font-black shadow-2xl border"
                  style={{
                    backgroundColor: `${selectedRune.colorHex}15`,
                    borderColor: `${selectedRune.colorHex}50`,
                    color: selectedRune.colorHex,
                    boxShadow: `0 0 24px ${selectedRune.glowRgba}`,
                  }}
                >
                  {selectedRune.runeChar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-white font-serif">{selectedRune.name}</h3>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border"
                      style={{
                        backgroundColor: `${selectedRune.colorHex}20`,
                        borderColor: `${selectedRune.colorHex}50`,
                        color: selectedRune.colorHex,
                      }}
                    >
                      {selectedRune.element} Element
                    </span>
                  </div>
                  <div className="text-xs text-neutral-400 italic mt-0.5">{selectedRune.translation}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-neutral-400 uppercase font-semibold">Cost</div>
                <div className="text-sm font-black text-amber-400 flex items-center justify-end gap-1">
                  <Coins className="w-4 h-4 text-amber-400" />
                  {selectedRune.silverCost} Silver
                </div>
              </div>
            </div>

            {/* Lore & Bonus Details */}
            <div className="py-4 space-y-3">
              <p className="text-xs text-neutral-300 leading-relaxed italic bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
                "{selectedRune.lore}"
              </p>

              {/* Bonus Card */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-850 border border-amber-500/30 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300 font-mono">
                    {selectedRune.bonusTitle}
                  </div>
                  <div className="text-xs text-neutral-300 mt-0.5 leading-snug">
                    {selectedRune.bonusDetail}
                  </div>
                </div>
              </div>
            </div>

            {/* Socketing / Carving Action Footer */}
            <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
              <div className="text-xs text-neutral-400">
                {activeRuneId === selectedRune.id ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Currently Socketed on Weapon
                  </span>
                ) : (
                  <span>Ready to carve onto Battle Axe, Broadsword &amp; Shield</span>
                )}
              </div>

              <button
                type="button"
                onClick={handleCarveAndSocket}
                disabled={isForging || (silver < selectedRune.silverCost && activeRuneId !== selectedRune.id)}
                className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition cursor-pointer ${
                  activeRuneId === selectedRune.id
                    ? 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                    : silver < selectedRune.silverCost
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 hover:shadow-amber-500/25 active:scale-95'
                }`}
              >
                <Hammer className={`w-4 h-4 ${isForging ? 'animate-bounce' : ''}`} />
                <span>
                  {isForging
                    ? 'Striking Anvil...'
                    : forgeSuccess
                    ? 'Enchantment Imbued!'
                    : activeRuneId === selectedRune.id
                    ? 'Socketed'
                    : 'Carve & Socket Rune'}
                </span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
