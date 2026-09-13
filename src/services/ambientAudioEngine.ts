/**
 * Ambient Audio Engine for AURA Restaurant
 * 
 * Generates an organic, subtle soundscape of a Michelin-starred gastronomic sanctuary:
 * - Discret jazz chords (mellow felt piano / rhodes voicings & warm walking bass)
 * - Gentle room murmurs & whispers (speech-formant filtered ambient room tone)
 * - Delicate cutlery & crystal wine glass clinks (high-Q resonant metallic & porcelain tinks)
 * - Interactive scroll responsiveness with volume swell and smooth fades
 */

interface SoundscapeOptions {
  volume: number; // 0 to 1
  isMuted: boolean;
}

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private jazzGain: GainNode | null = null;
  private murmurGain: GainNode | null = null;
  private clinksGain: GainNode | null = null;

  private isRunning = false;
  private currentVolume = 0.35;
  private isMuted = false;
  private jazzIntervalId: number | null = null;
  private clinkIntervalId: number | null = null;
  private murmurSource: AudioBufferSourceNode | null = null;

  private lastScrollTime = 0;
  private lastClinkTime = 0;
  private currentChordIndex = 0;

  // Sophisticated jazz chord voicings (frequencies in Hz)
  // Each chord has [bass, ...notes]
  private jazzChords = [
    // Dm9
    { bass: 73.42, notes: [349.23, 440.0, 523.25, 659.25] },
    // G13
    { bass: 49.0, notes: [349.23, 493.88, 659.25, 783.99] },
    // Cmaj9
    { bass: 65.41, notes: [329.63, 392.0, 493.88, 587.33] },
    // A7b9
    { bass: 55.0, notes: [329.63, 415.3, 523.25, 622.25] },
    // Fmaj9
    { bass: 87.31, notes: [349.23, 440.0, 523.25, 659.25] },
    // Em9
    { bass: 82.41, notes: [329.63, 392.0, 493.88, 739.99] },
  ];

  public init(options: Partial<SoundscapeOptions> = {}) {
    if (options.volume !== undefined) this.currentVolume = options.volume;
    if (options.isMuted !== undefined) this.isMuted = options.isMuted;
  }

  private getAudioContext(): AudioContext | null {
    if (this.ctx) return this.ctx;

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return null;

      this.ctx = new AudioContextClass();

      // Master output
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.currentVolume, this.ctx.currentTime);

      // Lowpass smoothing filter on master to ensure no harsh frequencies
      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.setValueAtTime(4500, this.ctx.currentTime);

      this.masterGain.connect(masterFilter);
      masterFilter.connect(this.ctx.destination);

      // Sub-busses
      this.jazzGain = this.ctx.createGain();
      this.jazzGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
      this.jazzGain.connect(this.masterGain);

      this.murmurGain = this.ctx.createGain();
      this.murmurGain.gain.setValueAtTime(0.22, this.ctx.currentTime);
      this.murmurGain.connect(this.masterGain);

      this.clinksGain = this.ctx.createGain();
      this.clinksGain.gain.setValueAtTime(0.28, this.ctx.currentTime);
      this.clinksGain.connect(this.masterGain);

      return this.ctx;
    } catch (e) {
      console.debug('AudioContext initialization failed', e);
      return null;
    }
  }

  public async start(): Promise<boolean> {
    const ctx = this.getAudioContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // User gesture required
        return false;
      }
    }

    if (this.isRunning) return true;
    this.isRunning = true;

    // Start murmur background
    this.startMurmurs();

    // Start jazz progression loop
    this.startJazzProgression();

    // Start occasional ambient cutlery & crystal pings
    this.startRandomClinks();

    this.updateGains();
    return true;
  }

  public pause() {
    this.isRunning = false;
    if (this.jazzIntervalId) {
      window.clearInterval(this.jazzIntervalId);
      this.jazzIntervalId = null;
    }
    if (this.clinkIntervalId) {
      window.clearInterval(this.clinkIntervalId);
      this.clinkIntervalId = null;
    }
    if (this.murmurSource) {
      try {
        this.murmurSource.stop();
        this.murmurSource.disconnect();
      } catch {
        // ignore
      }
      this.murmurSource = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
  }

  public setVolume(vol: number) {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    this.updateGains();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    this.updateGains();
  }

  public getVolume(): number {
    return this.currentVolume;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  private updateGains() {
    if (!this.masterGain || !this.ctx) return;
    const target = this.isMuted || !this.isRunning ? 0 : this.currentVolume;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
  }

  /**
   * Called when user scrolls on page.
   * Smoothly wakes up audio context and triggers subtle ambient touch.
   */
  public handleUserScroll(scrollVelocity: number = 0) {
    const now = Date.now();
    
    // Auto start on first scroll if suspended
    if (!this.isRunning && !this.isMuted) {
      this.start();
    } else if (this.ctx && this.ctx.state === 'suspended' && !this.isMuted) {
      this.ctx.resume().catch(() => {});
    }

    // Trigger subtle crystal clink on energetic scroll (debounced to avoid clustering)
    if (this.isRunning && !this.isMuted && Math.abs(scrollVelocity) > 12) {
      if (now - this.lastClinkTime > 3200) {
        this.lastClinkTime = now;
        this.playCutleryOrCrystalClink(0.2);
      }
    }

    this.lastScrollTime = now;
  }

  /**
   * Creates synthetic room tone with formant filters (human murmurs & whispers)
   */
  private startMurmurs() {
    if (!this.ctx || !this.murmurGain) return;

    try {
      const bufferSize = this.ctx.sampleRate * 4; // 4 seconds looped
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Pinkish noise with low frequency bias for warm room acoustic murmur
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99 * b0 + white * 0.05;
        b1 = 0.96 * b1 + white * 0.1;
        b2 = 0.88 * b2 + white * 0.15;
        data[i] = (b0 + b1 + b2) * 0.3;
      }

      this.murmurSource = this.ctx.createBufferSource();
      this.murmurSource.buffer = buffer;
      this.murmurSource.loop = true;

      // Formant filters to mimic gentle conversational murmurs (300Hz - 1800Hz)
      const formantFilter1 = this.ctx.createBiquadFilter();
      formantFilter1.type = 'bandpass';
      formantFilter1.frequency.setValueAtTime(480, this.ctx.currentTime);
      formantFilter1.Q.setValueAtTime(2.5, this.ctx.currentTime);

      const formantFilter2 = this.ctx.createBiquadFilter();
      formantFilter2.type = 'bandpass';
      formantFilter2.frequency.setValueAtTime(1450, this.ctx.currentTime);
      formantFilter2.Q.setValueAtTime(3.2, this.ctx.currentTime);

      // Gentle LFO to modulate murmurs subtly
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.18, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(120, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(formantFilter1.frequency);
      lfo.start();

      this.murmurSource.connect(formantFilter1);
      formantFilter1.connect(this.murmurGain);

      this.murmurSource.connect(formantFilter2);
      formantFilter2.connect(this.murmurGain);

      this.murmurSource.start();
    } catch (e) {
      console.debug('Murmur generation failed', e);
    }
  }

  /**
   * Generates a mellow jazz piano chord with acoustic bass note
   */
  private playJazzChord(chordIndex: number) {
    if (!this.ctx || !this.jazzGain || !this.isRunning) return;

    const chord = this.jazzChords[chordIndex % this.jazzChords.length];
    const now = this.ctx.currentTime;

    // 1. Acoustic upright bass note
    try {
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      const bassFilter = this.ctx.createBiquadFilter();

      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(280, now);

      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(chord.bass, now);

      bassGain.gain.setValueAtTime(0, now);
      bassGain.gain.linearRampToValueAtTime(0.24, now + 0.08);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 3.8);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(this.jazzGain);

      bassOsc.start(now);
      bassOsc.stop(now + 4.0);
    } catch {
      // ignore
    }

    // 2. Jazz chord keys (Mellow Felt Piano / Rhodes timbre)
    chord.notes.forEach((freq, idx) => {
      if (!this.ctx || !this.jazzGain) return;
      try {
        const osc = this.ctx.createOscillator();
        const oscHarmonic = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        // Subtle stagger for acoustic finger strumming
        const strum = idx * 0.035;
        const noteStart = now + strum;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(750, noteStart);
        filter.frequency.exponentialRampToValueAtTime(280, noteStart + 3.2);

        // Fundamental sine + soft triangle for body
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        oscHarmonic.type = 'triangle';
        oscHarmonic.frequency.setValueAtTime(freq * 2, noteStart);

        const harmonicGain = this.ctx.createGain();
        harmonicGain.gain.setValueAtTime(0.12, noteStart);
        oscHarmonic.connect(harmonicGain);
        harmonicGain.connect(filter);

        noteGain.gain.setValueAtTime(0, noteStart);
        noteGain.gain.linearRampToValueAtTime(0.09 / (idx * 0.2 + 1), noteStart + 0.06);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 3.6);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.jazzGain);

        osc.start(noteStart);
        oscHarmonic.start(noteStart);
        osc.stop(noteStart + 3.8);
        oscHarmonic.stop(noteStart + 3.8);
      } catch {
        // ignore
      }
    });

    // 3. Subtle brush swing cymbal stroke
    this.playBrushStroke(now + 0.05);
    this.playBrushStroke(now + 1.8);
  }

  /**
   * Soft brush snare/cymbal stroke in jazz swing meter
   */
  private playBrushStroke(time: number) {
    if (!this.ctx || !this.jazzGain) return;
    try {
      const bufferSize = this.ctx.sampleRate * 0.35;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.08));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(5000, time);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.03, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.jazzGain);

      noise.start(time);
      noise.stop(time + 0.35);
    } catch {
      // ignore
    }
  }

  /**
   * High crystalline resonant ping emulating fine crystal wine glasses or silver silverware
   */
  public playCutleryOrCrystalClink(intensity: number = 0.25) {
    if (!this.ctx || !this.clinksGain || !this.isRunning) return;

    try {
      const now = this.ctx.currentTime;
      // Realistic frequencies for fine crystal stemware & silverware on porcelain
      const frequencies = [2850, 3420, 4280, 5160];
      const primaryFreq = frequencies[Math.floor(Math.random() * frequencies.length)];
      const harmonicFreq = primaryFreq * 1.62; // inharmonic bell ratio

      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const bandpass = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(primaryFreq, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(harmonicFreq, now);

      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(primaryFreq, now);
      bandpass.Q.setValueAtTime(18, now); // Sharp resonant ring

      const peakGain = Math.min(0.18, intensity * 0.4);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.003); // Instant acoustic strike
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55); // Natural crystalline ringdown

      osc.connect(bandpass);
      osc2.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(this.clinksGain);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.6);
      osc2.stop(now + 0.6);
    } catch (e) {
      console.debug('Clink playback skipped', e);
    }
  }

  private startJazzProgression() {
    this.playJazzChord(this.currentChordIndex);
    this.currentChordIndex = (this.currentChordIndex + 1) % this.jazzChords.length;

    // Slow, languid jazz chord progression every ~3.6 seconds
    this.jazzIntervalId = window.setInterval(() => {
      this.playJazzChord(this.currentChordIndex);
      this.currentChordIndex = (this.currentChordIndex + 1) % this.jazzChords.length;
    }, 3600);
  }

  private startRandomClinks() {
    // Occasional delicate cutlery / wine glass touch every 7 to 15 seconds
    this.clinkIntervalId = window.setInterval(() => {
      if (Math.random() > 0.3) {
        this.playCutleryOrCrystalClink(0.18 + Math.random() * 0.12);
      }
    }, 8500);
  }
}

export const ambientAudio = new AmbientAudioEngine();
