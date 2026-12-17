/**
 * Storysian: Viking War Council — Unified Progress Persistence & Save Manager
 * Handles auto-saving, cloud-ready JSON snapshots, and offline local storage.
 * Safely falls back if localStorage is disabled in iframe/private browsing contexts.
 */

import {
  PlayerStats,
  EquippedGear,
  VikingPet,
  VikingMount,
  TycoonBuilding,
  AchievementBadge,
  SagaPassTier,
  GamepassItem,
  AvatarSkin,
  YoungVikingSatchel,
  ModularFortressPiece,
  PetId,
  PetEvolutionData,
  FusedPetChimera,
  Quest,
} from '../types';

export const SAVE_KEY = 'storysian_viking_save_v2';

export interface VikingSaveData {
  version: number;
  lastSaved: number;
  stats: {
    silver: number;
    valor: number;
    level: number;
    wood: number;
    iron: number;
    clan: string;
    name: string;
    skinId: string;
    equippedGear: EquippedGear;
  };
  freeWheelSpins: number;
  gbpWalletBalance: number;
  ownedGamepassIds: string[];
  sagaTiers: { tier: number; claimedFree: boolean; claimedGold: boolean }[];
  hasGoldSagaPass: boolean;
  unlockedPetIds: string[];
  activePetId: string;
  petEvolutions: Record<string, PetEvolutionData>;
  fusedPetChimeras: FusedPetChimera[];
  unlockedMountIds: string[];
  activeMountId: string;
  unlockedMountArmorIds: string[];
  tycoonLevels: Record<string, number>;
  unlockedBadgeIds: string[];
  foragerSatchel: YoungVikingSatchel;
  completedQuestIds: string[];
  unlockedSkinIds: string[];
  modularFortressPieces: ModularFortressPiece[];
  activeCheckpointId?: string;
  isVipChieftain?: boolean;
  lastVipTributeClaimTimestamp?: number;
  battlePassXp?: number;
  battlePassLevel?: number;
  hasGoldBattlePass?: boolean;
  activeCreatorCode?: string;
  hasClaimedDiscordReward?: boolean;
  dailyStreakDay?: number;
  lastDailyClaimDate?: string;
  claimedDailyDays?: number[];
  activePetExpedition?: {
    expeditionId: string;
    petId: string;
    startedAt: number;
    completesAt: number;
  } | null;
  jormungandrSlainCount?: number;
  settings?: {
    volume?: number;
    mouseSensitivity?: number;
  };
}

class SaveManager {
  private inMemoryFallback: VikingSaveData | null = null;
  private saveListeners: Array<(savedAt: number) => void> = [];

  public onSave(listener: (savedAt: number) => void): () => void {
    this.saveListeners.push(listener);
    return () => {
      this.saveListeners = this.saveListeners.filter((l) => l !== listener);
    };
  }

  private notifySave(timestamp: number) {
    this.saveListeners.forEach((fn) => {
      try {
        fn(timestamp);
      } catch {
        // Safe callback execution
      }
    });
  }

  /**
   * Save the current state of the Viking Realm
   */
  public save(data: Omit<VikingSaveData, 'version' | 'lastSaved'>): boolean {
    const fullSave: VikingSaveData = {
      ...data,
      version: 2,
      lastSaved: Date.now(),
    };

    this.inMemoryFallback = fullSave;

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SAVE_KEY, JSON.stringify(fullSave));
        this.notifySave(fullSave.lastSaved);
        return true;
      }
    } catch {
      // In private browsing or storage-restricted iframes, fallback remains in memory
    }

    this.notifySave(fullSave.lastSaved);
    return false;
  }

  /**
   * Load existing save data, returning null if no save exists or error occurs
   */
  public load(): VikingSaveData | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as VikingSaveData;
          if (parsed && typeof parsed.version === 'number') {
            this.inMemoryFallback = parsed;
            return parsed;
          }
        }
      }
    } catch {
      // Storage access blocked
    }

    return this.inMemoryFallback;
  }

  /**
   * Check if a save exists on this browser
   */
  public hasSave(): boolean {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return !!window.localStorage.getItem(SAVE_KEY);
      }
    } catch {
      // Fall through
    }
    return !!this.inMemoryFallback;
  }

  /**
   * Clear the save file (reset to new warrior)
   */
  public reset(): boolean {
    this.inMemoryFallback = null;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(SAVE_KEY);
        return true;
      }
    } catch {
      // Fall through
    }
    return false;
  }

  /**
   * Export the save data as a portable Base64 string for backup / transferring devices
   */
  public exportSaveString(): string | null {
    const data = this.load();
    if (!data) return null;
    try {
      return btoa(encodeURIComponent(JSON.stringify(data)));
    } catch {
      return null;
    }
  }

  /**
   * Import save data from a Base64 string
   */
  public importSaveString(encoded: string): boolean {
    try {
      const decoded = decodeURIComponent(atob(encoded.trim()));
      const parsed = JSON.parse(decoded) as VikingSaveData;
      if (parsed && typeof parsed.version === 'number' && parsed.stats) {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
        }
        this.inMemoryFallback = parsed;
        this.notifySave(Date.now());
        return true;
      }
    } catch {
      // Invalid format
    }
    return false;
  }
}

export const saveManager = new SaveManager();
