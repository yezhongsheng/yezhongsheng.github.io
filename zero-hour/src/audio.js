// 程序化合成器音频引擎：无需外部音频文件，Steam 打包体积更小
// Synthwave BGM + 雨声氛围 + 交互音效

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.running = false;
    this.fever = false;
    this.step = 0;
    this.nextNoteTime = 0;
    this.timer = null;
    this.rainNode = null;
    this.rainGain = null;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.85;
    this.master.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.32;
    this.musicGain.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.7;
    this.sfxGain.connect(this.master);

    this._startRain();
  }

  _startRain() {
    if (!this.ctx) return;
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.6;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.14;
    src.connect(filter);
    filter.connect(this.rainGain);
    this.rainGain.connect(this.master);
    src.start();
    this.rainNode = src;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.03);
    }
    return this.muted;
  }

  setFever(on) {
    this.fever = on;
  }

  startMusic() {
    this.unlock();
    if (!this.ctx || this.running) return;
    this.running = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.timer = setInterval(() => this._schedule(), 60);
  }

  stopMusic() {
    this.running = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  _schedule() {
    if (!this.ctx || !this.running) return;
    const stepDur = 60 / (this.fever ? 154 : 128) / 4; // 16分音符
    while (this.nextNoteTime < this.ctx.currentTime + 0.18) {
      this._playStep(this.step, this.nextNoteTime, stepDur);
      this.nextNoteTime += stepDur;
      this.step = (this.step + 1) % 32;
    }
  }

  _playStep(step, t, dur) {
    // 小调 Synthwave 和弦进行: Am - F - C - G
    const bassRoots = [55, 55, 43.65, 43.65, 65.41, 65.41, 49, 49];
    const bar = Math.floor(step / 4) % 8;
    const root = bassRoots[bar];

    if (step % 2 === 0) {
      this._tone(root, t, dur * 1.6, 'sawtooth', 0.17, this.musicGain, 320);
    }
    if (step % 4 === 0) {
      this._noise(t, 0.045, 0.045, this.musicGain, 6500);
    }
    if (step % 4 === 2) {
      this._noise(t, 0.09, 0.03, this.musicGain, 2200);
    }

    // 琶音
    const arpScale = [0, 3, 7, 10, 12, 7, 3, 10];
    const intervals = [0, 0, -5, -5, 5, 5, -2, -2];
    const base = root * 4 * Math.pow(2, intervals[bar] / 12);
    const freq = base * Math.pow(2, arpScale[step % 8] / 12);
    if (this.fever || step % 2 === 1) {
      this._tone(freq, t, dur * 0.85, 'triangle', this.fever ? 0.12 : 0.075, this.musicGain);
    }
  }

  _tone(freq, time, dur, type, vol, dest, filterFreq = 0, slideTo = 0) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), time + dur);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    if (filterFreq) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filterFreq;
      osc.connect(f);
      f.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(dest || this.sfxGain);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  _noise(time, dur, vol, dest, hp = 1000) {
    if (!this.ctx) return;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = hp;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest || this.sfxGain);
    src.start(time);
  }

  sfx(name, opt = {}) {
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    switch (name) {
      case 'catch': {
        const combo = Math.min(opt.combo || 0, 24);
        const f = 330 * Math.pow(2, combo / 24);
        this._tone(f, t, 0.11, 'triangle', 0.28, this.sfxGain, 0, f * 1.35);
        this._tone(f * 2, t + 0.02, 0.07, 'sine', 0.1);
        break;
      }
      case 'wild': {
        this._tone(523, t, 0.12, 'triangle', 0.25);
        this._tone(784, t + 0.06, 0.14, 'triangle', 0.25);
        this._tone(1046, t + 0.12, 0.18, 'sine', 0.2);
        break;
      }
      case 'serve': {
        this._tone(392, t, 0.1, 'square', 0.16, this.sfxGain, 1800);
        this._tone(523, t + 0.07, 0.12, 'square', 0.16, this.sfxGain, 1800);
        this._tone(659, t + 0.14, 0.2, 'triangle', 0.24);
        break;
      }
      case 'perfect': {
        [523, 659, 784, 1046, 1318].forEach((f, i) => {
          this._tone(f, t + i * 0.055, 0.26, 'triangle', 0.22);
        });
        break;
      }
      case 'wrong': {
        this._tone(180, t, 0.22, 'sawtooth', 0.22, this.sfxGain, 900, 90);
        this._noise(t, 0.12, 0.12, this.sfxGain, 300);
        break;
      }
      case 'burn': {
        this._tone(120, t, 0.35, 'sawtooth', 0.3, this.sfxGain, 600, 45);
        this._noise(t, 0.28, 0.2, this.sfxGain, 200);
        break;
      }
      case 'fever': {
        [220, 330, 440, 660, 880].forEach((f, i) =>
          this._tone(f, t + i * 0.04, 0.45, 'sawtooth', 0.14, this.sfxGain, 2200)
        );
        break;
      }
      case 'upgrade': {
        [440, 554, 659, 880].forEach((f, i) =>
          this._tone(f, t + i * 0.07, 0.3, 'triangle', 0.22)
        );
        break;
      }
      case 'click': {
        this._tone(660, t, 0.05, 'sine', 0.14);
        break;
      }
      case 'gameover': {
        [392, 349, 311, 220].forEach((f, i) =>
          this._tone(f, t + i * 0.16, 0.42, 'sawtooth', 0.15, this.sfxGain, 1200)
        );
        break;
      }
      case 'achievement': {
        [784, 988, 1175].forEach((f, i) =>
          this._tone(f, t + i * 0.09, 0.35, 'sine', 0.24)
        );
        break;
      }
      // ---- ZERO HOUR 3D Fire音效 ----
      case 'shoot': {
        const pitch = opt.pitch || 1;
        this._tone(720 * pitch, t, 0.075, 'sawtooth', 0.12, this.sfxGain, 2600, 240 * pitch);
        this._noise(t, 0.03, 0.035, this.sfxGain, 3200);
        break;
      }
      case 'laser': {
        this._tone(980, t, 0.22, 'sawtooth', 0.16, this.sfxGain, 4000, 180);
        this._tone(1960, t, 0.18, 'sine', 0.08);
        break;
      }
      case 'hit': {
        this._tone(240 + Math.random() * 80, t, 0.05, 'square', 0.09, this.sfxGain, 1600, 120);
        break;
      }
      case 'explode': {
        this._tone(130, t, 0.28, 'sawtooth', 0.24, this.sfxGain, 700, 38);
        this._noise(t, 0.22, 0.22, this.sfxGain, 250);
        break;
      }
      case 'dash': {
        this._tone(220, t, 0.22, 'sine', 0.2, this.sfxGain, 0, 880);
        this._noise(t, 0.16, 0.12, this.sfxGain, 900);
        break;
      }
      case 'slowmo': {
        this._tone(440, t, 0.35, 'sine', 0.18, this.sfxGain, 0, 110);
        this._tone(220, t + 0.04, 0.4, 'triangle', 0.12, this.sfxGain, 0, 55);
        break;
      }
      case 'levelup': {
        [440, 554, 659, 880, 1108].forEach((f, i) =>
          this._tone(f, t + i * 0.06, 0.32, 'triangle', 0.2)
        );
        break;
      }
      case 'boss': {
        [110, 146, 110, 98].forEach((f, i) =>
          this._tone(f, t + i * 0.22, 0.45, 'sawtooth', 0.22, this.sfxGain, 800)
        );
        this._noise(t, 0.7, 0.14, this.sfxGain, 120);
        break;
      }
      case 'pickup': {
        this._tone(880 + Math.random() * 220, t, 0.06, 'sine', 0.06);
        break;
      }
      case 'hurt': {
        this._tone(160, t, 0.24, 'sawtooth', 0.26, this.sfxGain, 900, 60);
        this._noise(t, 0.16, 0.16, this.sfxGain, 400);
        break;
      }
    }
  }
}

window.SoundEngine = SoundEngine;
