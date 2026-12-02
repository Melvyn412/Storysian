import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Users,
  Scroll,
  Shirt,
  Smile,
  Maximize2,
  Minimize2,
  Coins,
  ShieldAlert,
  Swords,
  Sun,
  CloudFog,
  Snowflake,
  Zap,
  Shield,
  Trophy,
  Menu,
  X,
  RotateCcw,
  Crown,
  Sparkles,
  Hammer,
  Flag,
  Radio,
  TreePine,
  HelpCircle,
  Fish,
  Target,
  Skull,
  Ship,
  ArrowLeftRight,
  Camera,
  Video,
  Moon,
  Music,
  Share2,
  CreditCard,
  Cloud,
  BookOpen,
  Heart,
  MessageSquare,
  Eye,
} from 'lucide-react';
import { WeatherCondition } from '../types';
import { sound } from '../audio/soundEngine';

interface RobloxTopBarProps {
  silver: number;
  valor?: number;
  gbpBalance?: number;
  level: number;
  clan: string;
  isMuted: boolean;
  onToggleMute: () => void;
  showLeaderboard: boolean;
  onToggleLeaderboard: () => void;
  showGlobalCloudLeaderboard?: boolean;
  onToggleGlobalCloudLeaderboard?: () => void;
  showStudioPortal?: boolean;
  onToggleStudioPortal?: () => void;
  showQuests: boolean;
  onToggleQuests: () => void;
  showCustomizer: boolean;
  onToggleCustomizer: () => void;
  showEmotes: boolean;
  onToggleEmotes: () => void;
  showArmory?: boolean;
  onToggleArmory?: () => void;
  onResetCharacter: () => void;
  showLandingPage: boolean;
  onToggleLandingPage: () => void;
  currentWeather: WeatherCondition;
  onToggleWeather: () => void;
  showGamepasses?: boolean;
  onToggleGamepasses?: () => void;
  showPets?: boolean;
  onTogglePets?: () => void;
  showPetTrading?: boolean;
  onTogglePetTrading?: () => void;
  showTycoon?: boolean;
  onToggleTycoon?: () => void;
  showClanHub?: boolean;
  onToggleClanHub?: () => void;
  showMultiplayer?: boolean;
  onToggleMultiplayer?: () => void;
  onlinePlayerCount?: number;
  isMultiplayerConnected?: boolean;
  showYoungVikingRealm?: boolean;
  onToggleYoungVikingRealm?: () => void;
  showHowToPlay?: boolean;
  onToggleHowToPlay?: () => void;
  showFishing?: boolean;
  onToggleFishing?: () => void;
  showArchery?: boolean;
  onToggleArchery?: () => void;
  showBuilding?: boolean;
  onToggleBuilding?: () => void;
  showConquest?: boolean;
  onToggleConquest?: () => void;
  onEnterCrypt?: () => void;
  showDrakkarTour?: boolean;
  onToggleDrakkarTour?: () => void;
  onOpenEscMenu?: () => void;
  onToggleBackpack?: () => void;
  showScreenshots?: boolean;
  onToggleScreenshots?: () => void;
  showYouTubeStudio?: boolean;
  onToggleYouTubeStudio?: () => void;
  showDrakkarCrew?: boolean;
  onToggleDrakkarCrew?: () => void;
  showRagnarokEclipse?: boolean;
  onToggleRagnarokEclipse?: () => void;
  showPetFusion?: boolean;
  onTogglePetFusion?: () => void;
  showModularFortress?: boolean;
  onToggleModularFortress?: () => void;
  showSkaldRhythm?: boolean;
  onToggleSkaldRhythm?: () => void;
  showFriendRally?: boolean;
  onToggleFriendRally?: () => void;
  onStartTutorial?: () => void;
  onOpenRuneForge?: () => void;
  onOpenShieldHeraldry?: () => void;
  onOpenPhotoMode?: () => void;
  onOpenJukebox?: () => void;
  onToggleSunstone?: () => void;
  onOpenBattlePass?: () => void;
  onOpenVipChieftain?: () => void;
  onOpenSupportCreator?: () => void;
  isVipChieftain?: boolean;
  canClaimVipTribute?: boolean;
  battlePassLevel?: number;
  discordInviteUrl?: string;
  hasClaimedDiscordReward?: boolean;
  onJoinDiscord?: () => void;
  onCloseAllWindows?: () => void;
  onRestoreHud?: () => void;
  allWindowsClosed?: boolean;
}

export const RobloxTopBar: React.FC<RobloxTopBarProps> = ({
  silver,
  valor = 0,
  level,
  clan,
  isMuted,
  onToggleMute,
  showLeaderboard,
  onToggleLeaderboard,
  showGlobalCloudLeaderboard,
  onToggleGlobalCloudLeaderboard,
  showStudioPortal,
  onToggleStudioPortal,
  showQuests,
  onToggleQuests,
  showCustomizer,
  onToggleCustomizer,
  showEmotes,
  onToggleEmotes,
  showArmory,
  onToggleArmory,
  onResetCharacter,
  showLandingPage,
  onToggleLandingPage,
  currentWeather,
  onToggleWeather,
  showGamepasses,
  onToggleGamepasses,
  showPets,
  onTogglePets,
  showPetTrading,
  onTogglePetTrading,
  showTycoon,
  onToggleTycoon,
  showClanHub,
  onToggleClanHub,
  showMultiplayer,
  onToggleMultiplayer,
  onlinePlayerCount = 1,
  isMultiplayerConnected = false,
  showYoungVikingRealm,
  onToggleYoungVikingRealm,
  showHowToPlay,
  onToggleHowToPlay,
  showFishing,
  onToggleFishing,
  showArchery,
  onToggleArchery,
  showBuilding,
  onToggleBuilding,
  showConquest,
  onToggleConquest,
  onEnterCrypt,
  showDrakkarTour,
  onToggleDrakkarTour,
  onOpenEscMenu,
  onToggleBackpack,
  showScreenshots,
  onToggleScreenshots,
  showYouTubeStudio,
  onToggleYouTubeStudio,
  showDrakkarCrew,
  onToggleDrakkarCrew,
  showRagnarokEclipse,
  onToggleRagnarokEclipse,
  showPetFusion,
  onTogglePetFusion,
  showModularFortress,
  onToggleModularFortress,
  showSkaldRhythm,
  onToggleSkaldRhythm,
  showFriendRally,
  onToggleFriendRally,
  onStartTutorial,
  onOpenRuneForge,
  onOpenShieldHeraldry,
  onOpenPhotoMode,
  onOpenJukebox,
  onToggleSunstone,
  onOpenBattlePass,
  onOpenVipChieftain,
  onOpenSupportCreator,
  isVipChieftain = false,
  canClaimVipTribute = false,
  battlePassLevel = 1,
  discordInviteUrl = 'https://discord.gg/zFWQbFNrP',
  hasClaimedDiscordReward = false,
  onJoinDiscord,
  onCloseAllWindows,
  onRestoreHud,
  allWindowsClosed = false,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-2.5 sm:px-3 py-1.5 sm:py-2 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-700/60 select-none text-white text-xs sm:text-sm font-sans shadow-lg gap-2">
        {/* Left: Roblox Logo & Game Title */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
          {/* Classic Roblox Slanted Square Icon (Opens Roblox Esc Menu) */}
          <div
            onClick={onOpenEscMenu}
            className="w-6 h-6 sm:w-8 sm:h-8 bg-neutral-800 rounded flex items-center justify-center border border-neutral-600 hover:border-amber-400 hover:bg-neutral-750 cursor-pointer transition shadow-inner shrink-0"
            title="Roblox Esc Menu (Esc)"
          >
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 bg-white transform -rotate-12 rounded-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-neutral-900 rounded-[1px]" />
            </div>
          </div>

          <h1 className="flex flex-col justify-center shrink-0 whitespace-nowrap m-0 p-0 text-inherit font-normal leading-none">
            <span className="hidden sm:block text-[8px] font-bold uppercase tracking-[0.2em] text-neutral-400 mb-0.5">
              Storysian Presents
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wide text-amber-400 font-['Cinzel',serif] text-xs sm:text-sm drop-shadow whitespace-nowrap leading-none">
                <span className="hidden xl:inline">VIKING WAR COUNCIL</span>
                <span className="xl:hidden">VWC</span>
              </span>
              <span className="inline-block px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold bg-red-700 text-red-100 rounded tracking-wider uppercase whitespace-nowrap shrink-0 leading-none">
                NORTHERN FURY
              </span>
            </span>
          </h1>

          {/* Compact Mobile Stats Badge (Visible on small screens) */}
          <div className="flex md:hidden items-center gap-1.5 px-2 py-0.5 bg-neutral-800/90 rounded border border-neutral-700/80 text-[11px] font-bold shrink-0">
            <span className="flex items-center gap-0.5 text-sky-300">
              <Trophy className="w-3 h-3 text-sky-400" />
              <span>{valor}</span>
            </span>
            <span className="text-neutral-500">|</span>
            <span className="flex items-center gap-0.5 text-amber-300">
              <Coins className="w-3 h-3 text-amber-400" />
              <span>{silver}</span>
            </span>
          </div>
        </div>

        {/* Center: Clan, Valor Points & Silver Robux Counter (Desktop) */}
        <div className="hidden md:flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-neutral-800/90 rounded border border-neutral-700">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-neutral-300 font-medium text-xs">{clan}</span>
            <span className="text-[10px] font-bold px-1 bg-amber-500/20 text-amber-300 rounded">
              Lv.{level}
            </span>
          </div>

          {/* Valor Points Honor Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-neutral-800 rounded-full border border-sky-500/40 shadow-inner">
            <Trophy className="w-4 h-4 text-sky-400 animate-pulse" />
            <span className="font-extrabold text-sky-300 tabular-nums text-xs sm:text-sm">
              {valor.toLocaleString()}
            </span>
            <span className="text-[10px] text-sky-200/70 font-semibold uppercase">Valor</span>
          </div>

          {/* Silver Coins / Robux Style Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-neutral-800 rounded-full border border-amber-500/40 shadow-inner">
            <Coins className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="font-extrabold text-amber-300 tabular-nums text-xs sm:text-sm">
              {silver.toLocaleString()}
            </span>
            <span className="text-[10px] text-amber-200/70 font-semibold uppercase">Silver</span>
          </div>
        </div>

        {/* Right Action Icons: War Council, Armory, and Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Quick 1-Click Tutorial Button (Chop, Duck & Sail) */}
          {onStartTutorial && (
            <button
              onClick={onStartTutorial}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-lg bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-neutral-950 font-black text-xs shadow-md shadow-amber-400/25 transition cursor-pointer shrink-0 border border-amber-200 animate-pulse active:scale-95"
              title="Launch Tutorial: Learn to Equip Axe [1], Chop Timber, Duck & Deflect, Board Drakkar"
            >
              <Zap className="w-3.5 h-3.5 fill-current shrink-0 text-amber-950" />
              <span className="text-[11px] sm:text-xs font-black">⚡ Tutorial</span>
            </button>
          )}

          {/* War Council / Battles & Siege Map Button */}
          <button
            onClick={onToggleLandingPage}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 sm:py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
              showLandingPage
                ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-md ring-1 ring-amber-400'
                : 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-extrabold shadow'
            }`}
            title="War Council: Choose Battles or Board Drakkar Warship"
          >
            <Swords className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] sm:text-xs">War Council</span>
          </button>

          {/* 1-Click Close All Windows / Restore HUD Toggle (Always visible while playing) */}
          {onCloseAllWindows && (
            <button
              onClick={() => {
                if (allWindowsClosed && onRestoreHud) {
                  onRestoreHud();
                } else {
                  onCloseAllWindows();
                }
                setShowMobileMenu(false);
              }}
              className={`flex items-center gap-1 px-2 py-1.5 sm:py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer border ${
                allWindowsClosed
                  ? 'bg-emerald-950/90 hover:bg-emerald-900 text-emerald-300 border-emerald-500/60'
                  : 'bg-neutral-800 hover:bg-red-950/90 text-neutral-200 hover:text-red-200 border-neutral-600 hover:border-red-500/60'
              }`}
              title={
                allWindowsClosed
                  ? 'Restore Gameplay Windows & HUD [F10]'
                  : 'Close All Open Windows & Floating Panels [F10]'
              }
            >
              {allWindowsClosed ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs whitespace-nowrap">Show HUD</span>
                </>
              ) : (
                <>
                  <X className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs whitespace-nowrap">Close All</span>
                </>
              )}
            </button>
          )}

          {/* 1. Elder Futhark Runic Forge Button */}
          {onOpenRuneForge && (
            <button
              onClick={onOpenRuneForge}
              className="hidden lg:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-sky-300 border border-sky-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Elder Futhark Rune Forge: Enchant Weapons with Thunder, Frost & Sunfire"
            >
              <Zap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Rune Forge</span>
            </button>
          )}

          {/* 2. Shield Crest & Heraldry Button */}
          {onOpenShieldHeraldry && (
            <button
              onClick={onOpenShieldHeraldry}
              className="hidden lg:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Custom Clan Shield Crest & Heraldry Studio"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Shield Crest</span>
            </button>
          )}

          {/* 3. Cinematic Photo Mode Button */}
          {onOpenPhotoMode && (
            <button
              onClick={onOpenPhotoMode}
              className="hidden md:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Cinematic Photo Mode [F2]: Free-Cam, FOV & 4K Wallpaper Export"
            >
              <Camera className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Photo [F2]</span>
            </button>
          )}

          {/* 4. Skaldic Mead-Hall Jukebox Button */}
          {onOpenJukebox && (
            <button
              onClick={onOpenJukebox}
              className="hidden md:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-purple-300 border border-purple-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Skaldic Mead-Hall Jukebox: War Drums & Ambient Soundscapes"
            >
              <Music className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Jukebox</span>
            </button>
          )}

          {/* 5. Sunstone Compass Day/Night Celestial Button */}
          {onToggleSunstone && (
            <button
              onClick={onToggleSunstone}
              className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Sunstone Compass: Day/Night Cycle & Aurora Borealis"
            >
              <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Sunstone</span>
            </button>
          )}

          {/* 6. Ragnarök Battle Pass Season 1 */}
          {onOpenBattlePass && (
            <button
              onClick={onOpenBattlePass}
              className="hidden lg:flex items-center gap-1.5 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40 text-xs font-bold transition cursor-pointer shrink-0"
              title="Ragnarök War Council Battle Pass Season 1"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Pass</span>
              <span className="px-1 py-0.2 rounded bg-amber-500/20 text-[10px] text-amber-300 font-mono">
                T{battlePassLevel}
              </span>
            </button>
          )}

          {/* 7. Valhalla VIP Chieftain Button */}
          {onOpenVipChieftain && (
            <button
              onClick={onOpenVipChieftain}
              className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded text-xs font-bold transition cursor-pointer shrink-0 ${
                isVipChieftain
                  ? 'bg-gradient-to-r from-yellow-950 to-amber-950 text-yellow-300 border border-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.3)]'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-yellow-400 border border-yellow-600/40'
              }`}
              title="Valhalla VIP Chieftain Crown & Daily Sunstone Tribute"
            >
              <Crown className={`w-3.5 h-3.5 text-yellow-400 shrink-0 ${canClaimVipTribute ? 'animate-bounce' : ''}`} />
              <span>VIP</span>
              {canClaimVipTribute && (
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
              )}
            </button>
          )}

          {/* 8. Support-a-Creator Button */}
          {onOpenSupportCreator && (
            <button
              onClick={onOpenSupportCreator}
              className="hidden xl:flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-red-300 border border-red-500/40 text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap"
              title="Support a Streamer / Creator & Get 10% Store Discount"
            >
              <Heart className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>Creator</span>
            </button>
          )}

          {/* 9. Official Katfjord Discord Community Button */}
          <a
            href={discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onJoinDiscord?.()}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-950/90 hover:bg-indigo-900 text-indigo-200 border border-indigo-500/60 text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap"
            title={
              hasClaimedDiscordReward
                ? 'Join Official Katfjord Discord Community'
                : 'Join Official Katfjord Discord & Claim +300 Free Silver'
            }
          >
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Discord</span>
            {!hasClaimedDiscordReward && (
              <span className="text-[10px] font-mono text-amber-300">+300</span>
            )}
          </a>

          {/* Mobile Quick Menu Hamburger Button (Always visible on mobile < md right next to War Council) */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className={`md:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold text-xs shadow-md transition shrink-0 cursor-pointer ${
              showMobileMenu
                ? 'bg-amber-500 text-neutral-950 ring-2 ring-amber-300'
                : 'bg-amber-600 hover:bg-amber-500 text-white border border-amber-400/80 shadow-[0_0_12px_rgba(245,158,11,0.5)]'
            }`}
            title="Open Full Viking Game Menu"
            aria-label="Toggle Mobile Menu"
          >
            {showMobileMenu ? <X className="w-4 h-4 shrink-0" /> : <Menu className="w-4 h-4 shrink-0" />}
            <span className="text-[11px] font-black uppercase tracking-wider">MENU</span>
          </button>

          {/* Live Multiplayer Realms, Co-Op Boss & PvP Button (Desktop) */}
          {onToggleMultiplayer && (
            <button
              onClick={onToggleMultiplayer}
              className={`hidden md:flex items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showMultiplayer
                  ? 'bg-emerald-500 text-neutral-950 shadow-md ring-1 ring-emerald-300'
                  : 'bg-emerald-950/90 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/60 shadow-sm'
              }`}
              title="Live Multiplayer Realms, Co-Op World Boss Raid & Holmgang PvP [P]"
            >
              <Radio
                className={`w-3.5 h-3.5 shrink-0 ${
                  showMultiplayer
                    ? 'text-neutral-950'
                    : isMultiplayerConnected
                    ? 'text-emerald-400 animate-pulse'
                    : 'text-amber-400'
                }`}
              />
              <span>Multiplayer</span>
              <span className="font-mono text-[10px]">({onlinePlayerCount})</span>
            </button>
          )}

          {/* Young Viking Forager Meadow Realm Button (Desktop) */}
          {onToggleYoungVikingRealm && (
            <button
              onClick={onToggleYoungVikingRealm}
              className={`hidden md:flex items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showYoungVikingRealm
                  ? 'bg-emerald-500 text-neutral-950 shadow-md ring-1 ring-emerald-300'
                  : 'bg-emerald-950/85 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/60'
              }`}
              title="Young Viking Wanderer & Forager Meadow Realm [Y]"
            >
              <TreePine className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Young Viking</span>
              <span className="hidden xl:inline text-[9px] text-emerald-200 font-mono">[Y]</span>
            </button>
          )}

          {/* Features, What's New & Controls Guide Button [?] (Desktop) */}
          {onToggleHowToPlay && (
            <button
              onClick={onToggleHowToPlay}
              className={`hidden md:flex items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showHowToPlay
                  ? 'bg-amber-400 text-neutral-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-amber-950/85 hover:bg-amber-900 text-amber-300 border border-amber-500/60'
              }`}
              title="Where to Find All Features, What's New & Controls Guide [?]"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Features &amp; Guide</span>
              <span className="hidden xl:inline text-[9px] text-amber-200 font-mono">[?]</span>
            </button>
          )}

          {/* Drakkar Longship Onboarding Showcase & Pier Tour Button (Desktop) */}
          {onToggleDrakkarTour && (
            <button
              onClick={onToggleDrakkarTour}
              className={`hidden md:flex items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showDrakkarTour
                  ? 'bg-sky-500 text-neutral-950 shadow-md ring-1 ring-sky-300'
                  : 'bg-sky-950/85 hover:bg-sky-900 text-sky-300 border border-sky-500/60'
              }`}
              title="Drakkar Longship Showcase & Pier Tour [N]"
            >
              <Ship className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Drakkar Pier</span>
              <span className="hidden xl:inline text-[9px] text-sky-200 font-mono">[N]</span>
            </button>
          )}

          {/* Armory Button (Desktop & Tablet) */}
          {onToggleArmory && (
            <button
              onClick={onToggleArmory}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showArmory
                  ? 'bg-amber-600 text-white shadow-md ring-1 ring-amber-400'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40'
              }`}
              title="Armory & Naval Vessels: Customize Drakkar Longship, Shields, Weapons (H)"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Armory</span>
              <span className="hidden xl:inline text-[9px] text-neutral-400 font-mono">[H]</span>
            </button>
          )}

          {/* VIP Passes, PayPal £ Store, Saga Pass & Rune Wheel Button (Desktop & Tablet) */}
          {onToggleGamepasses && (
            <button
              onClick={onToggleGamepasses}
              className={`hidden md:flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showGamepasses
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-neutral-950 shadow-md ring-1 ring-amber-300'
                  : 'bg-gradient-to-r from-amber-950/90 to-yellow-950/80 hover:from-amber-900 hover:to-yellow-900 text-amber-300 border border-amber-500/60 shadow-sm'
              }`}
              title="PayPal £ Royal Mint, VIP Gamepasses, Saga Pass & Daily Prize Wheel"
            >
              <CreditCard className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-extrabold tracking-wide">PayPal £ Store</span>
            </button>
          )}

          {/* 3D Pets & Mounts Button (Desktop & Tablet) */}
          {onTogglePets && (
            <button
              onClick={onTogglePets}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showPets
                  ? 'bg-sky-500 text-neutral-950 shadow-md'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-sky-300 border border-sky-500/40'
              }`}
              title="3D Companion Pets, Egg Hatcher & War Mounts [G]"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden lg:inline">Pets</span>
            </button>
          )}

          {/* Pet Trading Post & Barter Hall Button */}
          {onTogglePetTrading && (
            <button
              onClick={onTogglePetTrading}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showPetTrading
                  ? 'bg-amber-500 text-neutral-950 shadow-md ring-1 ring-amber-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40'
              }`}
              title="Katfjord Pet Trading Post & Player Barter Hall"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Pet Trade</span>
            </button>
          )}

          {/* Official Game Screenshots & Upload Kit */}
          {onToggleScreenshots && (
            <button
              onClick={onToggleScreenshots}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showScreenshots
                  ? 'bg-emerald-500 text-neutral-950 shadow-md ring-1 ring-emerald-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-emerald-500/40'
              }`}
              title="Official Screenshots & Press Kit (Download 5 Full HD Images)"
            >
              <Camera className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline">Screenshots</span>
            </button>
          )}

          {/* YouTube Video Studio & Trailer Creator */}
          {onToggleYouTubeStudio && (
            <button
              onClick={onToggleYouTubeStudio}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showYouTubeStudio
                  ? 'bg-red-600 text-white shadow-md ring-1 ring-red-400'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-red-400 border border-red-500/40'
              }`}
              title="YouTube Video Studio (Record 1080p Trailers & Gameplay, Thumbnails & SEO)"
            >
              <Video className="w-3.5 h-3.5 text-red-500" />
              <span className="hidden xl:inline">YouTube Studio</span>
            </button>
          )}

          {/* Multi-Crew Drakkar Warship Station HUD */}
          {onToggleDrakkarCrew && (
            <button
              onClick={onToggleDrakkarCrew}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showDrakkarCrew
                  ? 'bg-amber-500 text-neutral-950 shadow-md ring-1 ring-amber-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40'
              }`}
              title="Drakkar Multi-Crew Warship Stations & Rhythm Rowing [K]"
            >
              <Ship className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Crew Ship</span>
            </button>
          )}

          {/* Pet Runic Fusion & Breeding Altar */}
          {onTogglePetFusion && (
            <button
              onClick={onTogglePetFusion}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showPetFusion
                  ? 'bg-purple-600 text-white shadow-md ring-1 ring-purple-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-purple-300 border border-purple-500/40'
              }`}
              title="Pet Runic Fusion & Ancient Breeding Altar [F5]"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden xl:inline">Pet Fusion</span>
            </button>
          )}

          {/* Modular Clan Fortress Builder */}
          {onToggleModularFortress && (
            <button
              onClick={onToggleModularFortress}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showModularFortress
                  ? 'bg-emerald-600 text-white shadow-md ring-1 ring-emerald-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-emerald-500/40'
              }`}
              title="Modular Clan Fortress Building & Defenses [F6]"
            >
              <Hammer className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline">Fortress</span>
            </button>
          )}

          {/* Mead Hall Skald Rhythm Mini-Game */}
          {onToggleSkaldRhythm && (
            <button
              onClick={onToggleSkaldRhythm}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showSkaldRhythm
                  ? 'bg-amber-400 text-neutral-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/40'
              }`}
              title="Katfjord Mead Hall Skald Rhythm Recital [F7]"
            >
              <Music className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Skald Melodies</span>
            </button>
          )}

          {/* 1-Click Friend Rally Invite Link */}
          {onToggleFriendRally && (
            <button
              onClick={onToggleFriendRally}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showFriendRally
                  ? 'bg-sky-500 text-neutral-950 shadow-md ring-1 ring-sky-300'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-sky-300 border border-sky-500/40'
              }`}
              title="Instant 1-Click Crew Rally & Friend Invite Link"
            >
              <Share2 className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden xl:inline">Rally Friends</span>
            </button>
          )}

          {/* Village Tycoon & Sky Obby Button (Desktop & Tablet) */}
          {onToggleTycoon && (
            <button
              onClick={onToggleTycoon}
              className={`hidden md:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showTycoon
                  ? 'bg-emerald-500 text-neutral-950 shadow-md'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-emerald-500/40'
              }`}
              title="Katfjord Village Tycoon & Valhalla Sky Obby"
            >
              <Hammer className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline">Tycoon & Obby</span>
            </button>
          )}

          {/* Clan, Territory & Trading Post Button */}
          {onToggleClanHub && (
            <button
              onClick={onToggleClanHub}
              className={`hidden sm:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showClanHub
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700'
              }`}
              title="Clan Stronghold, Player Trading & Achievement Badges"
            >
              <Flag className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Clan & Trade</span>
            </button>
          )}

          {/* Fjord Fishing Mini-Game Button */}
          {onToggleFishing && (
            <button
              onClick={onToggleFishing}
              className={`hidden lg:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showFishing
                  ? 'bg-sky-500 text-neutral-950 shadow-md ring-1 ring-sky-300'
                  : 'bg-sky-950/80 hover:bg-sky-900 text-sky-300 border border-sky-500/50'
              }`}
              title="Katfjord Fishing & Catch Log [K]"
            >
              <Fish className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden xl:inline">Fishing</span>
              <span className="hidden xl:inline text-[9px] text-sky-200 font-mono">[K]</span>
            </button>
          )}

          {/* Viking Archery Range Button */}
          {onToggleArchery && (
            <button
              onClick={onToggleArchery}
              className={`hidden lg:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showArchery
                  ? 'bg-amber-500 text-neutral-950 shadow-md ring-1 ring-amber-300'
                  : 'bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-500/50'
              }`}
              title="Norse Archery Range & Quiver [O]"
            >
              <Target className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xl:inline">Archery</span>
              <span className="hidden xl:inline text-[9px] text-amber-200 font-mono">[O]</span>
            </button>
          )}

          {/* Fortress Base Construction Button */}
          {onToggleBuilding && (
            <button
              onClick={onToggleBuilding}
              className={`hidden lg:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showBuilding
                  ? 'bg-emerald-500 text-neutral-950 shadow-md ring-1 ring-emerald-300'
                  : 'bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/50'
              }`}
              title="Katfjord Fortress Building & Raid Defense [U]"
            >
              <Hammer className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline">Build</span>
              <span className="hidden xl:inline text-[9px] text-emerald-200 font-mono">[U]</span>
            </button>
          )}

          {/* Clan Territory Wars GvG Button */}
          {onToggleConquest && (
            <button
              onClick={onToggleConquest}
              className={`hidden xl:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer ${
                showConquest
                  ? 'bg-red-500 text-white shadow-md ring-1 ring-red-300'
                  : 'bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-500/50'
              }`}
              title="Clan Territory Conquest Battlefields [J]"
            >
              <Flag className="w-3.5 h-3.5 text-red-400" />
              <span>Conquest</span>
              <span className="text-[9px] text-red-200 font-mono">[J]</span>
            </button>
          )}

          {/* Draugr Crypt Barrow Dungeon Button */}
          {onEnterCrypt && (
            <button
              onClick={onEnterCrypt}
              className="hidden xl:flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded transition text-xs font-bold shrink-0 cursor-pointer bg-neutral-900 hover:bg-neutral-800 text-emerald-300 border border-emerald-500/40"
              title="Ancient Draugr Crypt Tomb [C]"
            >
              <Skull className="w-3.5 h-3.5 text-emerald-400" />
              <span>Crypt</span>
              <span className="text-[9px] text-emerald-200 font-mono">[C]</span>
            </button>
          )}

          {/* Desktop-only action buttons */}
          <div className="hidden md:flex items-center gap-1 sm:gap-1.5">
            {/* Dynamic Weather System Toggle */}
            <button
              onClick={onToggleWeather}
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded transition text-xs font-semibold shrink-0 cursor-pointer ${
                currentWeather === 'sunny'
                  ? 'bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-500/50 shadow-sm'
                  : currentWeather === 'foggy'
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-500/50 shadow-sm'
                  : currentWeather === 'snowy'
                  ? 'bg-blue-950/80 hover:bg-blue-900 text-cyan-200 border border-cyan-400/50 shadow-sm'
                  : 'bg-yellow-950/90 hover:bg-yellow-900 text-yellow-300 border border-yellow-500/60 shadow-sm'
              }`}
              title="Dynamic Weather System (V)"
            >
              {currentWeather === 'sunny' && <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
              {currentWeather === 'foggy' && <CloudFog className="w-3.5 h-3.5 text-slate-300 shrink-0" />}
              {currentWeather === 'snowy' && <Snowflake className="w-3.5 h-3.5 text-cyan-300 shrink-0 animate-pulse" />}
              {currentWeather === 'stormy' && <Zap className="w-3.5 h-3.5 text-yellow-400 shrink-0 animate-pulse" />}
              <span className="capitalize font-medium">
                {currentWeather === 'stormy' ? 'Storm' : currentWeather}
              </span>
              <span className="hidden xl:inline text-[9px] text-neutral-400 font-mono">[V]</span>
            </button>

            <button
              onClick={onToggleQuests}
              className={`flex items-center gap-1 px-2 py-1 rounded transition text-xs font-semibold ${
                showQuests
                  ? 'bg-amber-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
              }`}
              title="Quests & Trials (Q)"
            >
              <Scroll className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Quests</span>
            </button>

            <button
              onClick={onToggleCustomizer}
              className={`flex items-center gap-1 px-2 py-1 rounded transition text-xs font-semibold ${
                showCustomizer
                  ? 'bg-amber-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
              }`}
              title="Avatar & Skins"
            >
              <Shirt className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Avatar</span>
            </button>

            <button
              onClick={onToggleEmotes}
              className={`p-1.5 rounded transition ${
                showEmotes
                  ? 'bg-amber-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
              }`}
              title="Emotes (B)"
            >
              <Smile className="w-4 h-4" />
            </button>

            <button
              onClick={onToggleLeaderboard}
              className={`p-1.5 rounded transition ${
                showLeaderboard
                  ? 'bg-neutral-700 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
              }`}
              title="Room Warriors Leaderboard (Tab)"
            >
              <Users className="w-4 h-4" />
            </button>

            {onToggleGlobalCloudLeaderboard && (
              <button
                onClick={onToggleGlobalCloudLeaderboard}
                className={`p-1.5 rounded transition flex items-center gap-1 ${
                  showGlobalCloudLeaderboard
                    ? 'bg-amber-600 text-neutral-950 font-bold'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/30'
                }`}
                title="Global Cloud Hall of Chieftains (Firestore Live Sync)"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                <Cloud className="w-3 h-3 text-emerald-400 -ml-0.5" />
              </button>
            )}

            {onToggleStudioPortal && (
              <button
                onClick={onToggleStudioPortal}
                className={`p-1.5 rounded transition flex items-center gap-1 ${
                  showStudioPortal
                    ? 'bg-amber-500 text-black font-extrabold'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-amber-500/30'
                }`}
                title="VWC Studio Portal & 3D Codex (PWA / Press Kit / Clan Bulletins)"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span className="hidden xl:inline text-[10px] font-bold">Studio Hub</span>
              </button>
            )}

            <button
              onClick={onToggleMute}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-200 transition"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-green-400" />}
            </button>

            <button
              onClick={onResetCharacter}
              className="px-2 py-1 bg-red-950/70 hover:bg-red-900 border border-red-800/80 rounded text-[11px] font-bold text-red-200 transition"
              title="Respawn at Katfjord Hall"
            >
              Respawn
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-200 transition"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Quick Menu Popover (Screens < md) */}
      {showMobileMenu && (
        <div className="md:hidden fixed top-12 right-2 z-50 w-72 max-h-[82vh] overflow-y-auto bg-neutral-950/95 backdrop-blur-xl border border-neutral-700/80 rounded-2xl shadow-2xl p-3 flex flex-col gap-2.5 animate-in fade-in slide-in-from-top-2 duration-150 text-white select-none">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-800 px-1">
            <span className="font-['Cinzel',serif] text-xs font-bold text-amber-400 uppercase tracking-wider">
              Katfjord Viking Menu
            </span>
            <span className="text-[10px] text-neutral-400">Clan: {clan} (Lv.{level})</span>
          </div>

          {/* PRIMARY FEATURED MOBILE REALMS & GUIDES (Top Priority) */}
          <div className="flex flex-col gap-1.5 pb-2 border-b border-neutral-800">
            {/* Live Multiplayer Hub */}
            {onToggleMultiplayer && (
              <button
                onClick={() => {
                  onToggleMultiplayer();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/50 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                    <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                      <span>Multiplayer Hub [P]</span>
                    </div>
                    <div className="text-[10px] text-neutral-400">Co-Op Boss, Naval &amp; PvP</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-[10px]">
                  {onlinePlayerCount} Online
                </span>
              </button>
            )}

            {/* Young Viking Forager Meadow Realm */}
            {onToggleYoungVikingRealm && (
              <button
                onClick={() => {
                  onToggleYoungVikingRealm();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-emerald-950/70 hover:bg-emerald-900 border border-teal-500/40 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/20 border border-teal-400/30 flex items-center justify-center">
                    <TreePine className="w-4 h-4 text-teal-300" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-teal-200">Young Viking Meadow [Y]</div>
                    <div className="text-[10px] text-neutral-400">Peaceful Foraging &amp; Campfire</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wide">Enter</span>
              </button>
            )}

            {/* Features & Controls Guide */}
            {onToggleHowToPlay && (
              <button
                onClick={() => {
                  onToggleHowToPlay();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-amber-950/70 hover:bg-amber-900 border border-amber-500/50 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-300">All Features &amp; Guide [?]</div>
                    <div className="text-[10px] text-neutral-400">Armada, Realms, Controls &amp; Modes</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide">View</span>
              </button>
            )}

            {/* Drakkar Longship Onboarding & Pier Tour */}
            {onToggleDrakkarTour && (
              <button
                onClick={() => {
                  onToggleDrakkarTour();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-sky-950/70 hover:bg-sky-900 border border-sky-500/50 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                    <Ship className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-sky-300">Drakkar Pier Tour [N]</div>
                    <div className="text-[10px] text-neutral-400">Warship Showcase &amp; Sails</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wide">Tour</span>
              </button>
            )}

            {/* First-Time User Tutorial (Chop & Duck) */}
            {onStartTutorial && (
              <button
                onClick={() => {
                  onStartTutorial();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-gradient-to-r from-amber-950/80 to-amber-900/60 hover:from-amber-900/90 hover:to-amber-800/80 border-2 border-amber-400/80 rounded-xl text-left transition cursor-pointer shadow-md"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-400 text-neutral-950 flex items-center justify-center font-black">
                    <Zap className="w-4 h-4 fill-current" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-amber-300">⚡ Chieftain's Tutorial</div>
                    <div className="text-[10px] text-neutral-300">Learn to Chop Trees, Duck &amp; Block</div>
                  </div>
                </div>
                <span className="text-[10px] font-black bg-amber-400 text-neutral-950 px-2 py-0.5 rounded uppercase tracking-wide">
                  Start
                </span>
              </button>
            )}

            {/* War Council & Battles */}
            <button
              onClick={() => {
                onToggleLandingPage();
                setShowMobileMenu(false);
              }}
              className="w-full flex items-center justify-between p-2.5 bg-gradient-to-r from-red-950/60 to-amber-950/60 hover:from-red-900/80 hover:to-amber-900/80 border border-red-500/40 rounded-xl text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-red-500/20 border border-red-400/30 flex items-center justify-center">
                  <Swords className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">War Council &amp; Siege Battles</div>
                  <div className="text-[10px] text-neutral-400">Campaigns, Naval Siege &amp; Outposts</div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wide">Play</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {/* Rune Forge Mobile Button */}
            {onOpenRuneForge && (
              <button
                onClick={() => {
                  onOpenRuneForge();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-sky-500/40 text-left text-xs font-bold text-sky-300 cursor-pointer"
              >
                <Zap className="w-4 h-4 text-sky-400 shrink-0" />
                <span>⚡ Rune Forge</span>
              </button>
            )}

            {/* Shield Crest Mobile Button */}
            {onOpenShieldHeraldry && (
              <button
                onClick={() => {
                  onOpenShieldHeraldry();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-amber-500/40 text-left text-xs font-bold text-amber-300 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                <span>🛡️ Shield Crest</span>
              </button>
            )}

            {/* Photo Mode Mobile Button */}
            {onOpenPhotoMode && (
              <button
                onClick={() => {
                  onOpenPhotoMode();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-emerald-500/40 text-left text-xs font-bold text-emerald-300 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>📸 Photo Mode</span>
              </button>
            )}

            {/* Jukebox Mobile Button */}
            {onOpenJukebox && (
              <button
                onClick={() => {
                  onOpenJukebox();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-purple-500/40 text-left text-xs font-bold text-purple-300 cursor-pointer"
              >
                <Music className="w-4 h-4 text-purple-400 shrink-0" />
                <span>🎶 Skald Jukebox</span>
              </button>
            )}

            {/* Sunstone Mobile Button */}
            {onToggleSunstone && (
              <button
                onClick={() => {
                  onToggleSunstone();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-amber-500/40 text-left text-xs font-bold text-amber-300 cursor-pointer"
              >
                <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                <span>☀️ Sunstone Time</span>
              </button>
            )}

            {/* Battle Pass Mobile Button */}
            {onOpenBattlePass && (
              <button
                onClick={() => {
                  onOpenBattlePass();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-amber-500/40 text-left text-xs font-bold text-amber-300 cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                <span>🏆 Battle Pass (T{battlePassLevel})</span>
              </button>
            )}

            {/* VIP Chieftain Mobile Button */}
            {onOpenVipChieftain && (
              <button
                onClick={() => {
                  onOpenVipChieftain();
                  setShowMobileMenu(false);
                }}
                className={`flex items-center gap-2 p-2 rounded-xl text-left text-xs font-bold cursor-pointer border ${
                  isVipChieftain
                    ? 'bg-yellow-950/40 border-yellow-500 text-yellow-300'
                    : 'bg-neutral-900/90 hover:bg-neutral-800 border-yellow-600/40 text-yellow-400'
                }`}
              >
                <Crown className={`w-4 h-4 text-yellow-400 shrink-0 ${canClaimVipTribute ? 'animate-bounce' : ''}`} />
                <span>👑 Valhalla VIP {canClaimVipTribute ? '(Claim!)' : ''}</span>
              </button>
            )}

            {/* Support-a-Creator Mobile Button */}
            {onOpenSupportCreator && (
              <button
                onClick={() => {
                  onOpenSupportCreator();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-red-500/40 text-left text-xs font-bold text-red-300 cursor-pointer"
              >
                <Heart className="w-4 h-4 text-red-400 shrink-0" />
                <span>Creator Code</span>
              </button>
            )}

            {/* Official Discord Mobile Link */}
            <a
              href={discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onJoinDiscord?.();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-indigo-950/90 hover:bg-indigo-900 rounded-xl border border-indigo-500/50 text-left text-xs font-bold text-indigo-200 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>{hasClaimedDiscordReward ? 'Official Discord' : 'Discord (+300 🪙)'}</span>
            </a>

            {/* Armory Button */}
            {onToggleArmory && (
              <button
                onClick={() => {
                  onToggleArmory();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium cursor-pointer"
              >
                <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Armory &amp; Ships</span>
              </button>
            )}
            {onToggleGamepasses && (
              <button
                onClick={() => {
                  onToggleGamepasses();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-gradient-to-r from-amber-950/80 to-yellow-950/80 hover:bg-neutral-800 rounded-xl border border-amber-500/50 text-left text-xs font-bold text-amber-200 cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
                <span>PayPal £ Royal Mint & Passes</span>
              </button>
            )}

            {onTogglePets && (
              <button
                onClick={() => {
                  onTogglePets();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
              >
                <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Pets & Mounts</span>
              </button>
            )}

            {onTogglePetTrading && (
              <button
                onClick={() => {
                  onTogglePetTrading();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-amber-950/70 hover:bg-amber-900 rounded-xl border border-amber-500/40 text-left text-xs font-medium text-amber-200"
              >
                <ArrowLeftRight className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Pet Trade Post</span>
              </button>
            )}

            {onToggleScreenshots && (
              <button
                onClick={() => {
                  onToggleScreenshots();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-emerald-950/70 hover:bg-emerald-900 rounded-xl border border-emerald-500/40 text-left text-xs font-medium text-emerald-200"
              >
                <Camera className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Screenshots (5)</span>
              </button>
            )}

            {onToggleYouTubeStudio && (
              <button
                onClick={() => {
                  onToggleYouTubeStudio();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-red-950/70 hover:bg-red-900 rounded-xl border border-red-500/40 text-left text-xs font-medium text-red-200"
              >
                <Video className="w-4 h-4 text-red-500 shrink-0" />
                <span>YouTube Studio</span>
              </button>
            )}

            {onToggleDrakkarCrew && (
              <button
                onClick={() => {
                  onToggleDrakkarCrew();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-amber-950/70 hover:bg-amber-900 rounded-xl border border-amber-500/40 text-left text-xs font-medium text-amber-200"
              >
                <Ship className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Multi-Crew Drakkar</span>
              </button>
            )}

            {onTogglePetFusion && (
              <button
                onClick={() => {
                  onTogglePetFusion();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-purple-950/70 hover:bg-purple-900 rounded-xl border border-purple-500/40 text-left text-xs font-medium text-purple-200"
              >
                <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Pet Runic Fusion</span>
              </button>
            )}

            {onToggleStudioPortal && (
              <button
                onClick={() => {
                  onToggleStudioPortal();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2.5 bg-gradient-to-r from-amber-500/20 to-amber-600/30 hover:bg-amber-500/30 rounded-xl border border-amber-500/60 text-left text-xs font-bold text-amber-300"
              >
                <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                <span>🏛️ Studio Hub &amp; 3D Codex</span>
              </button>
            )}

            {onToggleModularFortress && (
              <button
                onClick={() => {
                  onToggleModularFortress();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-emerald-950/70 hover:bg-emerald-900 rounded-xl border border-emerald-500/40 text-left text-xs font-medium text-emerald-200"
              >
                <Hammer className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Modular Fortress</span>
              </button>
            )}

            {onToggleSkaldRhythm && (
              <button
                onClick={() => {
                  onToggleSkaldRhythm();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-amber-950/70 hover:bg-amber-900 rounded-xl border border-amber-500/40 text-left text-xs font-medium text-amber-200"
              >
                <Music className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Skald Melodies</span>
              </button>
            )}

            {onToggleFriendRally && (
              <button
                onClick={() => {
                  onToggleFriendRally();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-sky-950/70 hover:bg-sky-900 rounded-xl border border-sky-500/40 text-left text-xs font-medium text-sky-200"
              >
                <Share2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Rally Friends</span>
              </button>
            )}

            {onToggleRagnarokEclipse && (
              <button
                onClick={() => {
                  onToggleRagnarokEclipse();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-red-950/80 hover:bg-red-900 rounded-xl border border-red-500/50 text-left text-xs font-medium text-red-200"
              >
                <Moon className="w-4 h-4 text-red-400 shrink-0" />
                <span>Ragnarök Eclipse</span>
              </button>
            )}

            {onToggleTycoon && (
              <button
                onClick={() => {
                  onToggleTycoon();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
              >
                <Hammer className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Tycoon & Obby</span>
              </button>
            )}

            {onToggleClanHub && (
              <button
                onClick={() => {
                  onToggleClanHub();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
              >
                <Flag className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Clan & Trade</span>
              </button>
            )}

            {onToggleFishing && (
              <button
                onClick={() => {
                  onToggleFishing();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-sky-950/70 hover:bg-sky-900 rounded-xl border border-sky-500/40 text-left text-xs font-medium text-sky-200"
              >
                <Fish className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Fjord Fishing</span>
              </button>
            )}

            {onToggleArchery && (
              <button
                onClick={() => {
                  onToggleArchery();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-amber-950/70 hover:bg-amber-900 rounded-xl border border-amber-500/40 text-left text-xs font-medium text-amber-200"
              >
                <Target className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Archery Range</span>
              </button>
            )}

            {onToggleBuilding && (
              <button
                onClick={() => {
                  onToggleBuilding();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-emerald-950/70 hover:bg-emerald-900 rounded-xl border border-emerald-500/40 text-left text-xs font-medium text-emerald-200"
              >
                <Hammer className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Fortress Build</span>
              </button>
            )}

            {onToggleConquest && (
              <button
                onClick={() => {
                  onToggleConquest();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-red-950/70 hover:bg-red-900 rounded-xl border border-red-500/40 text-left text-xs font-medium text-red-200"
              >
                <Flag className="w-4 h-4 text-red-400 shrink-0" />
                <span>Clan Conquest</span>
              </button>
            )}

            {onEnterCrypt && (
              <button
                onClick={() => {
                  onEnterCrypt();
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-2 p-2 bg-neutral-900 hover:bg-neutral-800 rounded-xl border border-emerald-500/40 text-left text-xs font-medium text-emerald-300"
              >
                <Skull className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Draugr Crypt</span>
              </button>
            )}

            {/* Weather Toggle */}
            <button
              onClick={() => {
                onToggleWeather();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              {currentWeather === 'sunny' && <Sun className="w-4 h-4 text-amber-400 shrink-0" />}
              {currentWeather === 'foggy' && <CloudFog className="w-4 h-4 text-slate-300 shrink-0" />}
              {currentWeather === 'snowy' && <Snowflake className="w-4 h-4 text-cyan-300 shrink-0" />}
              {currentWeather === 'stormy' && <Zap className="w-4 h-4 text-yellow-400 shrink-0 animate-pulse" />}
              <span className="capitalize">{currentWeather === 'stormy' ? 'Storm Sea' : currentWeather}</span>
            </button>

            {/* Quests Button */}
            <button
              onClick={() => {
                onToggleQuests();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              <Scroll className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Quests</span>
            </button>

            {/* Avatar Skins Button */}
            <button
              onClick={() => {
                onToggleCustomizer();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              <Shirt className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Skins</span>
            </button>

            {/* Emotes Button */}
            <button
              onClick={() => {
                onToggleEmotes();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              <Smile className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Emotes</span>
            </button>

            {/* Leaderboard Button */}
            <button
              onClick={() => {
                onToggleLeaderboard();
                setShowMobileMenu(false);
              }}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              <Users className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Ranks</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={onToggleMute}
              className="flex items-center gap-2 p-2 bg-neutral-900/90 hover:bg-neutral-800 rounded-xl border border-neutral-800 text-left text-xs font-medium"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="text-red-300">Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span className="text-green-300">Mute</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5 pt-1 border-t border-neutral-800">
            {/* Close All Windows / Restore HUD */}
            {onCloseAllWindows && (
              <button
                onClick={() => {
                  if (allWindowsClosed && onRestoreHud) {
                    onRestoreHud();
                  } else {
                    onCloseAllWindows();
                  }
                  setShowMobileMenu(false);
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold text-center flex items-center justify-center gap-1 border cursor-pointer ${
                  allWindowsClosed
                    ? 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-600/60 text-emerald-200'
                    : 'bg-neutral-800 hover:bg-red-950/80 border-neutral-700 text-neutral-200'
                }`}
              >
                {allWindowsClosed ? <Eye className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5 text-red-400" />}
                <span>{allWindowsClosed ? 'Show HUD' : 'Close All'}</span>
              </button>
            )}

            {/* Respawn Button */}
            <button
              onClick={() => {
                onResetCharacter();
                setShowMobileMenu(false);
              }}
              className="flex-1 py-1.5 bg-red-950/80 hover:bg-red-900 border border-red-800/80 rounded-lg text-xs font-bold text-red-200 text-center flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Respawn</span>
            </button>

            {/* Fullscreen Button */}
            <button
              onClick={() => {
                toggleFullscreen();
                setShowMobileMenu(false);
              }}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-neutral-300 border border-neutral-700"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
