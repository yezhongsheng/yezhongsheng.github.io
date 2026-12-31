// Steam 桥接层：Electron 内走 Steamworks IPC，浏览器内自动降级为本地Profile
// 这样同一份游戏代码既能直接浏览器试玩，也能打包上 Steam

const ACHIEVEMENTS = {
  FIRST_KILL: { name: 'System Online', desc: 'Destroy your first enemy unit' },
  KILL_100: { name: 'Crowd Sweeper', desc: 'Destroy 100 enemies in one run' },
  KILL_500: { name: 'Zero Hour Reaper', desc: 'Destroy 500 enemies in one run' },
  COMBO_25: { name: 'Chain Reaction', desc: 'Reach a 25 kill combo' },
  COMBO_60: { name: 'Unstoppable', desc: 'Reach a 60 kill combo' },
  BULLET_TIME_10: { name: 'Time Bender', desc: 'Use Bullet Time for 10s in one run' },
  DASH_50: { name: 'Afterimage Walk', desc: 'Dash 50 times in one run' },
  BOSS_DOWN: { name: 'Decapitation Protocol', desc: 'Defeat your first Boss' },
  WAVE_10: { name: 'Wave 10 Survivor', desc: 'Survive to Wave 10' },
  UPGRADE_5: { name: 'Fully Armed', desc: 'Pick 5 upgrades in one run' },
  SCORE_50K: { name: 'Half-Million Neon', desc: 'Score over 50,000 in one run' },
  DAILY_DONE: { name: 'Daily Protocol', desc: 'Complete one Daily Seed run' }
};

const LS_PREFIX = 'neonramen.v1.';

class SteamBridge {
  constructor(onToast) {
    this.onToast = onToast || (() => {});
    this.ipc = window.steamBridge || null;
    this.unlocked = this._readLocal('achievements', {});
    this.stats = this._readLocal('stats', {
      TOTAL_SERVED: 0,
      TOTAL_SCORE: 0,
      BEST_SCORE: 0,
      BEST_COMBO: 0,
      TOTAL_RUNS: 0,
      TOTAL_PERFECT: 0
    });
    this.scores = this._readLocal('scores', []);
  }

  _readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  _writeLocal(key, value) {
    try {
      localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
    } catch {
      // 隐私模式下忽略
    }
  }

  get isSteam() {
    return !!(this.ipc && this.ipc.isSteam);
  }

  getAchievementList() {
    return Object.entries(ACHIEVEMENTS).map(([id, a]) => ({
      id,
      ...a,
      unlocked: !!this.unlocked[id]
    }));
  }

  unlockAchievement(id) {
    if (!ACHIEVEMENTS[id] || this.unlocked[id]) return false;
    this.unlocked[id] = true;
    this._writeLocal('achievements', this.unlocked);
    if (this.ipc) this.ipc.unlockAchievement(id);
    this.onToast(ACHIEVEMENTS[id].name, ACHIEVEMENTS[id].desc);
    return true;
  }

  addStat(id, delta) {
    this.stats[id] = (this.stats[id] || 0) + delta;
    this._writeLocal('stats', this.stats);
    if (this.ipc) this.ipc.setStat(id, this.stats[id]);
    return this.stats[id];
  }

  setMaxStat(id, value) {
    if ((this.stats[id] || 0) >= value) return this.stats[id];
    this.stats[id] = value;
    this._writeLocal('stats', this.stats);
    if (this.ipc) this.ipc.setStat(id, value);
    return value;
  }

  submitScore(score, daily) {
    const entry = {
      score,
      daily: !!daily,
      date: new Date().toISOString().slice(0, 10),
      ts: Date.now()
    };
    this.scores.push(entry);
    this.scores.sort((a, b) => b.score - a.score);
    this.scores = this.scores.slice(0, 20);
    this._writeLocal('scores', this.scores);
    if (this.ipc) this.ipc.submitScore(score, daily ? 'DAILY_BOARD' : 'BEST_SCORE_BOARD');
    return entry;
  }

  getBestScore() {
    return this.stats.BEST_SCORE || 0;
  }

  saveCloud(key, value) {
    this._writeLocal('cloud.' + key, value);
    if (this.ipc) this.ipc.saveCloud(key, JSON.stringify(value));
  }

  loadCloud(key) {
    return this._readLocal('cloud.' + key, null);
  }
}

window.SteamBridge = SteamBridge;
