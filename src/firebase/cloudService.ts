import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  updateDoc,
  deleteDoc,
  where,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import { db, auth, signInAnonymously, onAuthStateChanged, User } from './config';

export interface CloudUserProfile {
  userId: string;
  name: string;
  clan: string;
  level: number;
  silver: number;
  valor: number;
  wood: number;
  iron: number;
  kills: number;
  equippedWeapon: string;
  petsJson?: string;
  activePetId?: string;
  activeMountId?: string;
  onboardingStep?: number;
  lastSavedAt?: any;
}

export interface CloudLeaderboardEntry {
  id: string;
  userId: string;
  name: string;
  clan: string;
  score: number;
  category: 'valor' | 'level' | 'silver' | 'boss_damage';
  updatedAt: string;
}

export interface CloudMarketListing {
  id: string;
  sellerId: string;
  sellerName: string;
  petName: string;
  petTier: string;
  petDataJson: string;
  priceSilver: number;
  status: 'active' | 'sold' | 'cancelled';
  createdAt: string;
}

class CloudService {
  private currentUser: User | null = null;
  private authReadyPromise: Promise<User | null>;
  private isConnected = false;

  constructor() {
    this.authReadyPromise = new Promise((resolve) => {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          this.currentUser = user;
          this.isConnected = true;
          resolve(user);
        } else {
          try {
            const credential = await signInAnonymously(auth);
            this.currentUser = credential.user;
            this.isConnected = true;
            resolve(credential.user);
          } catch (err) {
            console.warn('[Firebase Cloud] Anonymous auth fallback:', err);
            resolve(null);
          }
        }
      });
    });
  }

  public async getReadyUser(): Promise<User | null> {
    if (this.currentUser) return this.currentUser;
    return this.authReadyPromise;
  }

  public getCurrentUid(): string | null {
    return this.currentUser?.uid || null;
  }

  /**
   * Save player progress to Firestore cloud document
   */
  public async saveProgress(data: Partial<CloudUserProfile>): Promise<boolean> {
    try {
      const user = await this.getReadyUser();
      if (!user) return false;

      const userDocRef = doc(db, 'users', user.uid);
      const payload: CloudUserProfile = {
        userId: user.uid,
        name: data.name || 'Viking Chieftain',
        clan: data.clan || 'Katfjord',
        level: data.level || 1,
        silver: data.silver || 150,
        valor: data.valor || 0,
        wood: data.wood || 25,
        iron: data.iron || 10,
        kills: data.kills || 0,
        equippedWeapon: data.equippedWeapon || 'axe_iron',
        petsJson: data.petsJson || '[]',
        activePetId: data.activePetId || '',
        activeMountId: data.activeMountId || '',
        onboardingStep: data.onboardingStep ?? 0,
        lastSavedAt: serverTimestamp(),
      };

      await setDoc(userDocRef, payload, { merge: true });

      // Automatically sync leaderboard entry for high scores
      await this.submitLeaderboard(payload.name, payload.clan, 'valor', payload.valor);
      await this.submitLeaderboard(payload.name, payload.clan, 'level', payload.level);
      await this.submitLeaderboard(payload.name, payload.clan, 'silver', payload.silver);

      return true;
    } catch (err) {
      console.warn('[Firebase Cloud] Save error:', err);
      return false;
    }
  }

  /**
   * Hydrate player progress from Firestore cloud document
   */
  public async loadProgress(): Promise<CloudUserProfile | null> {
    try {
      const user = await this.getReadyUser();
      if (!user) return null;

      const userDocRef = doc(db, 'users', user.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        console.log('[Firebase Cloud] Successfully loaded cloud save for UID:', user.uid);
        return snap.data() as CloudUserProfile;
      }
      return null;
    } catch (err) {
      console.warn('[Firebase Cloud] Load error:', err);
      return null;
    }
  }

  /**
   * Submit a competitive score to global leaderboards
   */
  public async submitLeaderboard(
    name: string,
    clan: string,
    category: 'valor' | 'level' | 'silver' | 'boss_damage',
    score: number
  ): Promise<void> {
    try {
      const user = await this.getReadyUser();
      if (!user || score <= 0) return;

      const entryId = `${user.uid}_${category}`;
      const entryRef = doc(db, 'leaderboards', entryId);
      await setDoc(
        entryRef,
        {
          entryId,
          userId: user.uid,
          name,
          clan,
          score,
          category,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch (err) {
      // safe fallback
    }
  }

  /**
   * Subscribe to real-time top 10 global leaderboard rankings
   */
  public subscribeLeaderboard(
    category: 'valor' | 'level' | 'silver' | 'boss_damage',
    callback: (entries: CloudLeaderboardEntry[]) => void
  ): () => void {
    try {
      const colRef = collection(db, 'leaderboards');
      const q = query(
        colRef,
        where('category', '==', category),
        orderBy('score', 'desc'),
        limit(10)
      );

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: CloudLeaderboardEntry[] = [];
          snapshot.forEach((docSnap) => {
            const d = docSnap.data();
            list.push({
              id: docSnap.id,
              userId: d.userId || '',
              name: d.name || 'Viking Hero',
              clan: d.clan || 'Katfjord',
              score: Number(d.score || 0),
              category: d.category || category,
              updatedAt: d.updatedAt || '',
            });
          });
          callback(list);
        },
        (err) => {
          console.warn('[Firebase Cloud] Leaderboard subscription warning:', err);
        }
      );
      return unsubscribe;
    } catch {
      return () => {};
    }
  }

  /**
   * List a pet or relic for asynchronous sale on the player trading post
   */
  public async listPetForSale(
    sellerName: string,
    petName: string,
    petTier: string,
    petDataJson: string,
    priceSilver: number
  ): Promise<boolean> {
    try {
      const user = await this.getReadyUser();
      if (!user) return false;

      const listingId = `list_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const listingRef = doc(db, 'marketplace', listingId);

      await setDoc(listingRef, {
        listingId,
        sellerId: user.uid,
        sellerName,
        petName,
        petTier,
        petDataJson,
        priceSilver,
        status: 'active',
        createdAt: new Date().toISOString(),
      });
      return true;
    } catch (err) {
      console.warn('[Firebase Cloud] List pet error:', err);
      return false;
    }
  }

  /**
   * Real-time subscription to active marketplace listings
   */
  public subscribeMarketplace(callback: (listings: CloudMarketListing[]) => void): () => void {
    try {
      const colRef = collection(db, 'marketplace');
      const q = query(colRef, where('status', '==', 'active'), limit(20));

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: CloudMarketListing[] = [];
          snapshot.forEach((docSnap) => {
            const d = docSnap.data();
            list.push({
              id: docSnap.id,
              sellerId: d.sellerId,
              sellerName: d.sellerName,
              petName: d.petName,
              petTier: d.petTier,
              petDataJson: d.petDataJson,
              priceSilver: Number(d.priceSilver || 0),
              status: d.status,
              createdAt: d.createdAt,
            });
          });
          callback(list);
        },
        (err) => {
          console.warn('[Firebase Cloud] Marketplace subscription warning:', err);
        }
      );
      return unsubscribe;
    } catch {
      return () => {};
    }
  }

  /**
   * Purchase an active marketplace listing
   */
  public async buyMarketListing(listingId: string): Promise<CloudMarketListing | null> {
    try {
      const user = await this.getReadyUser();
      if (!user) return null;

      const listingRef = doc(db, 'marketplace', listingId);
      const snap = await getDoc(listingRef);
      if (!snap.exists()) return null;

      const data = snap.data() as CloudMarketListing;
      if (data.status !== 'active') return null;

      await updateDoc(listingRef, {
        status: 'sold',
        buyerId: user.uid,
        soldAt: new Date().toISOString(),
      });

      return data;
    } catch (err) {
      console.warn('[Firebase Cloud] Buy listing error:', err);
      return null;
    }
  }

  /**
   * Post a Clan War declaration or recruitment notice
   */
  public async postClanBulletin(
    authorName: string,
    clan: string,
    title: string,
    message: string,
    memberCount = 1
  ): Promise<boolean> {
    try {
      const user = await this.getReadyUser();
      if (!user) return false;

      const bulletinId = `blt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const docRef = doc(db, 'clan_bulletins', bulletinId);
      await setDoc(docRef, {
        bulletinId,
        authorId: user.uid,
        authorName,
        clan,
        title,
        message,
        memberCount,
        createdAt: new Date().toISOString(),
      });
      return true;
    } catch (err) {
      console.warn('[Firebase Cloud] Post bulletin error:', err);
      return false;
    }
  }

  /**
   * Real-time subscription to active clan war and recruitment bulletins
   */
  public subscribeClanBulletins(callback: (bulletins: CloudClanBulletin[]) => void): () => void {
    try {
      const colRef = collection(db, 'clan_bulletins');
      const q = query(colRef, orderBy('createdAt', 'desc'), limit(15));
      const unsubscribe = onSnapshot(
        q,
        (snap) => {
          const list: CloudClanBulletin[] = [];
          snap.forEach((d) => {
            const val = d.data();
            list.push({
              bulletinId: d.id,
              authorId: val.authorId || '',
              authorName: val.authorName || 'Chieftain',
              clan: val.clan || 'Katfjord',
              title: val.title || 'Clan Notice',
              message: val.message || '',
              memberCount: Number(val.memberCount || 1),
              createdAt: val.createdAt || '',
            });
          });
          callback(list);
        },
        (err) => {
          console.warn('[Firebase Cloud] Clan bulletins error:', err);
        }
      );
      return unsubscribe;
    } catch {
      return () => {};
    }
  }
}

export interface CloudClanBulletin {
  bulletinId: string;
  authorId: string;
  authorName: string;
  clan: string;
  title: string;
  message: string;
  memberCount: number;
  createdAt: string;
}

export const cloudService = new CloudService();
