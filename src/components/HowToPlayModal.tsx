import React, { useState } from 'react';
import {
  X,
  HelpCircle,
  Keyboard,
  MousePointer,
  Swords,
  Compass,
  Ship,
  TreePine,
  Radio,
  Sparkles,
  Shield,
  Eye,
  Play,
  Anchor,
  Fish,
  Target,
  Hammer,
  Skull,
} from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'features' | 'controls' | 'realms' | 'modes';
  onQuickAction?: (
    action:
      | 'young_viking'
      | 'multiplayer'
      | 'niflheim'
      | 'drakkar'
      | 'drakkar_tour'
      | 'tactical_wheel'
      | 'armory'
      | 'weather'
      | 'camera'
      | 'siege_tempest'
      | 'fishing'
      | 'archery'
      | 'building'
      | 'campaigns'
      | 'conquest'
      | 'tutorial'
  ) => void;
}

interface ShortcutItem {
  keys: string[];
  action: string;
  description: string;
  quickActionId?:
    | 'young_viking'
    | 'multiplayer'
    | 'niflheim'
    | 'drakkar'
    | 'tactical_wheel'
    | 'armory'
    | 'weather'
    | 'camera'
    | 'tutorial';
}

const MOVEMENT_SHORTCUTS: ShortcutItem[] = [
  {
    keys: ['W', 'A', 'S', 'D'],
    action: 'Move / Steer Longship',
    description: 'Walk around the realm, or steer the Drakkar warship when mounted at the helm.',
  },
  {
    keys: ['↑', '↓', '←', '→'],
    action: 'Arrow Key Movement',
    description: 'Alternative movement controls for walking and ship steering.',
  },
  {
    keys: ['SPACE'],
    action: 'High Jump / Thor Leap',
    description: 'Hold Space to leap higher! Tap mid-air for Thor’s Double Leap, or Sprint+Jump to vault high obstacles.',
  },
  {
    keys: ['CTRL', 'Z'],
    action: 'Crouch / Duck Stance',
    description: 'Duck down to evade incoming high swings, duck under hazards, and brace with shield.',
  },
  {
    keys: ['SHIFT'],
    action: 'Sprint / Rowing Surge',
    description: 'Hold Shift to run faster on land or boost oar speed on the Drakkar.',
  },
  {
    keys: ['E'],
    action: 'Interact / Gather / Board',
    description:
      'Pick up Meadow items, board the Drakkar helm, enter Niflheim portals, chop trees, or mine iron.',
  },
  {
    keys: ['C'],
    action: 'Cycle Camera View',
    description: 'Switch between 3rd-Person Orbit, Close Over-Shoulder, and 1st-Person Viking Eye View.',
    quickActionId: 'camera',
  },
  {
    keys: ['I', 'J', 'K', 'L'],
    action: 'Keyboard Look Around',
    description: 'Tilt camera up/down (I/K or PageUp/PageDown) and pan left/right (J/L).',
  },
];

const COMBAT_SHORTCUTS: ShortcutItem[] = [
  {
    keys: ['Left Click'],
    action: 'Primary Attack / Use Tool',
    description: 'Swing your equipped weapon, chop timber, mine iron ore, or drink healing mead.',
  },
  {
    keys: ['Right Click'],
    action: 'Raise Shield Block (Hold)',
    description: 'Hold Right-Click to raise your Norse shield and deflect enemy & boss strikes.',
  },
  {
    keys: ['1', '2', '3', '4', '5', '6', '7', '8'],
    action: 'Select Hotbar Slot',
    description:
      '1: Battle Axe · 2: Round Shield · 3: War Horn · 4: Healing Mead · 5: Pine Torch · 6: Builder Hammer · 7: Fjord Fishing Rod · 8: Norse Longbow.',
  },
  {
    keys: ['B'],
    action: 'Fortress Construction Mode',
    description: 'Open the base building palette to place palisades, watchtowers, and ballistas.',
  },
  {
    keys: ['Z'],
    action: 'Whirlwind Cleave (Skill)',
    description: '360° spinning AoE axe strike that damages all nearby enemies and bosses.',
  },
  {
    keys: ['X'],
    action: 'Thunder Leap (Skill)',
    description: "Leap high and slam down with Thor's lightning shockwave.",
  },
  {
    keys: ['F'],
    action: 'Frost Nova (Skill)',
    description: 'Unleash an icy blast that damages and chills surrounding foes.',
  },
  {
    keys: ['R'],
    action: 'Fire Drakkar Frost-Ballista',
    description: 'Launch a 3D runic harpoon broadside at Jörmungandr the Fjord Sea Serpent (-95 HP).',
    quickActionId: 'drakkar',
  },
  {
    keys: ['H'],
    action: 'Rally Invasion Armada Fleet',
    description:
      'Sound the Gjallarhorn across Thor\'s Tempest to rally the 6 escort warships and 24 NPC shield-brothers in battle formation!',
  },
];

const REALM_SHORTCUTS: ShortcutItem[] = [
  {
    keys: ['Y'],
    action: 'Young Viking Forager Realm',
    description:
      'Enter the peaceful sunlit meadow as a Young Viking to auto-wander, gather berries/herbs/amber, and craft at the campfire.',
    quickActionId: 'young_viking',
  },
  {
    keys: ['K'],
    action: 'Fjord Fishing Mini-Game',
    description:
      'Cast rod into Katfjord waters, monitor float bobber, maintain line tension, and reel in salmon, trout & kraken.',
  },
  {
    keys: ['O'],
    action: 'Norse Archery Range',
    description:
      'Practice marksmanship at the village targets with Bodkin, Fire, and Frost arrows with realistic ballistic arc.',
  },
  {
    keys: ['U'],
    action: 'Fortress Construction & Raids',
    description:
      'Place timber palisade walls, gates, archer towers, automated defense ballistas, and trigger Saxon raid waves.',
  },
  {
    keys: ['J'],
    action: 'Clan Territory Conquest (GvG)',
    description:
      'Contest and capture 3 towering Runic Spires across the battlefield to earn continuous Clan Silver & Valor dividends.',
  },
  {
    keys: ['C'],
    action: 'Draugr Crypt Barrow Tomb',
    description:
      'Enter the ancient barrow mound portal, slay animated Draugr warriors, and loot ancient runic sarcophagi.',
  },
  {
    keys: ['P'],
    action: 'Live Multiplayer & Boss Hub',
    description:
      'Switch realms, copy invite links, fight Surtr Co-Op World Boss, or enter Niflheim & Naval raids.',
    quickActionId: 'multiplayer',
  },
  {
    keys: ['T'],
    action: 'Tactical War-Command Wheel',
    description:
      'Open the 6-command radial wheel to fire 3D Sky-Pillar Beacons and ping allies on the radar.',
    quickActionId: 'tactical_wheel',
  },
  {
    keys: ['G'],
    action: 'Summon / Dismount War Mount',
    description: 'Ride your 3D Sleipnir Stag, Armored Battle Bear, or Frost Wolf for high-speed travel.',
  },
  {
    keys: ['M'],
    action: 'War Council & Campaigns',
    description: 'Open the main War Council menu to launch Siege Campaigns or customize your Viking.',
  },
  {
    keys: ['H'],
    action: 'Warrior Armory',
    description: 'Equip unlocked axes, broadswords,Mjölnir hammers, shields, and horned helmets.',
    quickActionId: 'armory',
  },
  {
    keys: ['V'],
    action: 'Cycle Dynamic Weather',
    description: "Toggle between Odin's Dawn (Sunny), Niflheim Mist (Fog), Fimbulwinter (Snow), and Storm.",
    quickActionId: 'weather',
  },
  {
    keys: ['Q', 'B', 'Tab'],
    action: 'Quests [Q] · Emotes [B] · Leaderboard [Tab]',
    description: 'Track quest rewards, trigger 3D Viking war cries/dances, or view realm rankings.',
  },
  {
    keys: ['?', 'F1'],
    action: 'How to Play & Controls',
    description: 'Open or close this interactive keyboard & gameplay guide at any time.',
  },
];

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'features',
  onQuickAction,
}) => {
  const [activeTab, setActiveTab] = useState<'features' | 'controls' | 'realms' | 'modes'>(initialTab);

  if (!isOpen) return null;

  const renderKeycaps = (keys: string[]) => (
    <div className="flex flex-wrap items-center gap-1 shrink-0">
      {keys.map((k) => (
        <kbd
          key={k}
          className="px-2 py-1 min-w-[28px] text-center rounded-md bg-neutral-800 border-b-2 border-neutral-600 text-amber-300 font-mono text-xs font-extrabold shadow-inner"
        >
          {k}
        </kbd>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6">
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-neutral-950 border border-amber-500/40 text-neutral-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-gradient-to-r from-amber-950/50 via-neutral-900 to-emerald-950/40">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <HelpCircle className="w-4 h-4" />
              <span>VIKING CODEX &amp; FEATURE DIRECTORY</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">Press [?] or [ESC] Anytime</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-['Cinzel',serif] mt-0.5">
              Realm Guide &amp; All Game Features
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition cursor-pointer"
            title="Close [ESC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2 px-6 py-3 border-b border-neutral-800 bg-neutral-900/50">
          <button
            onClick={() => setActiveTab('features')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'features'
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md ring-2 ring-amber-300'
                : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>✨ Where to Find All Features</span>
          </button>

          <button
            onClick={() => setActiveTab('controls')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'controls'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
            }`}
          >
            <Keyboard className="w-4 h-4" />
            WASD, Mouse &amp; Combat Keys
          </button>

          <button
            onClick={() => setActiveTab('realms')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'realms'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
            }`}
          >
            <Compass className="w-4 h-4" />
            Realm Shortcuts ([Y] [P] [T] [R])
          </button>

          <button
            onClick={() => setActiveTab('modes')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'modes'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            All Game Modes &amp; Teleports
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'features' && (
            <div className="space-y-6">
              {/* First-Time User Tutorial: Chieftain's Interactive Trial Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/90 via-neutral-900 to-amber-950/60 border-2 border-amber-500/80 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-300">
                      <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                      <span>First-Time User Interactive Tutorial · Chieftain's Trial</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white mt-1">
                      Learn to Move, Duck, Chop Trees &amp; Sail Drakkar
                    </h3>
                    <p className="text-xs text-neutral-300 mt-1 max-w-2xl leading-relaxed">
                      A guided 4-step on-screen HUD trial designed for every first-time player. Teaches you to ready your weapon, chop Katfjord timber, duck &amp; deflect boss shockwaves with your shield, and command the Drakkar warship.
                    </p>
                  </div>
                  {onQuickAction && (
                    <button
                      type="button"
                      onClick={() => onQuickAction('tutorial')}
                      className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-400/25 transition cursor-pointer whitespace-nowrap self-start sm:self-center shrink-0"
                    >
                      ⚡ Start / Replay Tutorial Now
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3.5 pt-3 border-t border-amber-500/30">
                  <div className="p-2 rounded bg-neutral-950/70 border border-amber-500/30">
                    <div className="text-[10px] font-mono font-bold text-amber-400">Step 1: Weapon</div>
                    <div className="text-xs font-bold text-white mt-0.5">Equip Axe [1]</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">Press 1 or tap slot 1</div>
                  </div>
                  <div className="p-2 rounded bg-neutral-950/70 border border-emerald-500/30">
                    <div className="text-[10px] font-mono font-bold text-emerald-400">Step 2: Woodcutting</div>
                    <div className="text-xs font-bold text-white mt-0.5">Chop Pine [Click]</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">Left-click tree to chop</div>
                  </div>
                  <div className="p-2 rounded bg-neutral-950/70 border border-sky-500/30">
                    <div className="text-[10px] font-mono font-bold text-sky-400">Step 3: Defense</div>
                    <div className="text-xs font-bold text-white mt-0.5">Duck &amp; Block [R-Click/Ctrl]</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">Deflect strikes &amp; shockwaves</div>
                  </div>
                  <div className="p-2 rounded bg-neutral-950/70 border border-amber-500/30">
                    <div className="text-[10px] font-mono font-bold text-amber-400">Step 4: Naval</div>
                    <div className="text-xs font-bold text-white mt-0.5">Board Drakkar [E]</div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">Mount helm at Katfjord pier</div>
                  </div>
                </div>
              </div>

              {/* Quick Navigation Directory Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/70 via-neutral-900 to-sky-950/50 border border-amber-500/50 shadow-lg">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-300">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Quick Feature Navigation Directory</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mt-1">
                  Where to Access Every Feature in the Realm
                </h3>
                <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                  Every game feature is accessible via top-bar buttons, hotbar slots, and keyboard shortcuts:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                  <div className="p-2.5 rounded-lg bg-neutral-950/80 border border-neutral-800">
                    <div className="text-[11px] font-bold text-amber-400">1. Top Navigation Bar</div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      War Council <span className="text-amber-300 font-mono">[M]</span>, Multiplayer <span className="text-emerald-300 font-mono">[P]</span>, Young Viking <span className="text-teal-300 font-mono">[Y]</span>, Armory <span className="text-sky-300 font-mono">[H]</span>.
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/80 border border-neutral-800">
                    <div className="text-[11px] font-bold text-sky-400">2. Bottom Hotbar [1-8]</div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      1 Axe · 2 Shield · 3 War Horn · 4 Mead · 5 Torch · 6 Hammer <span className="text-amber-300 font-mono">[U]</span> · 7 Fishing <span className="text-teal-300 font-mono">[K]</span> · 8 Bow <span className="text-red-300 font-mono">[O]</span>.
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/80 border border-neutral-800">
                    <div className="text-[11px] font-bold text-emerald-400">3. Drakkar Longship Helm</div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      Board at Katfjord Pier or start Frostfang Siege. Controls: <span className="text-amber-300 font-mono">[H]</span> Rally Armada, <span className="text-sky-300 font-mono">[R]</span> Ballista, Formation selector.
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-neutral-950/80 border border-neutral-800">
                    <div className="text-[11px] font-bold text-purple-400">4. Roblox Esc Menu [ESC]</div>
                    <div className="text-[11px] text-neutral-300 mt-0.5">
                      Click the slanted logo in the top-left or tap <span className="text-amber-300 font-mono">[ESC]</span> to browse all game modes, leaderboards, and realm portals.
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid of All Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Thor's Tempest Drakkar Armada & 24 NPC Fleet */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-sky-950/60 via-neutral-900 to-amber-950/40 border border-sky-500/50 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                        <Anchor className="w-4 h-4 text-sky-400" />
                        NEW · Thor's Tempest Armada
                      </span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-mono text-xs font-bold">
                          [H] War Horn
                        </kbd>
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-sky-300 font-mono text-xs font-bold">
                          [R] Ballista
                        </kbd>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      6-Ship Escort Armada &amp; 24 NPC Shield-Brothers
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Sailing through Thor's Tempest now deploys an armada of 6 escort warships with 24 animated NPC Norse shield-brothers rowing in sync, cheering, and shouting authentic battle cries.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-amber-300">Where to find:</strong> Board Drakkar at Katfjord Pier (X:22, Z:85) or launch Siege of Frostfang Isle.</div>
                      <div><strong className="text-sky-300">Fleet Formations:</strong> Use Helm HUD buttons to toggle <span className="text-white font-semibold">Wedge</span>, <span className="text-white font-semibold">Line</span>, or <span className="text-white font-semibold">Convoy</span>.</div>
                      <div><strong className="text-emerald-300">Rally Horn:</strong> Press <span className="text-white font-semibold">[H]</span> to sound the Gjallarhorn and trigger fleet battle chants!</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('siege_tempest');
                      }}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-amber-600 hover:from-sky-500 hover:to-amber-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Deploy Thor's Tempest Fleet Armada Now
                    </button>
                  )}
                </div>

                {/* 2. War Council & Battle Campaigns */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/50 via-neutral-900 to-neutral-900 border border-amber-500/40 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Swords className="w-4 h-4 text-amber-400" />
                        Campaign Mode
                      </span>
                      <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-mono text-xs font-bold">
                        Key: M
                      </kbd>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      War Council &amp; Epic Siege Campaigns
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Select campaign operations: <span className="text-white font-semibold">Siege of Frostfang Isle</span> (amphibious naval invasion), <span className="text-white font-semibold">Defend Katfjord Village</span> (Saxon waves), and Co-Op World Bosses.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-amber-300">Where to find:</strong> Click <span className="text-white font-semibold">"War Council"</span> on top-right HUD or press <span className="text-white font-semibold">[M]</span>.</div>
                      <div><strong className="text-emerald-300">Rewards:</strong> Silver coins, valor ranks, legendary weapons, and saga achievements.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('campaigns');
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Open War Council &amp; Campaigns [M]
                    </button>
                  )}
                </div>

                {/* 3. Live Multiplayer Realms */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/50 via-neutral-900 to-neutral-900 border border-emerald-500/40 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <Radio className="w-4 h-4 text-emerald-400" />
                        Multiplayer Hub
                      </span>
                      <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-emerald-300 font-mono text-xs font-bold">
                        Key: P
                      </kbd>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Real-Time Multiplayer Realms &amp; Co-Op Bosses
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Connect with players across live rooms. Battle Surtr the Fire Golem together, challenge warriors to Holmgang duels, or roam Katfjord as a warband.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-emerald-300">Where to find:</strong> Click <span className="text-white font-semibold">"Multiplayer"</span> badge in top bar or press <span className="text-white font-semibold">[P]</span>.</div>
                      <div><strong className="text-sky-300">Features:</strong> Room switching, room codes, real-time player avatars, and overhead clan tags.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('multiplayer');
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Open Multiplayer &amp; Boss Hub [P]
                    </button>
                  )}
                </div>

                {/* 4. Young Viking Forager Meadow */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-teal-950/50 via-neutral-900 to-neutral-900 border border-teal-500/40 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                        <TreePine className="w-4 h-4 text-teal-400" />
                        Peaceful Sandbox
                      </span>
                      <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-teal-300 font-mono text-xs font-bold">
                        Key: Y
                      </kbd>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Young Viking Forager Meadow Realm
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Transform into a Young Viking Apprentice with a woven back-basket. Roam a tranquil sunlit meadow with zero hostile enemies, auto-forage berries, and craft at the campfire.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-teal-300">Where to find:</strong> Click <span className="text-white font-semibold">"Young Viking"</span> in top bar or press <span className="text-white font-semibold">[Y]</span>.</div>
                      <div><strong className="text-amber-300">Highlights:</strong> Auto-wandering mode, butterfly trails, herbal teas, and basket inventory.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('young_viking');
                      }}
                      className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Enter Young Viking Meadow [Y]
                    </button>
                  )}
                </div>

                {/* 5. Fortress Base Building */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/40 via-neutral-900 to-neutral-900 border border-neutral-700 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                        <Hammer className="w-4 h-4 text-amber-400" />
                        Base Building
                      </span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-mono text-xs font-bold">
                          Key: U
                        </kbd>
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-mono text-xs font-bold">
                          Slot 6
                        </kbd>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Fortress Construction &amp; Automated Defenses
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Place timber palisade walls, archer watchtowers, automated defense ballistas, heavy gates, and defensive spike traps to fortify your perimeter.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-amber-300">Where to find:</strong> Press <span className="text-white font-semibold">[U]</span> or select the <span className="text-white font-semibold">Builder Hammer</span> (Slot 6) on the hotbar.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('building');
                      }}
                      className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Open Fortress Construction [U]
                    </button>
                  )}
                </div>

                {/* 6. Norse Archery Range */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-red-950/40 via-neutral-900 to-neutral-900 border border-neutral-700 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-rose-400" />
                        Marksmanship
                      </span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-rose-300 font-mono text-xs font-bold">
                          Key: O
                        </kbd>
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-rose-300 font-mono text-xs font-bold">
                          Slot 8
                        </kbd>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Norse Archery Range &amp; Ballistic Arrows
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Practice long-range marksmanship with realistic arrow arcs. Right-click to aim, hold left-click to draw string tension, and release to strike targets.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-rose-300">Where to find:</strong> Press <span className="text-white font-semibold">[O]</span> or equip the <span className="text-white font-semibold">Norse Longbow</span> (Slot 8) on the hotbar.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('archery');
                      }}
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Open Archery Range [O]
                    </button>
                  )}
                </div>

                {/* 7. Fjord Deep-Sea Fishing */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/40 via-neutral-900 to-neutral-900 border border-neutral-700 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                        <Fish className="w-4 h-4 text-cyan-400" />
                        Mini-Game
                      </span>
                      <div className="flex items-center gap-1">
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-cyan-300 font-mono text-xs font-bold">
                          Key: K
                        </kbd>
                        <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-cyan-300 font-mono text-xs font-bold">
                          Slot 7
                        </kbd>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Fjord Deep-Sea Fishing Mini-Game
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Approach the water at Katfjord Pier or open fjord. Cast your bobber, wait for bites, balance tension, and reel in salmon, cod, and mythical sea relics.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-cyan-300">Where to find:</strong> Press <span className="text-white font-semibold">[K]</span> or select the <span className="text-white font-semibold">Fishing Rod</span> (Slot 7).</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('fishing');
                      }}
                      className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Start Fishing [K]
                    </button>
                  )}
                </div>

                {/* 8. Drakkar Armory & Vessel Customization */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 via-neutral-900 to-neutral-900 border border-neutral-700 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                        <Ship className="w-4 h-4 text-indigo-400" />
                        Naval Armory
                      </span>
                      <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-indigo-300 font-mono text-xs font-bold">
                        Key: H
                      </kbd>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Naval Armory &amp; Figurehead Customization
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Equip unlocked Golden Dragon, Wolf, and Raven prow figureheads, striped sails, raven standards, and runic shields to personalize your warship.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-indigo-300">Where to find:</strong> Click <span className="text-white font-semibold">"Armory"</span> in the top bar or press <span className="text-white font-semibold">[H]</span> while on land.</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('armory');
                      }}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Open Naval Armory [H]
                    </button>
                  )}
                </div>

                {/* 9. Draugr Crypt Underworld Dungeon */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-950/40 via-neutral-900 to-neutral-900 border border-neutral-700 shadow-md flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                        <Skull className="w-4 h-4 text-purple-400" />
                        Dungeon Raid
                      </span>
                      <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-purple-300 font-mono text-xs font-bold">
                        Portal [E]
                      </kbd>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1.5">
                      Ancient Draugr Crypt Underworld Dungeon
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      Delve into the subterranean crypt barrow, dodge swinging pendulum soul-scythes, defeat undead skeletal guardians, and loot runic chests.
                    </p>
                    <div className="mt-2 p-2 rounded-lg bg-neutral-950/80 border border-neutral-800 text-[11px] text-neutral-300 space-y-1">
                      <div><strong className="text-purple-300">Where to find:</strong> Enter via barrow mound portal or select Crypt in Roblox Esc Menu [ESC].</div>
                    </div>
                  </div>
                  {onQuickAction && (
                    <button
                      onClick={() => {
                        onClose();
                        onQuickAction('niflheim');
                      }}
                      className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Enter Draugr Crypt Dungeon
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'controls' && (
            <>
              {/* Visual WASD + Mouse Quick-Start Banner */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Visual WASD Card */}
                <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 flex flex-col items-center justify-center text-center gap-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    1. Move &amp; Steer
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <kbd className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-amber-300 font-mono font-extrabold text-sm shadow">
                      W
                    </kbd>
                    <div className="flex items-center gap-1.5">
                      <kbd className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-amber-300 font-mono font-extrabold text-sm shadow">
                        A
                      </kbd>
                      <kbd className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-amber-300 font-mono font-extrabold text-sm shadow">
                        S
                      </kbd>
                      <kbd className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-amber-300 font-mono font-extrabold text-sm shadow">
                        D
                      </kbd>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-300">
                    Use <span className="text-white font-semibold">WASD</span> or{' '}
                    <span className="text-white font-semibold">Arrow Keys</span> to walk, or hold{' '}
                    <span className="text-amber-300 font-semibold">SHIFT</span> to sprint. Press{' '}
                    <span className="text-amber-300 font-semibold">SPACE</span> to jump.
                  </p>
                </div>

                {/* Visual Mouse Card */}
                <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 flex flex-col items-center justify-center text-center gap-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                    <MousePointer className="w-3.5 h-3.5" />
                    2. Mouse Attack, Block &amp; Look
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-3 py-2 rounded-lg bg-neutral-800 border border-amber-500/40 text-xs font-bold text-amber-300">
                      Left-Click: Swing / Drag Look
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-neutral-800 border border-sky-500/40 text-xs font-bold text-sky-300">
                      Right-Click: Shield Block
                    </div>
                  </div>
                  <p className="text-xs text-neutral-300">
                    Click &amp; drag to orbit the 360° camera. Use the{' '}
                    <span className="text-white font-semibold">Mouse Scroll Wheel</span>,{' '}
                    <span className="text-amber-300 font-semibold">[ / ] Keys</span>,{' '}
                    <span className="text-amber-300 font-semibold">- / + Keys</span>, or on-screen{' '}
                    <span className="text-sky-300 font-semibold">(+) / (-)</span> buttons to zoom freely between{' '}
                    <span className="text-sky-400 font-semibold">1st-Person Viking Eye View (2.4m)</span> and wide tactical orbit (35m). Press{' '}
                    <span className="text-amber-300 font-semibold">[C]</span> to cycle presets.
                  </p>
                </div>

                {/* Visual Interact & Gather Card */}
                <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 flex flex-col items-center justify-center text-center gap-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    3. Interact, Gather &amp; Skills
                  </div>
                  <div className="flex items-center gap-2">
                    <kbd className="px-3 py-2 rounded-lg bg-emerald-950 border-b-4 border-emerald-600 text-emerald-300 font-mono font-extrabold text-sm">
                      E
                    </kbd>
                    <kbd className="px-3 py-2 rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-amber-300 font-mono font-extrabold text-sm">
                      Z
                    </kbd>
                    <kbd className="px-3 py-2 rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-sky-300 font-mono font-extrabold text-sm">
                      X
                    </kbd>
                    <kbd className="px-3 py-2 rounded-lg bg-neutral-800 border-b-4 border-neutral-600 text-cyan-300 font-mono font-extrabold text-sm">
                      F
                    </kbd>
                  </div>
                  <p className="text-xs text-neutral-300">
                    Press <span className="text-emerald-300 font-semibold">[E]</span> to board ships, enter
                    portals, or gather resources. Press{' '}
                    <span className="text-amber-300 font-semibold">Z / X / F</span> for special abilities!
                  </p>
                </div>
              </div>

              {/* Movement & Camera Table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Movement &amp; Camera Controls
                  </h3>
                  <div className="space-y-2">
                    {MOVEMENT_SHORTCUTS.map((item) => (
                      <div
                        key={item.action}
                        className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="text-sm font-bold text-white">{item.action}</div>
                          <div className="text-xs text-neutral-400">{item.description}</div>
                        </div>
                        {renderKeycaps(item.keys)}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Combat & Skills Table */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
                    <Swords className="w-4 h-4" />
                    Combat, Hotbar &amp; Weapon Skills
                  </h3>
                  <div className="space-y-2">
                    {COMBAT_SHORTCUTS.map((item) => (
                      <div
                        key={item.action}
                        className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="text-sm font-bold text-white">{item.action}</div>
                          <div className="text-xs text-neutral-400">{item.description}</div>
                        </div>
                        {renderKeycaps(item.keys)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'realms' && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Realms, Multiplayer, Naval &amp; Menu Shortcuts
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {REALM_SHORTCUTS.map((item) => (
                  <div
                    key={item.action}
                    className="p-3.5 rounded-xl bg-neutral-900/85 border border-neutral-800 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-white">{item.action}</div>
                        <p className="text-xs text-neutral-400 mt-1">{item.description}</p>
                      </div>
                      {renderKeycaps(item.keys)}
                    </div>

                    {item.quickActionId && onQuickAction && (
                      <div className="pt-2 border-t border-neutral-800/80 flex justify-end">
                        <button
                          onClick={() => {
                            onClose();
                            onQuickAction(item.quickActionId!);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          Try It Now
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'modes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Mode 1: Young Viking Meadow Realm */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/50 via-neutral-900 to-neutral-900 border border-emerald-500/40 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <TreePine className="w-4 h-4" />
                      Peaceful Foraging Realm [Y]
                    </span>
                    <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-emerald-300 font-mono text-xs font-bold">
                      Key: Y
                    </kbd>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">
                    Young Viking Wanderer &amp; Forager Meadow
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Transform into a Young Viking Apprentice with a woven basket on your back. Roam a sunlit
                    meadow with zero hostile enemies, auto-wander from berry bush to glowing mushroom patch,
                    and brew herbal teas at the homestead campfire.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onQuickAction?.('young_viking');
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Enter Young Viking Meadow Realm [Y]
                </button>
              </div>

              {/* Mode 2: Multi-Crew Naval & Sea Serpent */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-sky-950/50 via-neutral-900 to-neutral-900 border border-sky-500/40 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                      <Ship className="w-4 h-4" />
                      Naval Raid &amp; Sea Monster [R]
                    </span>
                    <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-sky-300 font-mono text-xs font-bold">
                      Key: E / R
                    </kbd>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">
                    Multi-Crew Drakkar, Wind Physics &amp; Naval Armory
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Board the Drakkar Longship at Katfjord Dock (X:22, Z:85). Sail with live wind dynamics
                    (downwind +35% speed boosts, tacking, and billowing sails), customize sails &amp; figureheads in
                    the Naval Armory [H], or fire Frost-Ballistas [R] at the 1,800 HP Jörmungandr Sea Serpent.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onQuickAction?.('drakkar_tour');
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-amber-500 hover:from-sky-500 hover:to-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                  >
                    <Ship className="w-3.5 h-3.5" />
                    Take 3D Drakkar Pier Tour [N]
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onQuickAction?.('drakkar');
                    }}
                    className="w-full py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer border border-neutral-700"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Board Drakkar &amp; Man Ballistas
                  </button>
                </div>
              </div>

              {/* Mode 3: Niflheim Underworld Dungeon */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-950/50 via-neutral-900 to-neutral-900 border border-purple-500/40 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      <Shield className="w-4 h-4" />
                      Co-Op Underworld Dungeon
                    </span>
                    <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-purple-300 font-mono text-xs font-bold">
                      Portal [E]
                    </kbd>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">
                    Niflheim Obsidian Cavern &amp; Níðhöggr Dragon
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Teleport into the underground crystal cavern, dodge swinging pendulum soul-scythes, and
                    battle the 2,200 HP underworld dragon Níðhöggr with your party.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onQuickAction?.('niflheim');
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Teleport to Niflheim Dungeon
                </button>
              </div>

              {/* Mode 4: Live Multiplayer & Tactical Wheel */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/50 via-neutral-900 to-neutral-900 border border-amber-500/40 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Radio className="w-4 h-4" />
                      Live WebSockets &amp; Beacons [P / T]
                    </span>
                    <kbd className="px-2 py-0.5 rounded bg-neutral-800 text-amber-300 font-mono text-xs font-bold">
                      Keys: P &amp; T
                    </kbd>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">
                    Co-Op World Boss Surtr &amp; Tactical Wheel
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Open the Multiplayer Hub [P] to join rooms and fight Surtr the Ash Colossus, or press [T]
                    to launch 3D Sky-Pillar Beacons that ping every ally&apos;s radar minimap.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onQuickAction?.('multiplayer');
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Multiplayer [P]
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onQuickAction?.('tactical_wheel');
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    Command Wheel [T]
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
