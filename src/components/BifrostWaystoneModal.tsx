import React from 'react';
import { X, Compass, Sparkles, Navigation } from 'lucide-react';
import { BifrostWaystone } from '../types';
import { BIFROST_WAYSTONES } from '../game/robloxFeaturesConfig';

interface BifrostWaystoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerX: number;
  playerZ: number;
  onWarpToWaystone: (waystone: BifrostWaystone) => void;
  onEnterCrypt?: () => void;
}

export const BifrostWaystoneModal: React.FC<BifrostWaystoneModalProps> = ({
  isOpen,
  onClose,
  playerX,
  playerZ,
  onWarpToWaystone,
  onEnterCrypt,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 select-none font-sans">
      <div className="w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-neutral-900 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-300">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-['Cinzel',serif]">
                Bifrost Waystone Fast Travel
              </h2>
              <p className="text-xs text-neutral-400">
                Select any consecrated rune waystone to summon Heimdall&apos;s Bifrost beam across Katfjord
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer"
            aria-label="Close Bifrost Fast Travel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Waystone Grid */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {BIFROST_WAYSTONES.map((ws) => {
            const distance = Math.round(Math.hypot(ws.x - playerX, ws.z - playerZ));
            const isNearby = distance <= 12;

            return (
              <div
                key={ws.id}
                className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-neutral-700 transition flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-neutral-400 flex items-center gap-2">
                        <span
                          className="inline-block w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: ws.crystalColor }}
                        />
                        <span>{ws.realmTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-neutral-300">{distance}m away</span>
                      </div>
                      <h3 className="text-base font-bold text-white mt-1">{ws.name}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{ws.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-800/80">
                  <span className="text-[11px] font-mono tabular-nums text-neutral-500">
                    X:{ws.x} · Z:{ws.z}
                  </span>
                  <button
                    onClick={() => {
                      onWarpToWaystone(ws);
                      onClose();
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                      isNearby
                        ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                        : 'bg-sky-500 hover:bg-sky-400 text-neutral-950 shadow'
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{isNearby ? 'Already Here' : 'Warp via Bifrost'}</span>
                  </button>
                </div>
              </div>
            );
          })}

          {/* Ancient Draugr Crypt Subterranean Waystone */}
          {onEnterCrypt && (
            <div className="md:col-span-2 p-4 rounded-xl bg-neutral-900/90 border border-emerald-500/35 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-emerald-300/90 flex items-center gap-2">
                  <span>Subterranean Barrow</span>
                  <span aria-hidden="true">·</span>
                  <span>Co-Op &amp; Solo Dungeon</span>
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Ancient Draugr Crypt Barrow
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Descend directly into the underground crypt to battle Draugr Wights and plunder Sarcophagus Silver.
                </p>
              </div>
              <button
                onClick={() => {
                  onEnterCrypt();
                  onClose();
                }}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Descend to Crypt</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
