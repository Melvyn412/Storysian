/**
 * Skaldic Jukebox & Ambient Soundscape Synthesizer
 * Pure Web Audio API procedural sound engine: zero external file dependencies, zero 404 risk.
 */

export type SkaldTrackId = 'war_drums' | 'valkyrie_fjord' | 'niflheim_mist' | 'mead_feast';

export interface SkaldTrack {
  id: SkaldTrackId;
  title: string;
  subtitle: string;
  tempoBpm: number;
  mood: string;
}

export const SKALD_TRACKS: SkaldTrack[] = [
  {
    id: 'war_drums',
    title: 'March of the Einherjar',
    subtitle: 'Rhythmic Bodhrán War Drums & Horn Fanfare',
    tempoBpm: 92,
    mood: 'Epic Combat',
  },
  {
    id: 'valkyrie_fjord',
    title: 'Fjord of the Valkyries',
    subtitle: 'Tagelharpa Strings & Serene Coastal Flutes',
    tempoBpm: 76,
    mood: 'Tranquil Sailing',
  },
  {
    id: 'niflheim_mist',
    title: 'Niflheim Shadow Mist',
    subtitle: 'Deep Sub-Bass Drones & Eerie Whispers',
    tempoBpm: 58,
    mood: 'Crypt Exploration',
  },
  {
    id: 'mead_feast',
    title: 'Skald\'s Longhouse Reel',
    subtitle: 'Lively 6/8 Tavern Lute & Mead-Hall Revelry',
    tempoBpm: 124,
    mood: 'Tavern Celebration',
  },
];

class SkaldicJukeboxEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentTrackId: SkaldTrackId = 'valkyrie_fjord';
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;

  // Track sequencer timer
  private seqTimer: number | null = null;
  private step: number = 0;

  // Ambient sound layers
  private waveGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private fireGain: GainNode | null = null;
  private waveNoiseSource: AudioNode | null = null;
  private windNoiseSource: AudioNode | null = null;
  private fireNoiseSource: AudioNode | null = null;

  public volume: number = 0.65;
  public waveVolume: number = 0.35;
  public windVolume: number = 0.25;
  public fireVolume: number = 0.30;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.initAmbientLayers();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Generate pink/white noise buffer for natural ambient effects
  private createNoiseBuffer(durationSeconds = 3): AudioBuffer {
    if (!this.ctx) throw new Error('AudioContext not ready');
    const bufferSize = this.ctx.sampleRate * durationSeconds;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private initAmbientLayers() {
    if (!this.ctx || !this.masterGain) return;

    try {
      const noiseBuffer = this.createNoiseBuffer(4);

      // 1. Fjord Ocean Waves Layer (Bandpassed noise with slow rolling LFO)
      const waveSrc = this.ctx.createBufferSource();
      waveSrc.buffer = noiseBuffer;
      waveSrc.loop = true;
      const waveFilter = this.ctx.createBiquadFilter();
      waveFilter.type = 'lowpass';
      waveFilter.frequency.setValueAtTime(260, this.ctx.currentTime);

      // Waves LFO
      const waveLfo = this.ctx.createOscillator();
      waveLfo.frequency.setValueAtTime(0.18, this.ctx.currentTime); // ~5.5s wave swell
      const waveLfoGain = this.ctx.createGain();
      waveLfoGain.gain.setValueAtTime(140, this.ctx.currentTime);
      waveLfo.connect(waveLfoGain);
      waveLfoGain.connect(waveFilter.frequency);
      waveLfo.start();

      this.waveGain = this.ctx.createGain();
      this.waveGain.gain.setValueAtTime(this.waveVolume * 0.4, this.ctx.currentTime);

      waveSrc.connect(waveFilter);
      waveFilter.connect(this.waveGain);
      this.waveGain.connect(this.masterGain);
      waveSrc.start();
      this.waveNoiseSource = waveSrc;

      // 2. Mountain Blizzard Wind Layer
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = noiseBuffer;
      windSrc.loop = true;
      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.setValueAtTime(420, this.ctx.currentTime);
      windFilter.Q.setValueAtTime(2.2, this.ctx.currentTime);

      this.windGain = this.ctx.createGain();
      this.windGain.gain.setValueAtTime(this.windVolume * 0.35, this.ctx.currentTime);

      windSrc.connect(windFilter);
      windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      windSrc.start();
      this.windNoiseSource = windSrc;

      // 3. Campfire Crackle Layer
      const fireSrc = this.ctx.createBufferSource();
      fireSrc.buffer = noiseBuffer;
      fireSrc.loop = true;
      const fireFilter = this.ctx.createBiquadFilter();
      fireFilter.type = 'highpass';
      fireFilter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      this.fireGain = this.ctx.createGain();
      this.fireGain.gain.setValueAtTime(this.fireVolume * 0.25, this.ctx.currentTime);

      fireSrc.connect(fireFilter);
      fireFilter.connect(this.fireGain);
      this.fireGain.connect(this.masterGain);
      fireSrc.start();
      this.fireNoiseSource = fireSrc;
    } catch {
      // Audio layer fallback
    }
  }

  // Procedural Instrument Synthesizers
  private playWarDrum(time: number, freq = 65, decay = 0.45) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.8, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.08);

    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + decay);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + decay);
  }

  private playNorseDrone(time: number, freq: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.004, time); // Subtle chorus detune

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.22, time + 0.3);
    gain.gain.linearRampToValueAtTime(0.001, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  private playFluteNote(time: number, freq: number, duration = 0.35) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  private playLutePluck(time: number, freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.25, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  // Procedural Sequencer Tick
  private tick() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const step = this.step;

    if (this.currentTrackId === 'war_drums') {
      // 4/4 March with thunder accents
      if (step % 4 === 0) {
        this.playWarDrum(now, 55, 0.6);
        this.playNorseDrone(now, 110, 1.2); // A2 drone
      } else if (step % 2 === 0) {
        this.playWarDrum(now, 80, 0.35);
      } else {
        this.playWarDrum(now, 120, 0.2);
      }
      if (step % 8 === 4) {
        this.playNorseDrone(now, 130.81, 0.9); // C3
      }
    } else if (this.currentTrackId === 'valkyrie_fjord') {
      // Atmospheric Norse Pentatonic sailing melody (D minor: D, F, G, A, C)
      const scale = [146.83, 174.61, 196.00, 220.00, 261.63, 293.66, 349.23, 392.00];
      if (step % 8 === 0) {
        this.playNorseDrone(now, 73.42, 2.4); // D2 low drone
      }
      if (step % 2 === 0) {
        const noteIdx = [0, 2, 3, 5, 4, 3, 2, 1][Math.floor((step % 16) / 2)];
        this.playFluteNote(now, scale[noteIdx % scale.length], 0.6);
      }
    } else if (this.currentTrackId === 'niflheim_mist') {
      // Mysterious crypt drone & dissonant notes
      if (step % 8 === 0) {
        this.playNorseDrone(now, 55.0, 3.0); // A1 sub-bass
      }
      if (step % 4 === 2) {
        this.playFluteNote(now, [220, 233.08, 207.65, 196][(step / 2) % 4], 0.8);
      }
    } else if (this.currentTrackId === 'mead_feast') {
      // 6/8 Tavern Reel (D major / Mixolydian)
      const melody = [293.66, 329.63, 369.99, 392.0, 440.0, 369.99];
      this.playLutePluck(now, melody[step % melody.length]);
      if (step % 3 === 0) {
        this.playWarDrum(now, 90, 0.25);
      }
    }

    this.step = (this.step + 1) % 32;
  }

  public play(trackId?: SkaldTrackId) {
    this.initContext();
    if (trackId) {
      this.currentTrackId = trackId;
    }
    this.isPlaying = true;
    this.step = 0;

    if (this.seqTimer) clearInterval(this.seqTimer);

    const track = SKALD_TRACKS.find((t) => t.id === this.currentTrackId) || SKALD_TRACKS[0];
    const stepIntervalMs = Math.round((60000 / track.tempoBpm) / 2); // 8th note steps

    this.seqTimer = window.setInterval(() => this.tick(), stepIntervalMs);
  }

  public pause() {
    this.isPlaying = false;
    if (this.seqTimer) {
      clearInterval(this.seqTimer);
      this.seqTimer = null;
    }
  }

  public togglePlay(trackId?: SkaldTrackId): boolean {
    if (this.isPlaying) {
      if (trackId && trackId !== this.currentTrackId) {
        this.play(trackId);
        return true;
      }
      this.pause();
      return false;
    } else {
      this.play(trackId || this.currentTrackId);
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentTrack(): SkaldTrack {
    return SKALD_TRACKS.find((t) => t.id === this.currentTrackId) || SKALD_TRACKS[0];
  }

  public setMasterVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setAmbientVolume(type: 'wave' | 'wind' | 'fire', val: number) {
    const clamped = Math.max(0, Math.min(1, val));
    if (!this.ctx) return;
    if (type === 'wave' && this.waveGain) {
      this.waveVolume = clamped;
      this.waveGain.gain.setTargetAtTime(clamped * 0.4, this.ctx.currentTime, 0.05);
    } else if (type === 'wind' && this.windGain) {
      this.windVolume = clamped;
      this.windGain.gain.setTargetAtTime(clamped * 0.35, this.ctx.currentTime, 0.05);
    } else if (type === 'fire' && this.fireGain) {
      this.fireVolume = clamped;
      this.fireGain.gain.setTargetAtTime(clamped * 0.25, this.ctx.currentTime, 0.05);
    }
  }

  public getFrequencyData(): Uint8Array {
    if (!this.analyser) return new Uint8Array(32);
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data;
  }
}

export const skaldicJukebox = new SkaldicJukeboxEngine();
