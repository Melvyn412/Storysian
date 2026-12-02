import React from 'react';
import { Axe, Trees, Shield, Ship, CheckCircle2, ChevronRight, Sparkles, X } from 'lucide-react';

export interface OnboardingStep {
  id: number;
  title: string;
  instruction: string;
  icon: string;
  keyHint: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 0,
    title: 'Equip Your Axe',
    instruction: 'Select your Battle Axe from slot [1] on your hotbar to prepare for combat & chopping.',
    icon: 'axe',
    keyHint: 'Press [1] or Tap Slot 1',
  },
  {
    id: 1,
    title: 'Gather Katfjord Timber (Chop)',
    instruction: 'Approach any Pine tree in the village and Left-Click / Tap to chop timber for crafting.',
    icon: 'tree',
    keyHint: 'Left-Click / Tap to Chop',
  },
  {
    id: 2,
    title: 'Raise Shield / Duck & Deflect',
    instruction: 'Hold Right-Click to raise shield, or press [Ctrl]/[Z] to duck down and deflect boss shockwaves.',
    icon: 'shield',
    keyHint: 'Right-Click / [Ctrl] Duck / [F]',
  },
  {
    id: 3,
    title: 'Board Drakkar Warship',
    instruction: 'Head down to the Katfjord pier helm and press [E] to board your warship and set sail.',
    icon: 'ship',
    keyHint: 'Press [E] Near Helm',
  },
];

interface InteractiveOnboardingHUDProps {
  currentStep: number;
  onDismiss?: () => void;
  onRestartTutorial?: () => void;
  isComplete: boolean;
  onClaimReward?: () => void;
}

export const InteractiveOnboardingHUD: React.FC<InteractiveOnboardingHUDProps> = ({
  currentStep,
  onDismiss,
  onRestartTutorial,
  isComplete,
  onClaimReward,
}) => {
  if (isComplete) return null;

  const step = ONBOARDING_STEPS[Math.min(currentStep, ONBOARDING_STEPS.length - 1)];

  return (
    <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-3 pointer-events-none select-none animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="pointer-events-auto bg-neutral-950/95 backdrop-blur-md border border-amber-500/60 rounded-2xl p-3.5 shadow-2xl shadow-black/60 flex flex-col gap-2.5">
        
        {/* Header & Steps dots */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 font-mono">
              Chieftain's Trial · {currentStep + 1} of 4
            </span>
          </div>

          {/* Step indicators & close button */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {ONBOARDING_STEPS.map((s, idx) => (
                <div
                  key={s.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx < currentStep
                      ? 'w-4 bg-emerald-500'
                      : idx === currentStep
                      ? 'w-6 bg-amber-400'
                      : 'w-2 bg-neutral-700'
                  }`}
                />
              ))}
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="p-1 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition cursor-pointer"
                title="Close Tutorial Window"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Quest Content Card */}
        <div className="flex items-center gap-3 bg-neutral-900/80 border border-neutral-800 rounded-xl p-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 text-lg">
            {step.icon === 'axe' && <Axe className="w-5 h-5 text-amber-400" />}
            {step.icon === 'tree' && <Trees className="w-5 h-5 text-emerald-400" />}
            {step.icon === 'shield' && <Shield className="w-5 h-5 text-sky-400" />}
            {step.icon === 'ship' && <Ship className="w-5 h-5 text-amber-400" />}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-white truncate font-serif">{step.title}</h4>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-semibold border border-amber-500/30">
                {step.keyHint}
              </span>
            </div>
            <p className="text-[11px] text-neutral-300 leading-tight mt-0.5 line-clamp-2">
              {step.instruction}
            </p>
          </div>
        </div>

        {/* Reward teaser footer */}
        <div className="flex items-center justify-between text-[10px] text-neutral-400 pt-0.5">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <Sparkles className="w-3 h-3" /> Reward: +500 Silver &amp; Title
          </span>
          <div className="flex items-center gap-2.5">
            {onRestartTutorial && (
              <button
                type="button"
                onClick={onRestartTutorial}
                className="text-amber-400 hover:text-amber-300 underline cursor-pointer"
              >
                Reset Steps
              </button>
            )}
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                className="text-neutral-500 hover:text-neutral-300 underline cursor-pointer"
              >
                Skip Tutorial
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
