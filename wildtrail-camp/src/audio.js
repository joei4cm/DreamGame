export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.stepTimer = 0;
  }
  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }
  tone(freq, dur = 0.12, type = 'sine', vol = 0.08, slideTo = null, delay = 0) {
    const c = this.ensure();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
  greeting(index) {
    const pitch = [380, 515, 214][index];
    for (const [i, vowel] of [1, 1.38, 1.13].entries()) {
      const f = pitch * vowel;
      this.tone(f, .113, 'triangle', .054, f * .83, .121 * i);
      this.tone(f * 2.03, .069, 'sine', .014, f * 2.2, .121 * i);
    }
  }
  step() { this.tone(130 + Math.random() * 30, 0.05, 'triangle', 0.03, 72); }
  gather() {
    this.tone(520, 0.09, 'sine', 0.08, 740);
    this.tone(780, 0.12, 'triangle', 0.06, 980, 0.06);
  }
  petSound(kind) {
    if (kind === 'fox') {
      this.tone(680, 0.08, 'triangle', 0.07, 960);
      this.tone(860, 0.1, 'sine', 0.06, 1200, 0.07);
    } else if (kind === 'shiba') {
      this.tone(360, 0.09, 'sawtooth', 0.04, 480);
      this.tone(520, 0.08, 'triangle', 0.05, 420, 0.09);
    } else {
      this.tone(580, 0.16, 'sine', 0.06, 760);
      this.tone(640, 0.14, 'sine', 0.05, 500, 0.14);
    }
  }
  eat() {
    this.tone(320, 0.07, 'triangle', 0.06, 410);
    this.tone(370, 0.07, 'triangle', 0.06, 470, 0.1);
    this.tone(540, 0.14, 'sine', 0.07, 680, 0.2);
  }
  cook() {
    [392, 493.88, 587.33, 783.99].forEach((n, i) => this.tone(n, 0.18, 'triangle', 0.07, null, i * 0.07));
  }
  discover() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.tone(n, 0.34, 'sine', 0.08, null, i * 0.09));
  }
  levelUp() {
    [440, 554.37, 659.25, 880, 1108.73].forEach((n, i) => this.tone(n, 0.28, 'triangle', 0.08, null, i * 0.08));
  }
  splash() {
    this.tone(280, 0.12, 'sine', 0.09, 120);
    this.tone(640, 0.14, 'sine', 0.06, 980, 0.05);
  }
}
