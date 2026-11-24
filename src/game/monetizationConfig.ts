/**
 * Storysian: Viking Realm — Unified Monetization & Progression Configuration
 * Covers:
 * 1. Seasonal Ragnarök Battle Pass (Season 1: Blood of the Einherjar)
 * 2. Support-a-Creator & Streamer Affiliate Registry
 * 3. Valhalla VIP Chieftain Subscription & Daily Tribute Shrine
 * 4. Official Katfjord Discord Community Invite & Reward
 */

export const OFFICIAL_DISCORD_URL = 'https://discord.gg/zFWQbFNrP';
export const DISCORD_JOIN_SILVER_REWARD = 300;

export interface BattlePassTierReward {
  tier: number;
  requiredXp: number;
  freeReward: {
    label: string;
    icon: string;
    type: 'silver' | 'valor' | 'item' | 'title';
    amount?: number;
    titleName?: string;
  };
  goldReward: {
    label: string;
    icon: string;
    type: 'silver' | 'valor' | 'item' | 'title' | 'pet' | 'aura';
    amount?: number;
    titleName?: string;
    badgeText?: string;
  };
}

export interface CreatorAffiliate {
  code: string;
  creatorName: string;
  platform: 'YouTube' | 'Twitch' | 'TikTok' | 'Kick' | 'Community';
  avatarUrl: string;
  subscribers: string;
  bio: string;
  discountPercent: number; // e.g. 10% off for the player
  commissionPercent: number; // e.g. 20% rev-share to creator
  totalAttributedSilver: number;
}

export const OFFICIAL_CREATORS: CreatorAffiliate[] = [
  {
    code: 'DANNY_VIKING',
    creatorName: 'Danny Viking Gaming',
    platform: 'YouTube',
    avatarUrl: '🛡️',
    subscribers: '142K Chieftains',
    bio: 'Dedicated Norse builder, raid tactician, and longship regatta champion.',
    discountPercent: 10,
    commissionPercent: 20,
    totalAttributedSilver: 48500,
  },
  {
    code: 'JARL_PEWDS',
    creatorName: 'Jarl Felix',
    platform: 'YouTube',
    avatarUrl: '⚔️',
    subscribers: '1.2M Warriors',
    bio: 'Conquering the British coastlines and slaying mythical Draugr beasts.',
    discountPercent: 10,
    commissionPercent: 20,
    totalAttributedSilver: 124000,
  },
  {
    code: 'VALHALLA_LIV',
    creatorName: 'Valkyrie Liv',
    platform: 'Twitch',
    avatarUrl: '📯',
    subscribers: '89K Followers',
    bio: 'Holmgang duel master, shield maiden heraldry designer, and speedrun raider.',
    discountPercent: 10,
    commissionPercent: 20,
    totalAttributedSilver: 36200,
  },
  {
    code: 'STORIE_CREATOR',
    creatorName: 'Storysian Studio Official',
    platform: 'Community',
    avatarUrl: '👑',
    subscribers: 'Developer Partner',
    bio: 'Direct developer support code — helps fund new multiplayer realms & raids.',
    discountPercent: 15,
    commissionPercent: 30,
    totalAttributedSilver: 95000,
  },
  {
    code: 'NORDIC_RAID',
    creatorName: 'NordicRaid Plays',
    platform: 'TikTok',
    avatarUrl: '🔥',
    subscribers: '210K Fans',
    bio: 'Fast-paced clips, boss guide secrets, and Valhalla Sky Obby shortcuts.',
    discountPercent: 10,
    commissionPercent: 20,
    totalAttributedSilver: 62000,
  },
];

export const SEASON_1_BATTLE_PASS_TIERS: BattlePassTierReward[] = [
  {
    tier: 1,
    requiredXp: 100,
    freeReward: { label: '150 Silver Pouch', icon: '🪙', type: 'silver', amount: 150 },
    goldReward: { label: '400 Silver + Valkyrie Helmet Crest', icon: '👑', type: 'silver', amount: 400, badgeText: 'Mythic Crest' },
  },
  {
    tier: 2,
    requiredXp: 250,
    freeReward: { label: '75 Valor Honor', icon: '📯', type: 'valor', amount: 75 },
    goldReward: { label: '200 Valor + "Fjord Raider" Title', icon: '📜', type: 'title', titleName: 'Fjord Raider' },
  },
  {
    tier: 3,
    requiredXp: 450,
    freeReward: { label: '250 Silver Pouch', icon: '🪙', type: 'silver', amount: 250 },
    goldReward: { label: '600 Silver + Golden Longship Sail', icon: '⛵', type: 'silver', amount: 600, badgeText: 'Drakkar Custom' },
  },
  {
    tier: 4,
    requiredXp: 700,
    freeReward: { label: '120 Valor Honor', icon: '📯', type: 'valor', amount: 120 },
    goldReward: { label: '300 Valor + Runic Anvil Tablet', icon: '⚡', type: 'valor', amount: 300 },
  },
  {
    tier: 5,
    requiredXp: 1000,
    freeReward: { label: '400 Silver Hoard', icon: '🪙', type: 'silver', amount: 400 },
    goldReward: { label: '1,000 Silver + "Wolf of Katfjord" Title', icon: '🐺', type: 'title', titleName: 'Wolf of Katfjord', badgeText: 'Exclusive' },
  },
  {
    tier: 6,
    requiredXp: 1400,
    freeReward: { label: '180 Valor Honor', icon: '📯', type: 'valor', amount: 180 },
    goldReward: { label: '500 Valor + Blood Sun Longbow Skin', icon: '🏹', type: 'valor', amount: 500 },
  },
  {
    tier: 7,
    requiredXp: 1900,
    freeReward: { label: '600 Silver Chest', icon: '🪙', type: 'silver', amount: 600 },
    goldReward: { label: '1,500 Silver + Frost Wyrm Pet Egg', icon: '🐉', type: 'pet', amount: 1500, badgeText: 'Rare Mount' },
  },
  {
    tier: 8,
    requiredXp: 2500,
    freeReward: { label: '250 Valor Honor', icon: '📯', type: 'valor', amount: 250 },
    goldReward: { label: '750 Valor + "Shield of Odin" Crest', icon: '🛡️', type: 'item', amount: 750 },
  },
  {
    tier: 9,
    requiredXp: 3200,
    freeReward: { label: '850 Silver Cache', icon: '🪙', type: 'silver', amount: 850 },
    goldReward: { label: '2,000 Silver + Berserker Horn Emote', icon: '🔥', type: 'silver', amount: 2000 },
  },
  {
    tier: 10,
    requiredXp: 4000,
    freeReward: { label: '"Valkyrie Aspirant" Title', icon: '📜', type: 'title', titleName: 'Valkyrie Aspirant' },
    goldReward: { label: '3,500 Silver + "Bane of Jormungandr" Mythic Aura', icon: '⚡', type: 'aura', amount: 3500, badgeText: 'Grand Finale' },
  },
];

export interface DailyBattlePassQuest {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  silverReward: number;
  targetCount: number;
  currentCount: number;
  completed: boolean;
  category: 'raid' | 'crypt' | 'fish' | 'rune' | 'boss';
}

export const DEFAULT_SEASON_QUESTS: DailyBattlePassQuest[] = [
  {
    id: 'quest_outpost_raid',
    title: 'Coastal Outpost Siege',
    description: 'Destroy 3 wooden barricades in Saxon coastal outposts.',
    icon: '⚔️',
    xpReward: 180,
    silverReward: 120,
    targetCount: 3,
    currentCount: 0,
    completed: false,
    category: 'raid',
  },
  {
    id: 'quest_fjord_fishing',
    title: 'Katfjord Bounty',
    description: 'Catch 3 Nordic fish in the fjord fishing waters.',
    icon: '🎣',
    xpReward: 150,
    silverReward: 100,
    targetCount: 3,
    currentCount: 0,
    completed: false,
    category: 'fish',
  },
  {
    id: 'quest_runic_infusion',
    title: 'Runesmith Anvil Work',
    description: 'Socket any Elder Futhark rune onto your weapon.',
    icon: '⚡',
    xpReward: 200,
    silverReward: 150,
    targetCount: 1,
    currentCount: 0,
    completed: false,
    category: 'rune',
  },
  {
    id: 'quest_draugr_slayer',
    title: 'Crypt Cleansing',
    description: 'Defeat 5 Draugr raiders or crypt guardians.',
    icon: '💀',
    xpReward: 250,
    silverReward: 200,
    targetCount: 5,
    currentCount: 0,
    completed: false,
    category: 'boss',
  },
];

export const VIP_CHIEFTAIN_CONFIG = {
  title: 'Valhalla Chieftain VIP Crown',
  priceGBP: 4.99,
  silverUnlockPrice: 500,
  valorUnlockPrice: 350,
  dailyTributeIntervalMs: 24 * 60 * 60 * 1000, // 24 hours
  dailySilverReward: 650,
  dailyValorReward: 250,
  perks: [
    {
      icon: '☀️',
      title: 'Daily Sunstone Tribute Chest',
      description: 'Collect 650 Silver + 250 Valor free every 24 hours from the High Jarl.',
    },
    {
      icon: '🪽',
      title: 'Golden Valkyrie Wings & Halo',
      description: 'Equips shimmering golden divine wings with floating runic spark trail.',
    },
    {
      icon: '⚡',
      title: '+25% Sprint & Drakkar Velocity',
      description: 'Passive agility boost across both land movement and naval sailing.',
    },
    {
      icon: '🪙',
      title: '2x Raider Loot Multiplier',
      description: 'Double silver coins and wood/iron drops from raiders and barricades.',
    },
    {
      icon: '🍺',
      title: 'VIP High Jarl Mead-Hall Access',
      description: 'Private reserved banquet table with special Skald songs & high-tier buffs.',
    },
    {
      icon: '👑',
      title: 'Golden Chieftain Nameplate',
      description: 'Gleaming gold crowns appear next to your name across leaderboards and chat.',
    },
  ],
};
