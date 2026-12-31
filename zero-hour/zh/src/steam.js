// Steam 桥接层：Electron 内走 Steamworks IPC，浏览器内自动降级为本地存档
// 这样同一份游戏代码既能直接浏览器试玩，也能打包上 Steam

const ACHIEVEMENTS = {
  FIRST_KILL: { name: '系统上线', desc: '击毁第一个敌方单位' },
  KILL_100: { name: '清场专家', desc: '单局击毁 100 个敌人' },
  KILL_500: { name: '零时收割者', desc: '单局击毁 500 个敌人' },
  COMBO_25: { name: '连锁反应', desc: '达成 25 连杀' },
  COMBO_60: { name: '不可阻挡', desc: '达成 60 连杀' },
  BULLET_TIME_10: { name: '时间操控者', desc: '单局累计开启子弹时间 10 秒' },
  DASH_50: { name: '残影漫步', desc: '单局冲刺 50 次' },
  BOSS_DOWN: { name: '斩首协议', desc: '击败首个 Boss' },
  WAVE_10: { name: '第十波幸存者', desc: '存活至第 10 波' },
  UPGRADE_5: { name: '武装到牙齿', desc: '单局选择 5 次升级' },
  SCORE_50K: { name: '五十万霓虹', desc: '单局得分突破 50,000' },
  DAILY_DONE: { name: '每日协议', desc: '完成一次每日挑战' }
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
