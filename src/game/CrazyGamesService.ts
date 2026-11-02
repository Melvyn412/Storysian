// CrazyGames SDK v3 Safe Wrapper Service
// Prevents "CrazySDK is not initialized yet" runtime crashes by ensuring getters are only accessed after init() resolves.

class CrazyGamesService {
  private initialized = false;
  private initPromise: Promise<boolean> | null = null;

  public async init(): Promise<boolean> {
    if (this.initialized) return true;
    if (this.initPromise) return this.initPromise;

    this.initPromise = (async () => {
      if (typeof window === 'undefined') return false;
      try {
        if (window.CrazyGames?.SDK && typeof window.CrazyGames.SDK.init === 'function') {
          await window.CrazyGames.SDK.init();
          this.initialized = true;
          console.log('[CrazyGames SDK] Initialized successfully');
          return true;
        }
      } catch (err) {
        console.warn('[CrazyGames SDK] Init error (running in standard web environment):', err);
      }
      return false;
    })();

    return this.initPromise;
  }

  public isInitialized(): boolean {
    return this.initialized;
  }

  public getAd() {
    if (!this.initialized) return null;
    try {
      return window.CrazyGames?.SDK?.ad || null;
    } catch {
      return null;
    }
  }

  public getGame() {
    if (!this.initialized) return null;
    try {
      return window.CrazyGames?.SDK?.game || null;
    } catch {
      return null;
    }
  }

  public isInstantMultiplayer(): boolean {
    const game = this.getGame();
    if (!game) return false;
    try {
      return Boolean(game.isInstantMultiplayer);
    } catch {
      return false;
    }
  }

  public getInviteRoomId(): string | null {
    const game = this.getGame();
    if (!game) return null;
    try {
      return game.inviteParams?.roomId || null;
    } catch {
      return null;
    }
  }

  public getInviteLink(params: Record<string, string>): string | null {
    const game = this.getGame();
    if (!game || typeof game.inviteLink !== 'function') return null;
    try {
      return game.inviteLink(params);
    } catch (err) {
      console.warn('[CrazyGames SDK] inviteLink failed:', err);
      return null;
    }
  }

  public loadingStart(): void {
    const game = this.getGame();
    if (game && typeof (game as any).loadingStart === 'function') {
      try {
        (game as any).loadingStart();
        console.log('[CrazyGames SDK] loadingStart()');
      } catch (e) {
        console.warn('[CrazyGames SDK] loadingStart error:', e);
      }
    }
  }

  public loadingStop(): void {
    const game = this.getGame();
    if (game && typeof (game as any).loadingStop === 'function') {
      try {
        (game as any).loadingStop();
        console.log('[CrazyGames SDK] loadingStop()');
      } catch (e) {
        console.warn('[CrazyGames SDK] loadingStop error:', e);
      }
    }
  }

  public gameplayStart(): void {
    const game = this.getGame();
    if (game && typeof game.gameplayStart === 'function') {
      try {
        game.gameplayStart();
        console.log('[CrazyGames SDK] gameplayStart()');
      } catch (e) {
        console.warn('[CrazyGames SDK] gameplayStart error:', e);
      }
    }
  }

  public gameplayStop(): void {
    const game = this.getGame();
    if (game && typeof game.gameplayStop === 'function') {
      try {
        game.gameplayStop();
        console.log('[CrazyGames SDK] gameplayStop()');
      } catch (e) {
        console.warn('[CrazyGames SDK] gameplayStop error:', e);
      }
    }
  }

  public happytime(): void {
    const game = this.getGame();
    if (game && typeof game.happytime === 'function') {
      try {
        game.happytime();
      } catch {}
    }
  }
}

export const crazyGamesService = new CrazyGamesService();
