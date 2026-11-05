import React, { useState } from 'react';
import {
  Heart,
  X,
  Check,
  Sparkles,
  Share2,
  ExternalLink,
  Shield,
  Coins,
  Video,
  Award,
  Users,
} from 'lucide-react';
import { OFFICIAL_CREATORS, CreatorAffiliate } from '../game/monetizationConfig';
import { sound } from '../audio/soundEngine';

interface SupportCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCode: string;
  onSelectCreatorCode: (code: string) => void;
}

export const SupportCreatorModal: React.FC<SupportCreatorModalProps> = ({
  isOpen,
  onClose,
  activeCode,
  onSelectCreatorCode,
}) => {
  const [inputCode, setInputCode] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [partnerHandle, setPartnerHandle] = useState('');
  const [customCreatedCode, setCustomCreatedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentCreator =
    OFFICIAL_CREATORS.find((c) => c.code.toLowerCase() === activeCode.toLowerCase()) ||
    (activeCode
      ? {
          code: activeCode,
          creatorName: `@${activeCode}`,
          platform: 'Community' as const,
          avatarUrl: '⚔️',
          subscribers: 'Affiliate Chieftain',
          bio: 'Community content creator and raid warrior.',
          discountPercent: 10,
          commissionPercent: 20,
          totalAttributedSilver: 1250,
        }
      : null);

  const handleApplyCode = (codeToApply: string) => {
    const cleaned = codeToApply.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '');
    if (!cleaned) return;
    sound.playCoinJingle();
    onSelectCreatorCode(cleaned);
    setInputCode('');
  };

  const handleRegisterCustomCode = () => {
    const cleaned = partnerHandle.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '');
    if (!cleaned) return;
    const generated = `${cleaned}_CHIEF`;
    setCustomCreatedCode(generated);
    handleApplyCode(generated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-neutral-950 border-2 border-red-500/70 rounded-2xl flex flex-col overflow-hidden shadow-2xl shadow-red-950/40 text-neutral-100">
        {/* Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-neutral-950 via-red-950/60 to-neutral-950 border-b border-red-700/40 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/50 flex items-center justify-center text-2xl shadow-inner shadow-red-500/30">
              ❤️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                  Affiliate & Streamer Revenue Share
                </span>
              </div>
              <h2 className="text-2xl font-black tracking-wide text-red-200 uppercase font-serif drop-shadow">
                Support-a-Chieftain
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

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh] custom-scrollbar">
          {/* Active Supported Creator Card */}
          {currentCreator ? (
            <div className="p-4 rounded-xl bg-gradient-to-r from-neutral-900 to-red-950/40 border border-red-500/50 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-neutral-950 border border-red-500/50 flex items-center justify-center text-2xl">
                  {currentCreator.avatarUrl}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-neutral-100">
                      {currentCreator.creatorName}
                    </h3>
                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                      {currentCreator.platform}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400">{currentCreator.bio}</p>
                  <div className="flex items-center gap-3 mt-1 text-[11px] font-semibold text-emerald-400">
                    <span>✨ {currentCreator.discountPercent}% Discount Applied to Store</span>
                    <span>•</span>
                    <span className="text-amber-400">{currentCreator.subscribers}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sound.playButtonClick();
                    onSelectCreatorCode('');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-neutral-200 text-xs font-semibold transition-colors"
                >
                  Change
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-center">
              <p className="text-sm font-semibold text-neutral-300">
                You are currently not supporting any creator.
              </p>
              <p className="text-xs text-neutral-400 mt-1">
                Enter a code below to get an instant 10% discount on all Gamepasses & Packs while supporting your favorite streamer!
              </p>
            </div>
          )}

          {/* Enter Code Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="ENTER CREATOR CODE (e.g. DANNY_VIKING)"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm font-mono uppercase text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={() => handleApplyCode(inputCode)}
              className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Apply
            </button>
          </div>

          {/* Official Partner Roster */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-black text-neutral-400 mb-3 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" /> Official Verified Viking Creators
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {OFFICIAL_CREATORS.map((creator) => {
                const isSelected = activeCode.toUpperCase() === creator.code.toUpperCase();
                return (
                  <div
                    key={creator.code}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-red-950/40 border-red-500 text-white shadow-md'
                        : 'bg-neutral-900/60 border-neutral-800 text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{creator.avatarUrl}</span>
                      <div>
                        <div className="font-bold text-xs flex items-center gap-1.5">
                          <span>{creator.creatorName}</span>
                          <span className="text-[9px] px-1 py-0.2 rounded bg-neutral-800 text-neutral-400">
                            {creator.platform}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-red-400 mt-0.5">
                          Code: <strong>{creator.code}</strong>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleApplyCode(creator.code)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                        isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Support'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Become an Affiliate Section */}
          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
            <h4 className="text-xs uppercase tracking-widest font-black text-amber-400 mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Become an Affiliate Chieftain
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              Are you a streamer or guild leader? Generate your custom creator tag and earn 20% commission on every friend or viewer purchase!
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="YOUR GAMERTAG / CHANNEL (e.g. JARL_TOR)"
                value={partnerHandle}
                onChange={(e) => setPartnerHandle(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-700 text-xs font-mono uppercase text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={handleRegisterCustomCode}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold text-xs uppercase transition-colors"
              >
                Generate Tag
              </button>
            </div>
            {customCreatedCode && (
              <div className="mt-2 text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Your code <strong>{customCreatedCode}</strong> is now live! 10% discount active.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
