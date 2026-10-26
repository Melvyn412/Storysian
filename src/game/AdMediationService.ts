/**
 * Poki, CrazyGames & Google H5 Game Ads Unified Mediation Service
 * Seamlessly interfaces with portal ad networks when present,
 * or gracefully runs the in-engine Norse Rewarded Ad break simulator.
 */

declare global {
  interface Window {
    // Poki SDK
    PokiSDK?: {
      rewardedBreak: (onReward: () => void) => Promise<boolean>;
      commercialBreak: () => Promise<void>;
      gameplayStart: () => void;
      gameplayStop: () => void;
    };
    // CrazyGames SDK
    CrazyGames?: {
      SDK?: {
        ad: {
          requestAd: (
            type: 'rewarded' | 'midgame',
            callbacks: {
              adStarted?: () => void;
              adFinished?: () => void;
              adError?: (error: unknown) => void;
            }
          ) => void;
        };
      };
    };
    // Google AdSense for Games (H5 Games Ads)
    adBreak?: (options: {
      type: 'reward' | 'start' | 'pause' | 'next';
      name: string;
      beforeAd?: () => void;
      afterAd?: () => void;
      adDismissed?: () => void;
      adViewed?: () => void;
    }) => void;
  }
}

export type AdRewardType = 'rune_wheel' | 'revive_heal' | 'defeat_revive';
export type AdNetwork = 'poki' | 'crazygames' | 'google_h5' | 'in_engine';

export interface AdSponsorInfo {
  name: string;
  tagline: string;
  category: string;
  accentColor: string;
  icon: string;
}

export const NORSE_SPONSORS: AdSponsorInfo[] = [
  {
    name: 'Katfjord Royal Meadery',
    tagline: 'Brewed with wild honeycomb and blessed by Idunn for ultimate Viking stamina.',
    category: 'Viking Provisions & Nectar',
    accentColor: '#f59e0b',
    icon: '🍯',
  },
  {
    name: 'Thor’s Thunder Forge',
    tagline: 'Master-crafted runesteel broadaxes and frost-resistant titanium shields.',
    category: 'Norse Armory & Weaponry',
    accentColor: '#38bdf8',
    icon: '⚡',
  },
  {
    name: 'Valkyrie Stables of Asgard',
    tagline: 'Armored war bears, spectral wolves, and swift pegasus steeds of Odin.',
    category: 'Legendary Mounts',
    accentColor: '#a855f7',
    icon: '🐎',
  },
  {
    name: 'Drakkar Shipwrights Guild',
    tagline: 'Carved dragon figureheads and silk-woven sails engineered for Thor’s tempest.',
    category: 'Naval Engineering',
    accentColor: '#10b981',
    icon: '⛵',
  },
];

class AdMediationService {
  private fallbackAdHandler: ((placement: AdRewardType, resolve: (awarded: boolean) => void) => void) | null = null;

  public registerFallbackUI(handler: (placement: AdRewardType, resolve: (awarded: boolean) => void) => void) {
    this.fallbackAdHandler = handler;
  }

  public detectAvailableNetwork(): AdNetwork {
    if (typeof window === 'undefined') return 'in_engine';
    if (window.PokiSDK && typeof window.PokiSDK.rewardedBreak === 'function') return 'poki';
    if (window.CrazyGames?.SDK?.ad && typeof window.CrazyGames.SDK.ad.requestAd === 'function') return 'crazygames';
    if (typeof window.adBreak === 'function') return 'google_h5';
    return 'in_engine';
  }

  public getActiveNetwork(): AdNetwork {
    return this.detectAvailableNetwork();
  }

  public async showRewardedBreak(placement: AdRewardType): Promise<boolean> {
    return this.requestRewardedAd(placement);
  }

  /**
   * Request a Rewarded Ad Break (Poki / CrazyGames / Google H5 / In-Engine)
   */
  public async requestRewardedAd(placement: AdRewardType): Promise<boolean> {
    const network = this.detectAvailableNetwork();

    // 1. Poki SDK Integration
    if (network === 'poki' && window.PokiSDK) {
      try {
        window.PokiSDK.gameplayStop();
        return await new Promise<boolean>((resolve) => {
          let rewardGranted = false;
          window.PokiSDK!
            .rewardedBreak(() => {
              rewardGranted = true;
            })
            .then(() => {
              window.PokiSDK?.gameplayStart();
              resolve(rewardGranted);
            })
            .catch(() => {
              window.PokiSDK?.gameplayStart();
              resolve(false);
            });
        });
      } catch {
        // Fall back to in-engine UI
      }
    }

    // 2. CrazyGames SDK Integration
    if (network === 'crazygames' && window.CrazyGames?.SDK?.ad) {
      try {
        return await new Promise<boolean>((resolve) => {
          let rewarded = false;
          window.CrazyGames!.SDK!.ad.requestAd('rewarded', {
            adStarted: () => {},
            adFinished: () => {
              rewarded = true;
              resolve(true);
            },
            adError: () => {
              resolve(rewarded);
            },
          });
        });
      } catch {
        // Fall back to in-engine UI
      }
    }

    // 3. Google AdSense for Games (H5 Games Ads)
    if (network === 'google_h5' && window.adBreak) {
      try {
        return await new Promise<boolean>((resolve) => {
          let rewarded = false;
          window.adBreak!({
            type: 'reward',
            name: placement,
            adViewed: () => {
              rewarded = true;
            },
            afterAd: () => {
              resolve(rewarded);
            },
            adDismissed: () => {
              resolve(false);
            },
          });
        });
      } catch {
        // Fall back to in-engine UI
      }
    }

    // 4. In-Engine Fallback Modal (Interactive 15s Sponsor Break with audio & timer)
    if (this.fallbackAdHandler) {
      return new Promise<boolean>((resolve) => {
        this.fallbackAdHandler!(placement, resolve);
      });
    }

    // Immediate fallback grant if no UI registered
    return true;
  }
}

export const adMediation = new AdMediationService();
