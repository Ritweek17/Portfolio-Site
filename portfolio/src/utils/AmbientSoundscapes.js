/**
 * Original Cohesive Portfolio Soundtrack & Environmental Texture Engine
 *
 * Synthesizes an original, copyright-safe ambient instrumental composition
 * (slow D-Lydian warm pads + gentle felt-piano motif routed into stereo
 * convolution reverb & damped delay) paired with seamlessly crossfaded
 * environmental textures (Pure Theme, + Rain, + Night, + Forest).
 *
 * Default volume: 0.25 (25%). Zero AudioContext / nodes created before user action.
 */
export const SOUNDSCAPE_PRESETS = [
  {
    id: "calm",
    label: "Calm",
    description: "Original warm ambient pads & gentle felt-piano motif",
  },
  {
    id: "rain",
    label: "Rain",
    description: "Original ambient soundtrack blended with light evening rain",
  },
  {
    id: "night",
    label: "Night",
    description: "Original ambient soundtrack with calm breeze & distant crickets",
  },
  {
    id: "forest",
    label: "Forest",
    description: "Original ambient soundtrack with rustling leaves & distant birds",
  },
];

export const DEFAULT_AUDIO_VOLUME = 0.25;

// Original atmospheric D Lydian / F#m9 progression (~7.6s per harmonic bar)
const CHORD_PROGRESSION = [
  {
    name: "Dmaj9",
    padFreqs: [146.83, 220.0, 329.63, 369.99],
    motifPool: [293.66, 369.99, 440.0, 659.25, 554.37],
  },
  {
    name: "Bm11",
    padFreqs: [123.47, 185.0, 293.66, 440.0],
    motifPool: [293.66, 329.63, 369.99, 440.0, 493.88],
  },
  {
    name: "Gmaj7#11",
    padFreqs: [98.0, 146.83, 246.94, 369.99],
    motifPool: [246.94, 293.66, 369.99, 440.0, 659.25],
  },
  {
    name: "Aadd9/C#",
    padFreqs: [138.59, 220.0, 329.63, 493.88],
    motifPool: [329.63, 440.0, 493.88, 554.37, 739.99],
  },
];

function createPinkNoiseBuffer(ctx, durationSeconds = 5) {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.042;
    b6 = white * 0.115926;
  }

  return buffer;
}

function createWarmReverbImpulse(ctx, duration = 2.8, decay = 2.4) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      const raw = (Math.random() * 2 - 1) * env;
      // Gentle single-pole warmth roll-off on reverb tail
      lp = lp * 0.72 + raw * 0.28;
      channelData[i] = lp;
    }
  }

  return impulse;
}

export class AmbientSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicBus = null;
    this.reverbSend = null;
    this.textureGain = null;

    this.musicCleanup = null;
    this.textureCleanup = null;
    this.pinkNoiseBuffer = null;

    this.isPlaying = false;
    this.volume = DEFAULT_AUDIO_VOLUME;
    this.preset = "calm";
    this.activeTextureId = null;
  }

  ensureContext() {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);

      // Shared warm stereo reverb + subtle damped echo for original composition
      const convolver = this.ctx.createConvolver();
      convolver.buffer = createWarmReverbImpulse(this.ctx, 2.8, 2.5);
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.42;
      convolver.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.78;
      this.musicBus.connect(this.masterGain);
      this.musicBus.connect(convolver);

      this.reverbSend = convolver;

      this.textureGain = this.ctx.createGain();
      this.textureGain.gain.value = 0;
      this.textureGain.connect(this.masterGain);

      this.pinkNoiseBuffer = createPinkNoiseBuffer(this.ctx, 6);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  startOriginalMusicBed(ctx) {
    if (this.musicCleanup) return;

    const musicFilter = ctx.createBiquadFilter();
    musicFilter.type = "lowpass";
    musicFilter.frequency.value = 1480;
    musicFilter.Q.value = 0.55;
    musicFilter.connect(this.musicBus);

    // Subtle warm delay echo fed into the music filter
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.46;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.24;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1050;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.22;

    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(delayWet);
    delayWet.connect(musicFilter);

    let barIndex = 0;
    let barTimer = null;
    const noteTimers = new Set();
    const activeOscs = new Set();

    const triggerFeltNote = (freq, amplitude = 0.085) => {
      if (!this.isPlaying || !this.ctx) return;
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      g2.gain.value = 0.14;

      const noteFilter = ctx.createBiquadFilter();
      noteFilter.type = "lowpass";
      noteFilter.frequency.setValueAtTime(1650, now);
      noteFilter.frequency.exponentialRampToValueAtTime(520, now + 2.6);

      g1.gain.setValueAtTime(0.0001, now);
      g1.gain.linearRampToValueAtTime(amplitude, now + 0.032);
      g1.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc1.connect(noteFilter);
      osc2.connect(g2);
      g2.connect(noteFilter);
      noteFilter.connect(g1);
      g1.connect(musicFilter);
      g1.connect(delay);

      activeOscs.add(osc1);
      activeOscs.add(osc2);
      osc1.onended = () => activeOscs.delete(osc1);
      osc2.onended = () => activeOscs.delete(osc2);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 3.5);
      osc2.stop(now + 3.5);
    };

    const spawnPadChord = (chord) => {
      if (!this.isPlaying || !this.ctx) return;
      const now = ctx.currentTime;
      const barDuration = 7.6;

      chord.padFreqs.forEach((freq, idx) => {
        const oscMain = ctx.createOscillator();
        const oscWarm = ctx.createOscillator();
        oscMain.type = idx === 0 ? "triangle" : "sine";
        oscWarm.type = "sine";
        oscMain.frequency.value = freq;
        oscWarm.frequency.value = freq;
        oscMain.detune.value = -4.5;
        oscWarm.detune.value = 4.5;

        const voiceGain = ctx.createGain();
        const peak = idx === 0 ? 0.088 : 0.052;
        voiceGain.gain.setValueAtTime(0.0001, now);
        voiceGain.gain.linearRampToValueAtTime(peak, now + 2.2);
        voiceGain.gain.setValueAtTime(peak, now + barDuration - 0.8);
        voiceGain.gain.linearRampToValueAtTime(0.0001, now + barDuration + 2.6);

        oscMain.connect(voiceGain);
        oscWarm.connect(voiceGain);
        voiceGain.connect(musicFilter);

        activeOscs.add(oscMain);
        activeOscs.add(oscWarm);
        oscMain.onended = () => activeOscs.delete(oscMain);
        oscWarm.onended = () => activeOscs.delete(oscWarm);

        oscMain.start(now);
        oscWarm.start(now);
        oscMain.stop(now + barDuration + 2.8);
        oscWarm.stop(now + barDuration + 2.8);
      });

      // Restrained sparse melodic motif (3 notes across each 7.6s bar)
      const motifIndices = [
        { delayMs: 650, index: (barIndex * 2) % chord.motifPool.length, amp: 0.072 },
        { delayMs: 2850, index: (barIndex * 2 + 2) % chord.motifPool.length, amp: 0.082 },
        { delayMs: 5150, index: (barIndex + 3) % chord.motifPool.length, amp: 0.064 },
      ];

      motifIndices.forEach((entry) => {
        const t = window.setTimeout(() => {
          noteTimers.delete(t);
          triggerFeltNote(chord.motifPool[entry.index], entry.amp);
        }, entry.delayMs);
        noteTimers.add(t);
      });
    };

    const advanceBar = () => {
      if (!this.isPlaying || !this.ctx) return;
      const chord = CHORD_PROGRESSION[barIndex % CHORD_PROGRESSION.length];
      spawnPadChord(chord);
      barIndex += 1;
      barTimer = window.setTimeout(advanceBar, 7400);
    };

    advanceBar();

    this.musicCleanup = () => {
      if (barTimer) window.clearTimeout(barTimer);
      noteTimers.forEach((t) => window.clearTimeout(t));
      noteTimers.clear();
      activeOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already-stopped nodes
        }
      });
      activeOscs.clear();
      delay.disconnect();
      musicFilter.disconnect();
    };
  }

  teardownTexture() {
    if (this.textureCleanup) {
      try {
        this.textureCleanup();
      } catch {
        // Ignore teardown errors
      }
      this.textureCleanup = null;
    }
    this.activeTextureId = null;
  }

  buildRainLayer(ctx, target) {
    const source = ctx.createBufferSource();
    source.buffer = this.pinkNoiseBuffer;
    source.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 340;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1650;

    const gain = ctx.createGain();
    gain.gain.value = 0.24;

    source.connect(hp);
    hp.connect(lp);
    lp.connect(gain);
    gain.connect(target);
    source.start();

    let dropTimer = null;
    const scheduleDroplet = () => {
      if (!this.isPlaying || !this.ctx || this.activeTextureId !== "rain") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      const base = 700 + Math.random() * 480;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 1.25, now + 0.08);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.006, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(g);
      g.connect(target);
      osc.start(now);
      osc.stop(now + 0.16);
      dropTimer = window.setTimeout(scheduleDroplet, 900 + Math.random() * 1600);
    };
    dropTimer = window.setTimeout(scheduleDroplet, 600);

    return () => {
      if (dropTimer) window.clearTimeout(dropTimer);
      source.stop();
      source.disconnect();
    };
  }

  buildNightLayer(ctx, target) {
    const windSource = ctx.createBufferSource();
    windSource.buffer = this.pinkNoiseBuffer;
    windSource.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 310;
    bp.Q.value = 1.3;

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);

    const windGain = ctx.createGain();
    windGain.gain.value = 0.2;

    windSource.connect(bp);
    bp.connect(windGain);
    windGain.connect(target);
    windSource.start();
    lfo.start();

    let cricketTimer = null;
    const scheduleCricket = () => {
      if (!this.isPlaying || !this.ctx || this.activeTextureId !== "night") return;
      const now = ctx.currentTime;
      const baseFreq = 3500 + Math.random() * 260;
      for (let p = 0; p < 3; p += 1) {
        const start = now + p * 0.068;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = baseFreq;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.0055, start + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.048);
        osc.connect(g);
        g.connect(target);
        osc.start(start);
        osc.stop(start + 0.055);
      }
      cricketTimer = window.setTimeout(scheduleCricket, 2200 + Math.random() * 2800);
    };
    cricketTimer = window.setTimeout(scheduleCricket, 700);

    return () => {
      if (cricketTimer) window.clearTimeout(cricketTimer);
      windSource.stop();
      lfo.stop();
      windSource.disconnect();
      lfo.disconnect();
    };
  }

  buildForestLayer(ctx, target) {
    const leafSource = ctx.createBufferSource();
    leafSource.buffer = this.pinkNoiseBuffer;
    leafSource.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 980;
    bp.Q.value = 0.85;

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.13;
    const depth = ctx.createGain();
    depth.gain.value = 340;
    lfo.connect(depth);
    depth.connect(bp.frequency);

    const leafGain = ctx.createGain();
    leafGain.gain.value = 0.19;

    leafSource.connect(bp);
    bp.connect(leafGain);
    leafGain.connect(target);
    leafSource.start();
    lfo.start();

    let birdTimer = null;
    const scheduleBird = () => {
      if (!this.isPlaying || !this.ctx || this.activeTextureId !== "forest") return;
      const now = ctx.currentTime;
      const notes = 2;
      for (let n = 0; n < notes; n += 1) {
        const start = now + n * 0.15;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        const startFreq = 1480 + Math.random() * 440;
        const endFreq = startFreq * (Math.random() > 0.5 ? 1.18 : 0.88);
        osc.frequency.setValueAtTime(startFreq, start);
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + 0.09);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.008, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);
        osc.connect(g);
        g.connect(target);
        osc.start(start);
        osc.stop(start + 0.12);
      }
      birdTimer = window.setTimeout(scheduleBird, 2800 + Math.random() * 3400);
    };
    birdTimer = window.setTimeout(scheduleBird, 850);

    return () => {
      if (birdTimer) window.clearTimeout(birdTimer);
      leafSource.stop();
      lfo.stop();
      leafSource.disconnect();
      lfo.disconnect();
    };
  }

  applyTexturePreset(presetId) {
    if (!this.ctx || !this.textureGain) return;
    const now = this.ctx.currentTime;

    if (presetId === "calm") {
      this.textureGain.gain.cancelScheduledValues(now);
      this.textureGain.gain.setTargetAtTime(0.0001, now, 0.25);
      window.setTimeout(() => {
        if (this.preset === "calm") this.teardownTexture();
      }, 600);
      return;
    }

    if (this.activeTextureId === presetId && this.textureCleanup) {
      this.textureGain.gain.cancelScheduledValues(now);
      this.textureGain.gain.setTargetAtTime(1.0, now, 0.28);
      return;
    }

    this.teardownTexture();
    this.activeTextureId = presetId;

    const layerGain = this.ctx.createGain();
    layerGain.connect(this.textureGain);

    if (presetId === "rain") {
      this.textureCleanup = this.buildRainLayer(this.ctx, layerGain);
    } else if (presetId === "night") {
      this.textureCleanup = this.buildNightLayer(this.ctx, layerGain);
    } else if (presetId === "forest") {
      this.textureCleanup = this.buildForestLayer(this.ctx, layerGain);
    }

    this.textureGain.gain.cancelScheduledValues(now);
    this.textureGain.gain.setValueAtTime(0.0001, now);
    this.textureGain.gain.linearRampToValueAtTime(1.0, now + 0.85);
  }

  start(preset = this.preset, volume = this.volume) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    this.preset = preset;
    this.volume = volume;
    this.isPlaying = true;

    this.startOriginalMusicBed(ctx);
    this.applyTexturePreset(preset);

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.75);
    return true;
  }

  switchPreset(nextPreset) {
    this.preset = nextPreset;
    if (!this.isPlaying) return;
    // Smoothly blend only the environmental texture layer while keeping the music bed uninterrupted
    this.applyTexturePreset(nextPreset);
  }

  setVolume(nextVolume) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.volume, now, 0.08);
    }
  }

  stop() {
    this.isPlaying = false;
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);

    window.setTimeout(() => {
      if (!this.isPlaying) {
        if (this.musicCleanup) {
          this.musicCleanup();
          this.musicCleanup = null;
        }
        this.teardownTexture();
        if (this.ctx && this.ctx.state === "running") {
          this.ctx.suspend().catch(() => {});
        }
      }
    }, 360);
  }

  destroy() {
    this.isPlaying = false;
    if (this.musicCleanup) {
      this.musicCleanup();
      this.musicCleanup = null;
    }
    this.teardownTexture();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
