import React, { useState, useEffect, useRef } from 'react';
import { X, Shield, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { sound } from '../audio/soundEngine';

export type ShieldPattern = 'solid' | 'halved' | 'quartered' | 'sunburst' | 'cross' | 'chevron';
export type ShieldInsignia = 'raven' | 'wolf' | 'drakkar' | 'valknut' | 'helm_of_awe' | 'mjolnir';
export type ShieldRimMetal = 'iron' | 'bronze' | 'gold' | 'runic_silver';

export interface ShieldCrestConfig {
  pattern: ShieldPattern;
  primaryColor: string;
  secondaryColor: string;
  rimMetal: ShieldRimMetal;
  insignia: ShieldInsignia;
}

export const DEFAULT_SHIELD_CREST: ShieldCrestConfig = {
  pattern: 'quartered',
  primaryColor: '#991b1b', // Norse Crimson
  secondaryColor: '#1e3a8a', // Katfjord Deep Navy
  rimMetal: 'iron',
  insignia: 'raven',
};

const COLOR_PALETTE = [
  { name: 'Norse Crimson', hex: '#991b1b' },
  { name: 'Katfjord Navy', hex: '#1e3a8a' },
  { name: 'Evergreen Pine', hex: '#065f46' },
  { name: 'Mead Gold', hex: '#b45309' },
  { name: 'Bone White', hex: '#f1f5f9' },
  { name: 'Raven Obsidian', hex: '#18181b' },
  { name: 'Thor Blue', hex: '#0284c7' },
  { name: 'Ragnarok Purple', hex: '#6b21a8' },
];

const RIM_METALS: { id: ShieldRimMetal; name: string; color: string; border: string }[] = [
  { id: 'iron', name: 'Cold Forged Iron', color: '#475569', border: '#64748b' },
  { id: 'bronze', name: 'Weathered Bronze', color: '#92400e', border: '#b45309' },
  { id: 'gold', name: 'Gilded Royal Gold', color: '#eab308', border: '#facc15' },
  { id: 'runic_silver', name: 'Sterling Runic Silver', color: '#e2e8f0', border: '#f8fafc' },
];

const INSIGNIAS: { id: ShieldInsignia; name: string; symbol: string; lore: string }[] = [
  { id: 'raven', name: 'Raven of Odin', symbol: '🦅', lore: 'Huginn & Muninn, the Allfather\'s eyes in flight.' },
  { id: 'wolf', name: 'Fenrir Wolf', symbol: '🐺', lore: 'Unbound fury that shakes the roots of Yggdrasil.' },
  { id: 'drakkar', name: 'Drakkar Prow', symbol: '⛵', lore: 'Dragon ship carving the stormy western seas.' },
  { id: 'valknut', name: 'Valknut of Valhalla', symbol: '▲', lore: 'Three interlocking triangles of the slain warriors.' },
  { id: 'helm_of_awe', name: 'Helm of Awe (Ægishjálmr)', symbol: '✦', lore: 'Invincibility ward inspiring terror in foes.' },
  { id: 'mjolnir', name: 'Thor\'s Mjölnir', symbol: '🔨', lore: 'Lightning crusher consecrated to hallow battle.' },
];

interface ShieldHeraldryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCrest: ShieldCrestConfig;
  onSaveCrest: (crest: ShieldCrestConfig, canvasDataUrl: string) => void;
}

export const ShieldHeraldryModal: React.FC<ShieldHeraldryModalProps> = ({
  isOpen,
  onClose,
  currentCrest,
  onSaveCrest,
}) => {
  const [crest, setCrest] = useState<ShieldCrestConfig>(currentCrest);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCrest(currentCrest);
    }
  }, [isOpen, currentCrest]);

  // Draw procedural shield texture onto canvas
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    const center = size / 2;
    const radius = 135;

    ctx.clearRect(0, 0, size, size);

    // Save state for circular clipping
    ctx.save();
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.clip();

    // 1. Draw Pattern Base
    if (crest.pattern === 'solid') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, size, size);
    } else if (crest.pattern === 'halved') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, center, size);
      ctx.fillStyle = crest.secondaryColor;
      ctx.fillRect(center, 0, center, size);
    } else if (crest.pattern === 'quartered') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, center, center);
      ctx.fillRect(center, center, center, center);
      ctx.fillStyle = crest.secondaryColor;
      ctx.fillRect(center, 0, center, center);
      ctx.fillRect(0, center, center, center);
    } else if (crest.pattern === 'cross') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = crest.secondaryColor;
      ctx.fillRect(center - 22, 0, 44, size);
      ctx.fillRect(0, center - 22, size, 44);
    } else if (crest.pattern === 'sunburst') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = crest.secondaryColor;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(center, center);
        const a1 = (i * 2 * Math.PI) / 8;
        const a2 = a1 + Math.PI / 8;
        ctx.arc(center, center, radius * 1.5, a1, a2);
        ctx.closePath();
        ctx.fill();
      }
    } else if (crest.pattern === 'chevron') {
      ctx.fillStyle = crest.primaryColor;
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = crest.secondaryColor;
      ctx.beginPath();
      ctx.moveTo(0, center + 40);
      ctx.lineTo(center, center - 40);
      ctx.lineTo(size, center + 40);
      ctx.lineTo(size, center + 85);
      ctx.lineTo(center, center + 5);
      ctx.lineTo(0, center + 85);
      ctx.closePath();
      ctx.fill();
    }

    // Wood grain planks texture simulation
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.18)';
    ctx.lineWidth = 3;
    for (let x = 40; x < size; x += 45) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }

    ctx.restore();

    // 2. Shield Outer Metallic Rim
    ctx.save();
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.lineWidth = 14;
    const rimColor =
      crest.rimMetal === 'iron'
        ? '#475569'
        : crest.rimMetal === 'bronze'
        ? '#92400e'
        : crest.rimMetal === 'gold'
        ? '#eab308'
        : '#e2e8f0';
    ctx.strokeStyle = rimColor;
    ctx.stroke();

    // Rivets around rim
    ctx.fillStyle = '#0f172a';
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI * 2) / 16;
      const rx = center + Math.cos(angle) * (radius - 1);
      const ry = center + Math.sin(angle) * (radius - 1);
      ctx.beginPath();
      ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Center Metal Boss (Round Shield Umbo)
    const bossGrad = ctx.createRadialGradient(center - 8, center - 8, 4, center, center, 38);
    bossGrad.addColorStop(0, '#f8fafc');
    bossGrad.addColorStop(0.5, rimColor);
    bossGrad.addColorStop(1, '#090d16');

    ctx.beginPath();
    ctx.arc(center, center, 36, 0, Math.PI * 2);
    ctx.fillStyle = bossGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    // 4. Insignia Symbol
    const insigniaItem = INSIGNIAS.find((i) => i.id === crest.insignia);
    if (insigniaItem) {
      ctx.font = '36px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(insigniaItem.symbol, center, center + 2);
    }

    ctx.restore();
  }, [crest, isOpen]);

  if (!isOpen) return null;

  const handleApply = () => {
    sound.playVictoryTriumph();
    const canvas = canvasRef.current;
    const dataUrl = canvas ? canvas.toDataURL('image/png') : '';
    onSaveCrest(crest, dataUrl);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shield-heraldry-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/85 backdrop-blur-md select-none animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl bg-neutral-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-950 border-b border-amber-900/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 id="shield-heraldry-heading" className="text-lg font-black text-white font-serif tracking-wide flex items-center gap-2">
                Clan Shield Crest &amp; Heraldry Studio
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  Custom 3D Coat-of-Arms
                </span>
              </h2>
              <p className="text-xs text-neutral-400">
                Paint your clan insignia directly onto your Norse round-shield and village standards.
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

        {/* Studio Body Grid */}
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column: Live Shield Canvas Preview */}
          <div className="md:col-span-5 flex flex-col items-center justify-center bg-neutral-950/90 border border-neutral-800 rounded-2xl p-6 shadow-inner">
            <div className="relative flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={300}
                height={300}
                className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] filter contrast-105"
              />
            </div>

            <div className="mt-4 text-center">
              <span className="text-xs font-bold text-amber-300 font-serif">
                3D Round-Shield Ready
              </span>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Renders in real-time on your warrior's arm &amp; pier warship.
              </p>
            </div>
          </div>

          {/* Right Column: Customization Controls */}
          <div className="md:col-span-7 space-y-4">
            
            {/* 1. Heraldic Pattern */}
            <div>
              <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
                1. Field Division Pattern
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['solid', 'halved', 'quartered', 'cross', 'sunburst', 'chevron'] as ShieldPattern[]).map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => {
                      sound.playButtonClick();
                      setCrest((c) => ({ ...c, pattern: pat }));
                    }}
                    className={`py-2 px-3 rounded-lg border text-xs font-bold capitalize transition cursor-pointer ${
                      crest.pattern === pat
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 ring-1 ring-amber-400'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {pat}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Primary & Secondary Colors */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
                  2. Primary Color
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {COLOR_PALETTE.map((col) => (
                    <button
                      key={col.hex}
                      type="button"
                      onClick={() => setCrest((c) => ({ ...c, primaryColor: col.hex }))}
                      className={`w-full h-8 rounded-lg border transition cursor-pointer ${
                        crest.primaryColor === col.hex ? 'ring-2 ring-white scale-105' : 'border-neutral-800'
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
                  Secondary Color
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {COLOR_PALETTE.map((col) => (
                    <button
                      key={col.hex}
                      type="button"
                      onClick={() => setCrest((c) => ({ ...c, secondaryColor: col.hex }))}
                      className={`w-full h-8 rounded-lg border transition cursor-pointer ${
                        crest.secondaryColor === col.hex ? 'ring-2 ring-white scale-105' : 'border-neutral-800'
                      }`}
                      style={{ backgroundColor: col.hex }}
                      title={col.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Rim Metal */}
            <div>
              <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
                3. Shield Boss &amp; Rim Metal
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {RIM_METALS.map((rim) => (
                  <button
                    key={rim.id}
                    type="button"
                    onClick={() => {
                      sound.playButtonClick();
                      setCrest((c) => ({ ...c, rimMetal: rim.id }));
                    }}
                    className={`p-2 rounded-lg border text-left transition cursor-pointer flex items-center gap-2 ${
                      crest.rimMetal === rim.id
                        ? 'bg-neutral-800 border-amber-400 ring-1 ring-amber-400'
                        : 'bg-neutral-950 border-neutral-800'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border shrink-0"
                      style={{ backgroundColor: rim.color, borderColor: rim.border }}
                    />
                    <span className="text-[11px] font-bold text-neutral-200 truncate">{rim.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Insignia Boss Emblem */}
            <div>
              <div className="text-xs font-bold text-neutral-300 uppercase tracking-wider mb-2">
                4. Clan Totem Insignia
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {INSIGNIAS.map((ins) => (
                  <button
                    key={ins.id}
                    type="button"
                    onClick={() => {
                      sound.playButtonClick();
                      setCrest((c) => ({ ...c, insignia: ins.id }));
                    }}
                    className={`p-2 rounded-lg border text-left transition cursor-pointer flex items-center gap-2 ${
                      crest.insignia === ins.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 ring-1 ring-amber-400'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-300'
                    }`}
                  >
                    <span className="text-lg shrink-0">{ins.symbol}</span>
                    <span className="text-[11px] font-bold truncate">{ins.name}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playButtonClick();
              setCrest(DEFAULT_SHIELD_CREST);
            }}
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Default</span>
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-neutral-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-500/25 transition cursor-pointer active:scale-95 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save &amp; Paint Shield</span>
          </button>
        </div>

      </div>
    </div>
  );
};
