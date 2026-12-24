// Web Audio API Procedural Sound Engine for WWII Naval Battles

/** Length of the shared white-noise buffer; longer than any effect, so each start picks its own stretch of it. */
const NOISE_SECONDS = 4;

class SoundEngine {
  private ctx: AudioContext | null = null;
  /** Last start time (ms) per sound, so a big salvo plays one voice instead of dozens. */
  private lastPlayed = new Map<string, number>();

  /** Voice limiter: at most one start of a given sound per `gapMs`. */
  private allow(sound: string, gapMs: number): boolean {
    const now = performance.now();
    const last = this.lastPlayed.get(sound) ?? -Infinity;
    if (now - last < gapMs) return false;
    this.lastPlayed.set(sound, now);
    return true;
  }
  private isMuted: boolean = false;
  private masterGain: GainNode | null = null;

  /** White noise shared by the blast, splash and rocket sounds (filling a new buffer per shot stalled big salvos). */
  private noiseBuffer: AudioBuffer | null = null;

  private createNoiseSource(ctx: AudioContext): AudioBufferSourceNode {
    if (!this.noiseBuffer) {
      this.noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * NOISE_SECONDS, ctx.sampleRate);
      const samples = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    return source;
  }

  /** Opens the audio device on first use; leaves `ctx` null (silent game) where there is none, e.g. headless tests. */
  private init() {
    if (!this.ctx) {
      const g = globalThis as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const AudioCtx = g.AudioContext ?? g.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.35;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain) {
      this.masterGain.gain.value = this.isMuted ? 0 : 0.35;
    }
    return this.isMuted;
  }

  // Heavy naval gun artillery salvo (16-inch / 8-inch battery)
  public playGunSalvo(isHeavy = true) {
    if (this.isMuted) return;
    if (!this.allow('playGunSalvo', 70)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = isHeavy ? 1.2 : 0.6;

    // 1. Low frequency blast impulse
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isHeavy ? 110 : 180, t);
    osc.frequency.exponentialRampToValueAtTime(25, t + duration);

    oscGain.gain.setValueAtTime(isHeavy ? 0.9 : 0.6, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);

    // 2. Gunpowder explosion white noise
    const whiteNoise = this.createNoiseSource(this.ctx);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isHeavy ? 350 : 600, t);
    filter.frequency.exponentialRampToValueAtTime(60, t + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.7, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start(t, Math.random() * (NOISE_SECONDS - duration));
    whiteNoise.stop(t + duration);
  }

  // Anti-Aircraft Flak fire (Bofors 40mm / Oerlikon 20mm bursts)
  public playFlakBurst() {
    if (this.isMuted) return;
    if (!this.allow('playFlakBurst', 60)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 0.18;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(260 + Math.random() * 80, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + duration);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  // Dive Bomber Siren / Whistle (Ju-87 / SBD Dauntless wind dive sound)
  public playDiveBomberWhistle() {
    if (this.isMuted) return;
    if (!this.allow('playDiveBomberWhistle', 600)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 2.4;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    // Pitch rises and falls dramatically as plane dives
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.linearRampToValueAtTime(980, t + 1.2);
    osc.frequency.exponentialRampToValueAtTime(220, t + duration);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  // Bomb drop / artillery impact explosion
  public playExplosion(isLarge = false) {
    if (this.isMuted) return;
    if (!this.allow('playExplosion', 80)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = isLarge ? 1.6 : 0.8;

    const noise = this.createNoiseSource(this.ctx);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isLarge ? 180 : 320, t);
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(isLarge ? 0.9 : 0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(t, Math.random() * (NOISE_SECONDS - duration));
    noise.stop(t + duration);
  }

  // Torpedo launch splash / water eject
  public playTorpedoLaunch() {
    if (this.isMuted) return;
    if (!this.allow('playTorpedoLaunch', 150)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.35);

    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  // Sonar Ping (WWII ASDIC / Sonar detection)
  public playSonarPing() {
    if (this.isMuted) return;
    if (!this.allow('playSonarPing', 400)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, t);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.4);
  }

  // Klaxon / General Quarters siren (Battle stations alarm)
  public playKlaxon() {
    if (this.isMuted) return;
    if (!this.allow('playKlaxon', 1500)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    // Two-tone rising siren
    osc.frequency.setValueAtTime(380, t);
    osc.frequency.linearRampToValueAtTime(540, t + 0.3);
    osc.frequency.setValueAtTime(380, t + 0.4);
    osc.frequency.linearRampToValueAtTime(540, t + 0.7);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.85);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.85);
  }

  // Airplane propeller hum
  public playPlaneSortie() {
    if (this.isMuted) return;
    if (!this.allow('playPlaneSortie', 300)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.linearRampToValueAtTime(260, t + 0.8);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.2);
  }

  // HVAR Rocket whoosh sound
  public playRocketWhoosh() {
    if (this.isMuted) return;
    if (!this.allow('playRocketWhoosh', 60)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 0.5;

    const whiteNoise = this.createNoiseSource(this.ctx);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, t);
    filter.frequency.exponentialRampToValueAtTime(1400, t + 0.25);
    filter.frequency.exponentialRampToValueAtTime(300, t + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.4, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start(t, Math.random() * (NOISE_SECONDS - duration));
    whiteNoise.stop(t + duration);
  }

  // Water splash from near misses / torpedo water entry
  public playWaterSplash() {
    if (this.isMuted) return;
    if (!this.allow('playWaterSplash', 80)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 0.7;

    const whiteNoise = this.createNoiseSource(this.ctx);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, t);
    filter.frequency.exponentialRampToValueAtTime(120, t + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start(t, Math.random() * (NOISE_SECONDS - duration));
    whiteNoise.stop(t + duration);
  }

  // Urgent Kamikaze Air Raid Siren (Oscillating two-tone alarm)
  public playKamikazeSiren() {
    if (this.isMuted) return;
    if (!this.allow('playKamikazeSiren', 1500)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 2.8;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    // Oscillate between 520Hz and 780Hz
    for (let i = 0; i < 4; i++) {
      const stepT = t + i * 0.7;
      osc.frequency.setValueAtTime(520, stepT);
      osc.frequency.linearRampToValueAtTime(820, stepT + 0.35);
      osc.frequency.linearRampToValueAtTime(520, stepT + 0.7);
    }

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.setValueAtTime(0.35, t + duration - 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);
  }

  // Rocket Motor Hiss / Ignition (Ohka Rocket Booster)
  public playRocketIgnition() {
    if (this.isMuted) return;
    if (!this.allow('playRocketIgnition', 100)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 1.6;

    const whiteNoise = this.createNoiseSource(this.ctx);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(1600, t + 0.3);
    filter.frequency.exponentialRampToValueAtTime(900, t + duration);
    filter.Q.value = 3.5;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start(t, Math.random() * (NOISE_SECONDS - duration));
    whiteNoise.stop(t + duration);
  }

  // Machine gun burst (Aircraft dogfight guns & defensive tail gunners)
  public playGunBurst() {
    if (this.isMuted) return;
    if (!this.allow('playGunBurst', 60)) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const duration = 0.12;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420 + Math.random() * 60, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + duration);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);
  }
}

export const soundEngine = new SoundEngine();
