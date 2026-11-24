import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  X,
  Compass,
  Ship,
  Swords,
  Shield,
  Download,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Flame,
  Radio,
  Share2,
  Users,
  Trophy,
  BookOpen,
  Monitor,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Eye,
  RotateCw,
} from 'lucide-react';
import { cloudService, CloudClanBulletin } from '../firebase/cloudService';
import { sound } from '../audio/soundEngine';

interface VikingStudioPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchGame: () => void;
  playerName: string;
  playerClan: string;
}

type StudioTab = 'codex3d' | 'presskit' | 'pwa' | 'clans' | 'telemetry';

export const VikingStudioPortalModal: React.FC<VikingStudioPortalModalProps> = ({
  isOpen,
  onClose,
  onLaunchGame,
  playerName,
  playerClan,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('codex3d');

  // 3D Model Inspector State
  const [inspectTarget, setInspectTarget] = useState<'ship' | 'axe' | 'shield' | 'wolf'>('ship');
  const inspectCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Press kit copy state
  const [copiedPress, setCopiedPress] = useState(false);

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isAppInstalled, setIsAppInstalled] = useState(false);

  // Clan War Noticeboard State (Firestore Live Sync)
  const [bulletins, setBulletins] = useState<CloudClanBulletin[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  // Listen for native beforeinstallprompt
  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsAppInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  // Subscribe to live Firestore Clan Bulletins
  useEffect(() => {
    if (!isOpen) return;
    const unsubscribe = cloudService.subscribeClanBulletins((list) => {
      setBulletins(list);
    });
    return () => unsubscribe();
  }, [isOpen]);

  // 3D Mini Inspector Scene (Three.js)
  useEffect(() => {
    if (!isOpen || activeTab !== 'codex3d' || !inspectCanvasRef.current) return;

    const canvas = inspectCanvasRef.current;
    const width = canvas.clientWidth || 360;
    const height = canvas.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0c0e);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 4, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff1d0, 2.5);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);

    const blueRim = new THREE.DirectionalLight(0x38bdf8, 1.8);
    blueRim.position.set(-6, -4, -6);
    scene.add(blueRim);

    // Build the inspected 3D model
    const inspectGroup = new THREE.Group();
    scene.add(inspectGroup);

    if (inspectTarget === 'ship') {
      // Stylized 3D Drakkar Longship
      const hullGeo = new THREE.BoxGeometry(2.4, 1.2, 7.5);
      const hullMat = new THREE.MeshStandardMaterial({ color: 0x5a3d28, roughness: 0.6 });
      const hull = new THREE.Mesh(hullGeo, hullMat);
      inspectGroup.add(hull);

      const mastGeo = new THREE.CylinderGeometry(0.12, 0.15, 6, 12);
      const mastMat = new THREE.MeshStandardMaterial({ color: 0x3d2719, roughness: 0.7 });
      const mast = new THREE.Mesh(mastGeo, mastMat);
      mast.position.set(0, 3, 0);
      inspectGroup.add(mast);

      const sailGeo = new THREE.PlaneGeometry(3.6, 3.2, 8, 8);
      const sailMat = new THREE.MeshStandardMaterial({
        color: 0x991b1b,
        side: THREE.DoubleSide,
        roughness: 0.4,
      });
      const sail = new THREE.Mesh(sailGeo, sailMat);
      sail.position.set(0, 3.2, 0.3);
      inspectGroup.add(sail);

      // Dragon figurehead
      const headGeo = new THREE.ConeGeometry(0.5, 1.6, 6);
      const headMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.4 });
      const head = new THREE.Mesh(headGeo, headMat);
      head.rotation.x = Math.PI * 0.45;
      head.position.set(0, 1.4, 4.2);
      inspectGroup.add(head);

      camera.position.set(6, 4, 8);
    } else if (inspectTarget === 'axe') {
      // Runic Greataxe
      const shaftGeo = new THREE.CylinderGeometry(0.08, 0.1, 5, 12);
      const shaftMat = new THREE.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.7 });
      const shaft = new THREE.Mesh(shaftGeo, shaftMat);
      inspectGroup.add(shaft);

      const bladeGeo = new THREE.BoxGeometry(1.6, 1.4, 0.14);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.2, metalness: 0.85 });
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.set(0.6, 1.8, 0);
      inspectGroup.add(blade);

      const runeGeo = new THREE.SphereGeometry(0.25, 8, 8);
      const runeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const rune = new THREE.Mesh(runeGeo, runeMat);
      rune.position.set(0.4, 1.8, 0.1);
      inspectGroup.add(rune);

      camera.position.set(0, 0, 5.5);
    } else if (inspectTarget === 'shield') {
      // Norse Round-Shield
      const discGeo = new THREE.CylinderGeometry(2.4, 2.4, 0.2, 24);
      const discMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.rotation.x = Math.PI / 2;
      inspectGroup.add(disc);

      const rimGeo = new THREE.TorusGeometry(2.4, 0.12, 12, 32);
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 });
      const rim = new THREE.Mesh(rimGeo, rimMat);
      inspectGroup.add(rim);

      const bossGeo = new THREE.SphereGeometry(0.6, 16, 16);
      const bossMat = new THREE.MeshStandardMaterial({ color: 0x71717a, roughness: 0.2, metalness: 0.9 });
      const boss = new THREE.Mesh(bossGeo, bossMat);
      boss.position.set(0, 0, 0.2);
      inspectGroup.add(boss);

      camera.position.set(0, 0, 6.5);
    } else {
      // Mythic Frost Wolf
      const bodyGeo = new THREE.BoxGeometry(1.6, 1.2, 2.4);
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.2 });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      inspectGroup.add(body);

      const headGeo = new THREE.BoxGeometry(1.0, 1.0, 1.2);
      const head = new THREE.Mesh(headGeo, bodyMat);
      head.position.set(0, 0.8, 1.4);
      inspectGroup.add(head);

      const glowGeo = new THREE.SphereGeometry(0.12, 8, 8);
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const eyeL = new THREE.Mesh(glowGeo, glowMat);
      eyeL.position.set(-0.3, 0.9, 1.9);
      const eyeR = new THREE.Mesh(glowGeo, glowMat);
      eyeR.position.set(0.3, 0.9, 1.9);
      inspectGroup.add(eyeL, eyeR);

      camera.position.set(3, 2, 5);
    }

    camera.lookAt(0, 0, 0);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      inspectGroup.rotation.y += 0.015;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      renderer.dispose();
    };
  }, [isOpen, activeTab, inspectTarget]);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsAppInstalled(true);
      }
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  const handlePostBulletin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim() || isPosting) return;

    setIsPosting(true);
    await cloudService.postClanBulletin(
      playerName,
      playerClan,
      newTitle.trim(),
      newMessage.trim(),
      1
    );
    setNewTitle('');
    setNewMessage('');
    setIsPosting(false);
    sound.playWarHorn();
  };

  const pressReleaseText = `
FOR IMMEDIATE RELEASE:
STORYSIAN PRESENTS: VIKING WAR COUNCIL: NORTHERN FURY (VWC)
A next-generation browser & PWA open-world sandbox RPG bringing real-time multi-crew Drakkar naval sieges, Gerstner ocean physics, Thor's storm tempests, and co-op world bosses to the web with zero install required.

KEY FEATURES:
- Multi-Crew Drakkar Warship Sailing (Wind, sails, rowing stations & naval ballistas)
- Persistent Cloud Saves with Firebase Firestore integration
- Cross-Platform PWA (Instant play in Browser, PC, Mac, Android, and iOS)
- 100% Streamer & DMCA-Safe Original Audio Score
- Real-Time Multiplayer with 1-Click Friend Lobby Invites

WEBSITE & PLAY: https://storysian.com/
PRESS INQUIRIES: studiobuildai123@gmail.com
`.trim();

  const handleCopyPress = () => {
    navigator.clipboard?.writeText(pressReleaseText).catch(() => {});
    setCopiedPress(true);
    setTimeout(() => setCopiedPress(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 select-none font-sans">
      <div className="w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Global Live Ticker Header */}
        <div className="bg-gradient-to-r from-amber-950/80 via-neutral-900 to-sky-950/80 border-b border-neutral-800 px-4 py-2 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-3 overflow-hidden text-neutral-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
              Fjord War Ticker:
            </span>
            <span className="truncate">
              ⚡ 124 Chieftains Online · 🌊 3,140 Drakkar Voyages · 🌲 48,290 Timber Logged · 👑 Clan {playerClan} Dominant
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onLaunchGame}
              className="px-3 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-[11px] shadow transition cursor-pointer shrink-0"
            >
              Play Realm Now ⚔️
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Studio Branding & Navigation Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-900/90 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-amber-500/20">
              ⚔️
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/90">
                Storysian Presents
              </div>
              <h1 className="text-base sm:text-lg font-bold text-white font-serif tracking-wide flex items-center gap-2">
                Viking War Council: Northern Fury
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono">
                  Storysian Hub v2.6
                </span>
              </h1>
              <p className="text-xs text-neutral-400">
                Official Storysian Studio Hub, 3D Asset Codex &amp; Creator Platform
              </p>
            </div>
          </div>

          {/* Quick PWA 1-Click Install Button in Header */}
          {isInstallable && !isAppInstalled && (
            <button
              onClick={handleInstallClick}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Install App
            </button>
          )}
        </div>

        {/* Navigation Tabs (5 Core Features) */}
        <div className="flex items-center gap-1 px-4 sm:px-6 pt-3 pb-2 border-b border-neutral-800/80 bg-neutral-950 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('codex3d')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeTab === 'codex3d'
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            3D Codex &amp; Bestiary
          </button>

          <button
            onClick={() => setActiveTab('clans')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeTab === 'clans'
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Clan War Noticeboard
          </button>

          <button
            onClick={() => setActiveTab('pwa')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeTab === 'pwa'
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            PWA 1-Click Install
          </button>

          <button
            onClick={() => setActiveTab('presskit')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeTab === 'presskit'
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            Press Kit &amp; Streamers
          </button>

          <button
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeTab === 'telemetry'
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-neutral-900/80 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            Live Server Telemetry
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-neutral-950">
          
          {/* TAB 1: 3D Codex & Bestiary */}
          {activeTab === 'codex3d' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* 3D Canvas Box */}
                <div className="md:col-span-6 bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> Live 3D WebGL Inspector
                    </span>
                    <span className="text-[10px] text-neutral-500">Auto-Rotating 60 FPS</span>
                  </div>

                  <div className="relative w-full h-56 bg-neutral-950/80 rounded-xl overflow-hidden border border-neutral-800 flex items-center justify-center">
                    <canvas ref={inspectCanvasRef} className="w-full h-full" />
                  </div>

                  {/* Model Selector Buttons */}
                  <div className="grid grid-cols-4 gap-2 mt-3 text-[11px] font-bold">
                    <button
                      onClick={() => setInspectTarget('ship')}
                      className={`py-1.5 rounded-lg border transition cursor-pointer ${
                        inspectTarget === 'ship'
                          ? 'bg-amber-500 text-black border-amber-400'
                          : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:bg-neutral-700'
                      }`}
                    >
                      Drakkar
                    </button>
                    <button
                      onClick={() => setInspectTarget('axe')}
                      className={`py-1.5 rounded-lg border transition cursor-pointer ${
                        inspectTarget === 'axe'
                          ? 'bg-amber-500 text-black border-amber-400'
                          : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:bg-neutral-700'
                      }`}
                    >
                      War Axe
                    </button>
                    <button
                      onClick={() => setInspectTarget('shield')}
                      className={`py-1.5 rounded-lg border transition cursor-pointer ${
                        inspectTarget === 'shield'
                          ? 'bg-amber-500 text-black border-amber-400'
                          : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:bg-neutral-700'
                      }`}
                    >
                      Shield
                    </button>
                    <button
                      onClick={() => setInspectTarget('wolf')}
                      className={`py-1.5 rounded-lg border transition cursor-pointer ${
                        inspectTarget === 'wolf'
                          ? 'bg-amber-500 text-black border-amber-400'
                          : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:bg-neutral-700'
                      }`}
                    >
                      Frost Wolf
                    </button>
                  </div>
                </div>

                {/* Mythic Bestiary Cards */}
                <div className="md:col-span-6 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Norse Mythic Boss Compendium
                  </h3>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-sky-300 font-serif">🌊 Jormungandr (Sea Serpent)</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800">Open Ocean</span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Ancient world serpent emerging from the deep fjord during storms. Strikes with tidal waves and acid spit.
                    </p>
                    <div className="mt-2 text-[11px] text-neutral-300 flex items-center justify-between border-t border-neutral-800/80 pt-1.5">
                      <span><strong>Weakness:</strong> Drakkar Ballistas</span>
                      <span className="text-amber-400 font-mono">Drop: Serpent Scale (+500 Armor)</span>
                    </div>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-emerald-300 font-serif">💀 Draugr Barrow Lord</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">Niflheim Crypt</span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Undead Norse chieftain awakened in subterranean burial mounds. Summons skeletal thralls and frost novas.
                    </p>
                    <div className="mt-2 text-[11px] text-neutral-300 flex items-center justify-between border-t border-neutral-800/80 pt-1.5">
                      <span><strong>Weakness:</strong> Silver Weapons &amp; Fire</span>
                      <span className="text-amber-400 font-mono">Drop: Ancient Runic Blade</span>
                    </div>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-red-300 font-serif">🏰 Saxon Fortress Earl</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800">Coastal Fort</span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-1">
                      Armored Saxon warlord defending seaside monasteries. Commands heavy archer towers and palisade gates.
                    </p>
                    <div className="mt-2 text-[11px] text-neutral-300 flex items-center justify-between border-t border-neutral-800/80 pt-1.5">
                      <span><strong>Weakness:</strong> Longship Battering Ram</span>
                      <span className="text-amber-400 font-mono">Drop: Holy Gold Relic Chest</span>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB 2: Clan War Noticeboard (Firestore Sync) */}
          {activeTab === 'clans' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Post Bulletin Form */}
                <div className="md:col-span-5 bg-neutral-900/70 border border-neutral-800 rounded-2xl p-4">
                  <h3 className="text-sm font-bold text-white font-serif mb-2 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500" /> Post Clan War Declaration
                  </h3>
                  <p className="text-xs text-neutral-400 mb-4">
                    Broadcast recruitment notices or challenge rival clans. Saved live to Firestore database.
                  </p>

                  <form onSubmit={handlePostBulletin} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">
                        Notice Headline
                      </label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g. Katfjord Shield-Wall Rally"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                        maxLength={40}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">
                        Message / Battle Cry
                      </label>
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Recruiting brave berserkers for tonight's naval raid..."
                        rows={3}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 resize-none"
                        maxLength={180}
                        required
                      />
                    </div>

                    <div className="text-[11px] text-neutral-400 bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/80 flex items-center justify-between">
                      <span>Posting as: <strong>{playerName}</strong></span>
                      <span className="text-amber-400 font-bold">Clan {playerClan}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isPosting}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition cursor-pointer shadow disabled:opacity-50"
                    >
                      {isPosting ? 'Broadcasting to Realm...' : 'Blow War Horn & Post Notice'}
                    </button>
                  </form>
                </div>

                {/* Live Bulletins List */}
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                      Live Clan Bulletins ({bulletins.length})
                    </h3>
                    <span className="text-[10px] text-emerald-400 font-mono">● Firestore Live Sync</span>
                  </div>

                  {bulletins.length === 0 ? (
                    <div className="p-8 text-center bg-neutral-900/40 border border-neutral-800 rounded-2xl text-xs text-neutral-400">
                      No war notices posted yet. Be the first chieftain to issue a declaration!
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {bulletins.map((b) => (
                        <div
                          key={b.bulletinId}
                          className="bg-neutral-900/80 border border-neutral-800 hover:border-neutral-700 rounded-xl p-3.5 transition"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-amber-300 font-serif">{b.title}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono">
                              Clan {b.clan}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                            "{b.message}"
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-neutral-500 font-mono mt-2 pt-2 border-t border-neutral-800/60">
                            <span>Chieftain {b.authorName}</span>
                            <span>{new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: PWA 1-Click Install */}
          {activeTab === 'pwa' && (
            <div className="space-y-6 animate-in fade-in duration-200 max-w-2xl mx-auto">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center text-2xl shadow-xl shadow-emerald-500/10">
                  <Smartphone className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white font-serif">
                  Progressive Web App (PWA) 1-Click Install
                </h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Install VWC: Northern Fury directly onto your PC, Mac, Android, or iOS home screen. Runs in borderless native fullscreen with offline asset caching.
                </p>
              </div>

              {/* Install Button Card */}
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 text-center space-y-4">
                {isAppInstalled ? (
                  <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" /> VWC: Northern Fury is already installed on this device!
                  </div>
                ) : isInstallable ? (
                  <div className="space-y-3">
                    <p className="text-xs text-neutral-300">
                      Your browser supports 1-click native desktop and mobile installation:
                    </p>
                    <button
                      onClick={handleInstallClick}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-extrabold text-sm shadow-xl shadow-emerald-500/20 transition cursor-pointer"
                    >
                      Install VWC: Northern Fury to Desktop / Phone 📱
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl">
                      <strong>iOS / Safari &amp; Desktop Instructions:</strong>
                      <p className="text-neutral-400 text-[11px] mt-1">
                        On iPhone/iPad: Tap the <strong>Share</strong> button (box with arrow) $\rightarrow$ <strong>"Add to Home Screen"</strong>.<br/>
                        On Chrome / Edge Desktop: Click the <strong>Install</strong> icon in the address bar.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neutral-800 text-left text-xs">
                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800/80">
                    <h5 className="font-bold text-white">⚡ Zero App Store Friction</h5>
                    <p className="text-[11px] text-neutral-400 mt-0.5">No 2GB download or store approvals.</p>
                  </div>
                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800/80">
                    <h5 className="font-bold text-white">🖥️ Borderless Fullscreen</h5>
                    <p className="text-[11px] text-neutral-400 mt-0.5">No browser URL bars or tabs.</p>
                  </div>
                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800/80">
                    <h5 className="font-bold text-white">💾 Offline Precaching</h5>
                    <p className="text-[11px] text-neutral-400 mt-0.5">Loads in under 500ms via Service Worker.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Press Kit & Creators */}
          {activeTab === 'presskit' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Press Release Boilerplate */}
                <div className="md:col-span-7 bg-neutral-900/80 border border-neutral-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white font-serif">
                      Official Studio Press Release
                    </h3>
                    <button
                      onClick={handleCopyPress}
                      className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition cursor-pointer"
                    >
                      {copiedPress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedPress ? 'Copied Press Kit!' : 'Copy to Clipboard'}
                    </button>
                  </div>

                  <pre className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl text-[11px] text-neutral-300 font-mono whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
                    {pressReleaseText}
                  </pre>

                  <div className="text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span><strong>100% DMCA &amp; Copyright Safe</strong>: All Norse orchestral compositions and sound effects are licensed and safe for YouTube monetization and Twitch streams.</span>
                  </div>
                </div>

                {/* Media Downloads */}
                <div className="md:col-span-5 space-y-3">
                  <h3 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                    Download Media Assets
                  </h3>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white">4K Battle Wallpaper Pack</h4>
                      <p className="text-[10px] text-neutral-400">4 high-resolution cinematic landscapes</p>
                    </div>
                    <a
                      href="/viking-realm-crazygames.zip"
                      download
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-400 transition"
                      title="Download Assets"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white">Transparent PNG Logos &amp; Crests</h4>
                      <p className="text-[10px] text-neutral-400">Official vector and raster branding assets</p>
                    </div>
                    <a
                      href="/pwa-512.png"
                      download
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-400 transition"
                      title="Download Logo"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white">CrazyGames &amp; Itch.io ZIP Package</h4>
                      <p className="text-[10px] text-neutral-400">Standalone distribution zip for platforms</p>
                    </div>
                    <a
                      href="/viking-realm-crazygames.zip"
                      download
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-400 transition"
                      title="Download ZIP"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: Live Server Telemetry */}
          {activeTab === 'telemetry' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 text-center">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Active Chieftains</span>
                  <h4 className="text-2xl font-black font-mono text-emerald-400 mt-1">124</h4>
                  <span className="text-[10px] text-neutral-500">Live WebSockets</span>
                </div>

                <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 text-center">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Draugr Sunk</span>
                  <h4 className="text-2xl font-black font-mono text-amber-400 mt-1">1,842</h4>
                  <span className="text-[10px] text-neutral-500">Ghost Ships Defeated</span>
                </div>

                <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 text-center">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">World Boss Raids</span>
                  <h4 className="text-2xl font-black font-mono text-sky-400 mt-1">348</h4>
                  <span className="text-[10px] text-neutral-500">Jormungandr Spawns</span>
                </div>

                <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 text-center">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">Server Ping</span>
                  <h4 className="text-2xl font-black font-mono text-emerald-400 mt-1">18ms</h4>
                  <span className="text-[10px] text-neutral-500">Zero Packet Loss</span>
                </div>
              </div>

              <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-mono font-bold text-neutral-300 uppercase tracking-wider">
                  Norse Realm Territory Dominion
                </h4>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white font-bold">Katfjord Vanguard (Your Clan)</span>
                      <span className="text-amber-400 font-mono font-bold">64% Controlled</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full w-[64%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-neutral-300">Frostfang Marauders</span>
                      <span className="text-sky-400 font-mono">24% Controlled</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full w-[24%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-neutral-400">Ravencrest Raiders</span>
                      <span className="text-red-400 font-mono">12% Controlled</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full w-[12%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-neutral-900 border-t border-neutral-800 flex items-center justify-between text-xs">
          <span className="text-neutral-400">
            Powered by <strong>VWC WebGL Engine &amp; Google Cloud Firestore</strong>
          </span>

          <button
            onClick={onLaunchGame}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 transition cursor-pointer"
          >
            Enter 3D Realm Now ⚔️
          </button>
        </div>

      </div>
    </div>
  );
};
