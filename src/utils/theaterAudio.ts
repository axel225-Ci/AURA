/**
 * Web Audio API synthesizer for theater curtain atmosphere
 * Generates an organic, warm acoustic harp / orchestral chime chord
 * without external audio dependencies.
 */
export function playCurtainChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;
    // Harmonic warm golden chord frequencies: F3, C4, F4, A4, C5, E5, G5
    const freqs = [174.61, 261.63, 349.23, 440.0, 523.25, 659.25, 783.99];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Warm lowpass filter to emulate velvet acoustic damping
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 2.5);

      // Mix between sine and triangle for bell/harp warmth
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      const stagger = idx * 0.08;
      const startTime = now + stagger;

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.08 / (idx * 0.4 + 1), startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 3.0);
    });
  } catch (e) {
    // Non-blocking fallback if browser policy blocks audio
    console.debug('Curtain audio skipped', e);
  }
}
