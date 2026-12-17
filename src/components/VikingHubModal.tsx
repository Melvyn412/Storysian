import React, { useMemo, useState } from 'react';
import {
  X,
  Search,
  Swords,
  Ship,
  Shield,
  Sparkles,
  Hammer,
  Users,
  Compass,
  Calendar,
  Zap,
  Music,
  Fish,
  Target,
  Skull,
  Flag,
  Camera,
  Trophy,
  Crown,
  Heart,
  CreditCard,
  Share2,
  TreePine,
  Scroll,
  Shirt,
  Sun,
  Radio,
  BookOpen,
  Backpack,
  ArrowLeftRight,
  Video,
  HelpCircle,
} from 'lucide-react';

type HubCategory = 'all' | 'combat' | 'naval_realms' | 'gear_pets' | 'build_events' | 'social';

export interface VikingHubActionItem {
  id: string;
  title: string;
  subtitle: string;
  shortcut?: string;
  category: Exclude<HubCategory, 'all'>;
  highlight?: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface VikingHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onlinePlayerCount: number;
  canClaimDailyStreak: boolean;
  canClaimVipTribute: boolean;
  battlePassLevel: number;
  seaSerpentAlive: boolean;
  actions: {
    onOpenWarCouncil: () => void;
    onOpenBifrost: () => void;
    onOpenDailyStreak: () => void;
    onHuntSeaSerpent: () => void;
    onOpenMultiplayer: () => void;
    onOpenDrakkarTour: () => void;
    onOpenDrakkarCrew: () => void;
    onOpenYoungViking: () => void;
    onOpenArmory: () => void;
    onOpenRuneForge: () => void;
    onOpenPets: () => void;
    onOpenPetFusion: () => void;
    onOpenPetTrading: () => void;
    onOpenShieldHeraldry: () => void;
    onOpenBackpack: () => void;
    onOpenCustomizer: () => void;
    onOpenTycoon: () => void;
    onOpenBuilding: () => void;
    onOpenModularFortress: () => void;
    onOpenConquest: () => void;
    onEnterCrypt: () => void;
    onOpenRagnarokEclipse: () => void;
    onOpenFishing: () => void;
    onOpenArchery: () => void;
    onOpenSkaldRhythm: () => void;
    onOpenJukebox: () => void;
    onOpenClanHub: () => void;
    onOpenFriendRally: () => void;
    onOpenCloudLeaderboard: () => void;
    onOpenRoomLeaderboard: () => void;
    onOpenQuests: () => void;
    onOpenBattlePass: () => void;
    onOpenVipChieftain: () => void;
    onOpenGamepasses: () => void;
    onOpenSupportCreator: () => void;
    onOpenPhotoMode: () => void;
    onOpenScreenshots: () => void;
    onOpenYouTubeStudio: () => void;
    onOpenStudioPortal: () => void;
    onToggleSunstone: () => void;
    onOpenHowToPlay: () => void;
  };
}

export const VikingHubModal: React.FC<VikingHubModalProps> = ({
  isOpen,
  onClose,
  onlinePlayerCount,
  canClaimDailyStreak,
  canClaimVipTribute,
  battlePassLevel,
  seaSerpentAlive,
  actions,
}) => {
  const [category, setCategory] = useState<HubCategory>('all');
  const [query, setQuery] = useState('');

  const items: VikingHubActionItem[] = useMemo(
    () => [
      {
        id: 'daily_streak',
        title: "Odin's 7-Day Daily Streak",
        subtitle: 'Claim daily Silver, Valor, Timber, Iron & Day 7 Mythic Egg',
        category: 'build_events',
        highlight: canClaimDailyStreak ? 'Claim Today' : 'Daily Calendar',
        icon: <Calendar className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenDailyStreak,
      },
      {
        id: 'bifrost_portals',
        title: 'Bifrost Fast-Travel Portals',
        subtitle: 'Warp between Village, Harbor Pier, Meadow, Outpost & Crypt',
        category: 'naval_realms',
        highlight: '6 Waystones',
        icon: <Compass className="w-4 h-4 text-sky-400" />,
        onClick: actions.onOpenBifrost,
      },
      {
        id: 'jormungandr_hunt',
        title: 'Jörmungandr Sea Serpent',
        subtitle: 'Sail to the fjord and fire Frost-Ballistas at the Midgard Serpent',
        shortcut: 'R',
        category: 'combat',
        highlight: seaSerpentAlive ? 'Active Boss' : 'Ready to Summon',
        icon: <Ship className="w-4 h-4 text-cyan-400" />,
        onClick: actions.onHuntSeaSerpent,
      },
      {
        id: 'war_council',
        title: 'War Council & Raid Campaigns',
        subtitle: 'Deploy story sieges, Saxon coastal invasions & harbor defense',
        shortcut: 'M',
        category: 'combat',
        icon: <Swords className="w-4 h-4 text-red-400" />,
        onClick: actions.onOpenWarCouncil,
      },
      {
        id: 'multiplayer_hub',
        title: 'Multiplayer Realms & Co-Op Boss',
        subtitle: 'World Raid Boss, Níðhöggr Dungeon & player servers',
        shortcut: 'P',
        category: 'social',
        highlight: `${onlinePlayerCount} Online`,
        icon: <Radio className="w-4 h-4 text-emerald-400" />,
        onClick: actions.onOpenMultiplayer,
      },
      {
        id: 'armory',
        title: 'Viking Armory & Naval Ships',
        subtitle: 'Unlock axes, shields, helmets & customize Drakkar hulls',
        shortcut: 'H',
        category: 'gear_pets',
        icon: <Shield className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenArmory,
      },
      {
        id: 'rune_forge',
        title: 'Elder Futhark Rune Forge',
        subtitle: 'Enchant gear with Thunder, Frost & Sunfire perks',
        category: 'gear_pets',
        icon: <Zap className="w-4 h-4 text-sky-400" />,
        onClick: actions.onOpenRuneForge,
      },
      {
        id: 'pets_mounts',
        title: '3D Pets, Powers & Expeditions',
        subtitle: 'Equip companions, send fjord expeditions & armor mounts',
        shortcut: 'G',
        category: 'gear_pets',
        icon: <Sparkles className="w-4 h-4 text-sky-300" />,
        onClick: actions.onOpenPets,
      },
      {
        id: 'pet_fusion',
        title: 'Pet Runic Fusion Altar',
        subtitle: 'Combine two unlocked beasts into a Mythic Chimera',
        shortcut: 'F5',
        category: 'gear_pets',
        icon: <Sparkles className="w-4 h-4 text-purple-400" />,
        onClick: actions.onOpenPetFusion,
      },
      {
        id: 'pet_trading',
        title: 'Pet Trading & Barter Post',
        subtitle: 'Trade rare beasts & Silver with Katfjord players',
        shortcut: 'F9',
        category: 'social',
        icon: <ArrowLeftRight className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenPetTrading,
      },
      {
        id: 'drakkar_crew',
        title: 'Multi-Crew Drakkar Stations',
        subtitle: 'Assign rowers, rhythm oar speed & Frost-Ballista gunners',
        category: 'naval_realms',
        icon: <Ship className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenDrakkarCrew,
      },
      {
        id: 'drakkar_pier',
        title: 'Drakkar Pier Showcase Tour',
        subtitle: 'Guided camera inspection of your docked Viking longship',
        shortcut: 'N',
        category: 'naval_realms',
        icon: <Ship className="w-4 h-4 text-sky-400" />,
        onClick: actions.onOpenDrakkarTour,
      },
      {
        id: 'young_viking',
        title: 'Young Viking Meadow',
        subtitle: 'Peaceful foraging sanctuary with campfire cooking & berries',
        shortcut: 'Y',
        category: 'naval_realms',
        icon: <TreePine className="w-4 h-4 text-emerald-400" />,
        onClick: actions.onOpenYoungViking,
      },
      {
        id: 'draugr_crypt',
        title: 'Ancient Draugr Crypt Barrow',
        subtitle: 'Enter the subterranean dungeon to slay Draugr Wights',
        shortcut: 'C',
        category: 'combat',
        icon: <Skull className="w-4 h-4 text-emerald-400" />,
        onClick: actions.onEnterCrypt,
      },
      {
        id: 'clan_conquest',
        title: 'Clan Territory Conquest',
        subtitle: 'Capture Fjord spires & defend clan strongholds',
        shortcut: 'J',
        category: 'combat',
        icon: <Flag className="w-4 h-4 text-red-400" />,
        onClick: actions.onOpenConquest,
      },
      {
        id: 'ragnarok_eclipse',
        title: 'Ragnarök Blood Moon Eclipse',
        subtitle: 'Summon Fenrir’s shadow wave event for bonus Valor',
        category: 'combat',
        icon: <Zap className="w-4 h-4 text-red-400" />,
        onClick: actions.onOpenRagnarokEclipse,
      },
      {
        id: 'tycoon_obby',
        title: 'Katfjord Tycoon & Sky Obby',
        subtitle: 'Upgrade passive Silver workshops & climb Valhalla Sky Obby',
        category: 'build_events',
        icon: <Hammer className="w-4 h-4 text-emerald-400" />,
        onClick: actions.onOpenTycoon,
      },
      {
        id: 'modular_fortress',
        title: 'Modular Fortress Builder',
        subtitle: 'Place stone towers, catapults, trenches & iron portcullis gates',
        shortcut: 'F6',
        category: 'build_events',
        icon: <Hammer className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenModularFortress,
      },
      {
        id: 'village_build',
        title: 'Raid Defense Construction',
        subtitle: 'Build quick palisades and turrets to repel Saxon raiders',
        shortcut: 'U',
        category: 'build_events',
        icon: <Shield className="w-4 h-4 text-emerald-300" />,
        onClick: actions.onOpenBuilding,
      },
      {
        id: 'fishing',
        title: 'Katfjord Fjord Fishing',
        subtitle: 'Cast into deep waters & fill your Norse Creel log',
        shortcut: 'K',
        category: 'build_events',
        icon: <Fish className="w-4 h-4 text-sky-400" />,
        onClick: actions.onOpenFishing,
      },
      {
        id: 'archery',
        title: 'Norse Archery Range',
        subtitle: 'Practice flame & frost arrows on Katfjord bullseyes',
        shortcut: 'O',
        category: 'combat',
        icon: <Target className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenArchery,
      },
      {
        id: 'skald_rhythm',
        title: 'Mead Hall Skald Melodies',
        subtitle: 'Play Nordic rhythm ballads for combat & speed buffs',
        shortcut: 'F7',
        category: 'build_events',
        icon: <Music className="w-4 h-4 text-amber-300" />,
        onClick: actions.onOpenSkaldRhythm,
      },
      {
        id: 'jukebox',
        title: 'Skaldic Soundscape Jukebox',
        subtitle: 'Control Norse war drums and atmospheric soundtracks',
        category: 'build_events',
        icon: <Music className="w-4 h-4 text-purple-400" />,
        onClick: actions.onOpenJukebox,
      },
      {
        id: 'shield_heraldry',
        title: 'Clan Shield Heraldry Studio',
        subtitle: 'Paint custom Norse crest symbols & border patterns',
        category: 'gear_pets',
        icon: <Shield className="w-4 h-4 text-amber-300" />,
        onClick: actions.onOpenShieldHeraldry,
      },
      {
        id: 'avatar_skins',
        title: 'Viking Avatar & Skins',
        subtitle: 'Customize armor colors, beards & warrior titles',
        category: 'gear_pets',
        icon: <Shirt className="w-4 h-4 text-neutral-200" />,
        onClick: actions.onOpenCustomizer,
      },
      {
        id: 'backpack',
        title: 'Satchel & Tool Loadout',
        subtitle: 'Inspect weapons, shields, horns, torches & hotbar tools',
        category: 'gear_pets',
        icon: <Backpack className="w-4 h-4 text-neutral-300" />,
        onClick: actions.onOpenBackpack,
      },
      {
        id: 'quests',
        title: 'Viking Quests & Trials',
        subtitle: 'Track gathering, sailing & raid objectives for Silver',
        shortcut: 'Q',
        category: 'build_events',
        icon: <Scroll className="w-4 h-4 text-amber-300" />,
        onClick: actions.onOpenQuests,
      },
      {
        id: 'battle_pass',
        title: `Ragnarök Battle Pass (Tier ${battlePassLevel})`,
        subtitle: 'Unlock seasonal Silver, Valor & Chieftain cosmetic rewards',
        category: 'build_events',
        icon: <Trophy className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenBattlePass,
      },
      {
        id: 'vip_chieftain',
        title: 'Valhalla VIP Chieftain Crown',
        subtitle: 'Claim daily Sunstone tributes & Royal Crown status',
        category: 'build_events',
        highlight: canClaimVipTribute ? 'Tribute Ready' : undefined,
        icon: <Crown className="w-4 h-4 text-yellow-400" />,
        onClick: actions.onOpenVipChieftain,
      },
      {
        id: 'paypal_store',
        title: 'Royal Mint Store & Prize Wheel',
        subtitle: 'VIP gamepasses, Silver chests & Daily Rune Prize Wheel',
        category: 'build_events',
        icon: <CreditCard className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenGamepasses,
      },
      {
        id: 'clan_social',
        title: 'Clan Stronghold & Badges',
        subtitle: 'View clan treasury, achievement badges & village traders',
        category: 'social',
        icon: <Flag className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenClanHub,
      },
      {
        id: 'friend_rally',
        title: 'Rally Friends Invite Link',
        subtitle: 'Copy 1-click crew invite URL or Discord rally post',
        shortcut: 'F8',
        category: 'social',
        icon: <Share2 className="w-4 h-4 text-sky-400" />,
        onClick: actions.onOpenFriendRally,
      },
      {
        id: 'cloud_leaderboard',
        title: 'Global Hall of Chieftains',
        subtitle: 'Cloud-synced worldwide Silver & Valor rankings',
        category: 'social',
        icon: <Trophy className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenCloudLeaderboard,
      },
      {
        id: 'room_leaderboard',
        title: 'Room Warriors Roster',
        subtitle: 'See warriors currently active in your server room',
        shortcut: 'Tab',
        category: 'social',
        icon: <Users className="w-4 h-4 text-neutral-300" />,
        onClick: actions.onOpenRoomLeaderboard,
      },
      {
        id: 'support_creator',
        title: 'Support a Creator',
        subtitle: 'Enter a creator code for 10% store bonus & streamer badge',
        category: 'social',
        icon: <Heart className="w-4 h-4 text-red-400" />,
        onClick: actions.onOpenSupportCreator,
      },
      {
        id: 'photo_mode',
        title: 'Cinematic Photo Mode',
        subtitle: 'Free camera, FOV controls & high-res screenshot capture',
        shortcut: 'F2',
        category: 'social',
        icon: <Camera className="w-4 h-4 text-emerald-400" />,
        onClick: actions.onOpenPhotoMode,
      },
      {
        id: 'screenshots',
        title: 'Official Press Kit & Gallery',
        subtitle: 'Download HD screenshots & Storysian media assets',
        category: 'social',
        icon: <Camera className="w-4 h-4 text-sky-300" />,
        onClick: actions.onOpenScreenshots,
      },
      {
        id: 'youtube_studio',
        title: 'YouTube Video & Trailer Studio',
        subtitle: 'Record 1080p clips, thumbnail overlays & SEO descriptions',
        category: 'social',
        icon: <Video className="w-4 h-4 text-red-400" />,
        onClick: actions.onOpenYouTubeStudio,
      },
      {
        id: 'studio_portal',
        title: 'Storysian Studio Portal & Codex',
        subtitle: 'Release notes, PWA install & community bulletins',
        category: 'social',
        icon: <BookOpen className="w-4 h-4 text-amber-400" />,
        onClick: actions.onOpenStudioPortal,
      },
      {
        id: 'sunstone',
        title: 'Sunstone Celestial Compass',
        subtitle: 'Adjust time of day & trigger Aurora Borealis skies',
        category: 'naval_realms',
        icon: <Sun className="w-4 h-4 text-amber-400" />,
        onClick: actions.onToggleSunstone,
      },
      {
        id: 'how_to_play',
        title: 'Controls & Features Guide',
        subtitle: 'Complete controls reference and newcomer checklist',
        shortcut: '?',
        category: 'social',
        icon: <HelpCircle className="w-4 h-4 text-amber-300" />,
        onClick: actions.onOpenHowToPlay,
      },
    ],
    [actions, battlePassLevel, canClaimDailyStreak, canClaimVipTribute, onlinePlayerCount, seaSerpentAlive]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        (item.shortcut && item.shortcut.toLowerCase().includes(q))
      );
    });
  }, [items, category, query]);

  if (!isOpen) return null;

  const tabs: Array<{ id: HubCategory; label: string }> = [
    { id: 'all', label: 'All Activities' },
    { id: 'combat', label: 'Combat & Bosses' },
    { id: 'naval_realms', label: 'Naval & Realms' },
    { id: 'gear_pets', label: 'Gear & Pets' },
    { id: 'build_events', label: 'Build & Daily' },
    { id: 'social', label: 'Social & Studio' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 select-none font-sans">
      <div className="w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-neutral-900 border-b border-neutral-800">
          <div>
            <h2 className="text-lg font-bold text-white font-['Cinzel',serif]">
              Katfjord Viking Activity Hub
            </h2>
            <p className="text-xs text-neutral-400">
              Every realm, raid boss, crafting forge, and social tool organized in one clean launcher
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter activities..."
                className="pl-8 pr-3 py-1.5 w-44 sm:w-56 bg-neutral-950 border border-neutral-700 rounded-lg text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer"
              aria-label="Close Viking Hub"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-6 py-2.5 bg-neutral-900/60 border-b border-neutral-800 flex items-center gap-1.5 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                category === tab.id
                  ? 'bg-amber-500 text-neutral-950 shadow-sm'
                  : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onClose();
                item.onClick();
              }}
              className="p-4 rounded-xl bg-neutral-900/80 hover:bg-neutral-800/90 border border-neutral-800 hover:border-amber-500/50 text-left transition flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white truncate">{item.title}</h3>
                    {(item.highlight || item.shortcut) && (
                      <div className="text-[11px] text-amber-300/90 font-medium flex items-center gap-1.5">
                        {item.highlight && <span>{item.highlight}</span>}
                        {item.highlight && item.shortcut && <span aria-hidden="true">·</span>}
                        {item.shortcut && <span className="font-mono text-neutral-400">Key {item.shortcut}</span>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.subtitle}</p>
            </button>
          ))}

          {filteredItems.length === 0 && (
            <div className="col-span-full py-12 text-center text-sm text-neutral-400">
              No activities match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
