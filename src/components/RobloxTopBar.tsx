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
  Compass,
  Calendar,
  LayoutGrid,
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
  onOpenVikingHub?: () => void;
  onOpenBifrost?: () => void;
  onOpenDailyStreak?: () => void;
  canClaimDailyStreak?: boolean;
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
  onOpenVikingHub,
  onOpenBifrost,
  onOpenDailyStreak,
  canClaimDailyStreak = false,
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
      <header className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-3 sm:px-4 py-1.5 sm:py-2 bg-neutral-950/95 border-b border-neutral-800 select-none text-white text-xs sm:text-sm font-sans shadow-lg gap-3">
        {/* Left: Esc Menu Icon & Game Title */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <button
            onClick={onOpenEscMenu}
            className="w-7 h-7 sm:w-8 sm:h-8 bg-neutral-800 rounded-md flex items-center justify-center border border-neutral-700 hover:border-amber-400 cursor-pointer transition shrink-0"
            title="Game Menu (Esc)"
          >
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 bg-white transform -rotate-12 rounded-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-neutral-900 rounded-[1px]" />
            </div>
          </button>

          <h1 className="flex flex-col justify-center shrink-0 whitespace-nowrap m-0 p-0 text-inherit font-normal leading-none">
            <span className="hidden sm:block text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-0.5">
              Storysian Presents
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wide text-amber-400 font-['Cinzel',serif] text-xs sm:text-sm whitespace-nowrap leading-none">
                <span className="hidden xl:inline">Viking War Council: Northern Fury</span>
                <span className="xl:hidden">VWC: Northern Fury</span>
              </span>
            </span>
          </h1>

          {/* Compact Mobile Stats */}
          <div className="flex md:hidden items-center gap-1.5 px-2 py-0.5 bg-neutral-900 rounded border border-neutral-800 text-[11px] font-bold font-mono tabular-nums shrink-0">
            <span className="text-sky-300">{valor} V</span>
            <span className="text-neutral-600">/</span>
            <span className="text-amber-300">{silver} S</span>
          </div>
        </div>

        {/* Center: Clan, Valor & Silver Counters (Desktop) */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-neutral-900 rounded-md border border-neutral-800 text-xs">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-neutral-200 font-medium">{clan}</span>
            <span className="text-neutral-500">·</span>
            <span className="text-amber-300 font-mono tabular-nums font-bold">Lv.{level}</span>
          </div>

          <div className="flex items-center gap-3 px-3 py-1 bg-neutral-900 rounded-md border border-neutral-800 font-mono tabular-nums text-xs">
            <span className="flex items-center gap-1 text-sky-300 font-bold">
              <Trophy className="w-3.5 h-3.5 text-sky-400" />
              <span>{valor.toLocaleString()}</span>
              <span className="text-[10px] text-neutral-400 font-sans">Valor</span>
            </span>
            <span className="text-neutral-700">|</span>
            <span className="flex items-center gap-1 text-amber-300 font-bold">
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span>{silver.toLocaleString()}</span>
              <span className="text-[10px] text-neutral-400 font-sans">Silver</span>
            </span>
          </div>
        </div>

        {/* Right: Clean Primary Controls + Unified Viking Hub */}
        <div className="flex items-center gap-1.5 shrink-0">
          {onStartTutorial && (
            <button
              onClick={onStartTutorial}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs transition cursor-pointer whitespace-nowrap shrink-0"
              title="Launch Newcomer Tutorial"
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>Tutorial</span>
            </button>
          )}

          <button
            onClick={onToggleLandingPage}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap transition ${
              showLandingPage
                ? 'bg-red-600 text-white'
                : 'bg-amber-600 hover:bg-amber-500 text-neutral-950'
            }`}
            title="War Council: Battles & Drakkar Boarding [M]"
          >
            <Swords className="w-3.5 h-3.5 shrink-0" />
            <span>War Council</span>
          </button>

          {onOpenVikingHub && (
            <button
              onClick={onOpenVikingHub}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-amber-500/50 text-amber-300 text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap transition"
              title="Open Katfjord Activity Hub (Armory, Pets, Forge, Tycoon, Raid Bosses & Social)"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Viking Hub</span>
            </button>
          )}

          {onOpenBifrost && (
            <button
              onClick={onOpenBifrost}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-sky-500/40 text-sky-300 text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap transition"
              title="Bifrost Waystone Fast-Travel Portals"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Bifrost</span>
            </button>
          )}

          {onOpenDailyStreak && (
            <button
              onClick={onOpenDailyStreak}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap transition ${
                canClaimDailyStreak
                  ? 'bg-amber-950/90 hover:bg-amber-900 border-amber-400 text-amber-200'
                  : 'bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-neutral-300'
              }`}
              title="Odin's 7-Day Daily Streak Rewards"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{canClaimDailyStreak ? 'Daily · Claim' : 'Daily'}</span>
            </button>
          )}

          {/* 1-Click Close All Windows / Restore HUD Toggle */}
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
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition text-xs font-bold shrink-0 cursor-pointer border whitespace-nowrap ${
                allWindowsClosed
                  ? 'bg-emerald-950/90 hover:bg-emerald-900 text-emerald-300 border-emerald-500/60'
                  : 'bg-neutral-800 hover:bg-red-950/90 text-neutral-200 hover:text-red-200 border-neutral-700 hover:border-red-500/60'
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
                  <span>Show HUD</span>
                </>
              ) : (
                <>
                  <X className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span>Close All</span>
                </>
              )}
            </button>
          )}

          {/* Mobile Quick Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className={`md:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold text-xs transition shrink-0 cursor-pointer ${
              showMobileMenu
                ? 'bg-amber-500 text-neutral-950'
                : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700'
            }`}
            title="Open Viking Game Menu"
            aria-label="Toggle Mobile Menu"
          >
            {showMobileMenu ? <X className="w-4 h-4 shrink-0" /> : <Menu className="w-4 h-4 shrink-0" />}
            <span>Menu</span>
          </button>

          {/* Compact Desktop Utilities */}
          <div className="hidden md:flex items-center gap-1">
            {onToggleMultiplayer && (
              <button
                onClick={onToggleMultiplayer}
                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg transition text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap ${
                  showMultiplayer
                    ? 'bg-emerald-500 text-neutral-950'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-neutral-700'
                }`}
                title="Live Multiplayer Realms & Co-Op Boss [P]"
              >
                <Radio className="w-3.5 h-3.5 shrink-0" />
                <span className="font-mono tabular-nums">{onlinePlayerCount}</span>
              </button>
            )}

            <button
              onClick={onToggleWeather}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-neutral-200 border border-neutral-700 transition cursor-pointer"
              title={`Weather: ${currentWeather} [V]`}
            >
              {currentWeather === 'sunny' && <Sun className="w-4 h-4 text-amber-400" />}
              {currentWeather === 'foggy' && <CloudFog className="w-4 h-4 text-slate-300" />}
              {currentWeather === 'snowy' && <Snowflake className="w-4 h-4 text-cyan-300" />}
              {currentWeather === 'stormy' && <Zap className="w-4 h-4 text-yellow-400" />}
            </button>

            <button
              onClick={onToggleQuests}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                showQuests
                  ? 'bg-amber-600 text-white border-amber-400'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border-neutral-700'
              }`}
              title="Quests & Trials [Q]"
            >
              <Scroll className="w-4 h-4" />
            </button>

            <button
              onClick={onToggleMute}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-neutral-200 border border-neutral-700 transition cursor-pointer"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              onClick={onResetCharacter}
              className="px-2 py-1.5 bg-neutral-800 hover:bg-red-950 border border-neutral-700 hover:border-red-700 rounded-lg text-xs font-semibold text-neutral-200 hover:text-red-200 transition cursor-pointer whitespace-nowrap"
              title="Respawn at Katfjord Hall"
            >
              Respawn
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-neutral-200 border border-neutral-700 transition cursor-pointer"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Quick Menu Popover (Screens < md) */}
      {showMobileMenu && (
        <div className="md:hidden fixed top-12 right-2 z-50 w-72 max-h-[82vh] overflow-y-auto bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl p-3 flex flex-col gap-2.5 text-white select-none">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-800 px-1">
            <span className="font-['Cinzel',serif] text-xs font-bold text-amber-400 uppercase tracking-wider">
              Katfjord Viking Menu
            </span>
            <span className="text-[10px] text-neutral-400 font-mono tabular-nums">{clan} · Lv.{level}</span>
          </div>

          {/* PRIMARY FEATURED MOBILE REALMS & GUIDES (Top Priority) */}
          <div className="flex flex-col gap-1.5 pb-2 border-b border-neutral-800">
            {onOpenVikingHub && (
              <button
                onClick={() => {
                  onOpenVikingHub();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-amber-950/70 hover:bg-amber-900 border border-amber-500/50 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                    <LayoutGrid className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-300">Viking Activity Hub</div>
                    <div className="text-[10px] text-neutral-400">All Modes, Forge, Pets &amp; Shops</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-400 uppercase">Open</span>
              </button>
            )}

            {onOpenBifrost && (
              <button
                onClick={() => {
                  onOpenBifrost();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-sky-950/70 hover:bg-sky-900 border border-sky-500/40 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                    <Compass className="w-4 h-4 text-sky-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-sky-300">Bifrost Portals</div>
                    <div className="text-[10px] text-neutral-400">Fast-Travel Waystones</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-sky-400 uppercase">Warp</span>
              </button>
            )}

            {onOpenDailyStreak && (
              <button
                onClick={() => {
                  onOpenDailyStreak();
                  setShowMobileMenu(false);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-amber-500/40 rounded-xl text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-200">Odin&apos;s Daily Streak</div>
                    <div className="text-[10px] text-neutral-400">7-Day Tribute Calendar</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-300 uppercase">
                  {canClaimDailyStreak ? 'Claim' : 'View'}
                </span>
              </button>
            )}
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
