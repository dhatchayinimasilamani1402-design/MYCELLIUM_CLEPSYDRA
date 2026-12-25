/**
 * Procedural Web Audio API sound effects for Clepsydra.
 * Zero external audio files required.
 */
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  _tone(type, startFreq, endFreq, duration, volume = 0.16, delay = 0) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  jump() {
    this._tone('sine', 260, 520, 0.13, 0.14);
    this._tone('triangle', 190, 340, 0.09, 0.06);
  }

  bounce() {
    this._tone('sine', 220, 740, 0.22, 0.18);
    this._tone('triangle', 330, 880, 0.16, 0.08, 0.03);
  }

  shard(comboIndex = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const base = scale[comboIndex % scale.length];
    this._tone('sine', base, base * 1.02, 0.22, 0.15);
    this._tone('triangle', base * 2, base * 2.02, 0.14, 0.07, 0.04);
  }

  crumble() {
    this._tone('sawtooth', 140, 65, 0.18, 0.09);
  }

  hurt() {
    this._tone('sawtooth', 220, 80, 0.28, 0.18);
    this._tone('square', 130, 55, 0.22, 0.08, 0.02);
  }

  portalOpen() {
    this._tone('sine', 440, 660, 0.25, 0.12);
    this._tone('sine', 660, 880, 0.28, 0.12, 0.1);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._tone('triangle', f, f, 0.32, 0.15, i * 0.09);
    });
  }

  click() {
    this._tone('sine', 640, 480, 0.06, 0.08);
  }
}

window.SoundFX = SoundFX;
