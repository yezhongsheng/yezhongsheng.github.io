/* ============================================================
   ZERO HOUR V2 · 内容目录 (Catalog)
   角色 / 武器 / 机甲皮肤 / 竞技场主题 / 战前增益 / 充值档位 / 画质预设
   所有数值集中定义，便于后续平衡与 Steam 后台同步
   ============================================================ */
(function () {
  'use strict';

  // ---------- 角色 ----------
  // mods: hp / speed / damage / fireRate / chronoDrain / chronoRegen / crit / dashCd / shield / dmgTaken / shockwave / slowScale
  const CHARACTERS = [
    {
      id: 'vanguard', name: '先锋 · 零号', en: 'VANGUARD 00', icon: '🛡️', color: 'cyan',
      tagline: '标准制式机甲，全属性均衡', price: { cr: 0, core: 0 },
      desc: '为 First Response 小队设计的量产型机体，稳定、可靠、没有短板。',
      mods: { hp: 100, speed: 1, damage: 1, fireRate: 1, chronoDrain: 1, chronoRegen: 1, crit: 0, dashCd: 1, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.24 },
      passive: '均衡性能 · 无额外惩罚'
    },
    {
      id: 'phantom', name: '幽影 · K', en: 'PHANTOM K', icon: '🗡️', color: 'pink',
      tagline: '极速突进，暴击流核心', price: { cr: 1200, core: 0 },
      desc: '实验型轻量机体，牺牲部分装甲换取爆发机动与精准打击能力。',
      mods: { hp: 85, speed: 1.22, damage: 1.05, fireRate: 1.08, chronoDrain: 0.72, chronoRegen: 1.1, crit: 0.12, dashCd: 0.72, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.24 },
      passive: '移速 +22% · 冲刺冷却 -28% · 暴击 +12% · 时停消耗 -28%'
    },
    {
      id: 'bastion', name: '壁垒 · 泰坦', en: 'BASTION TITAN', icon: '🏰', color: 'gold',
      tagline: '重甲护盾，冲击波范围翻倍', price: { cr: 2200, core: 0 },
      desc: '正面硬吃弹幕的移动堡垒，靠近敌人时冲击波能一次清空半屏。',
      mods: { hp: 165, speed: 0.86, damage: 1, fireRate: 0.95, chronoDrain: 1.05, chronoRegen: 1, crit: 0, dashCd: 1.15, shield: 55, dmgTaken: 0.85, shockwave: 1.45, slowScale: 0.24 },
      passive: 'HP 165 · 初始护盾 55 · 受伤 -15% · 冲击波范围 +45%'
    },
    {
      id: 'chronarch', name: '时裁 · 永', en: 'CHRONARCH AEON', icon: '⏱️', color: 'cyan',
      tagline: '子弹时间专精，越打越强', price: { cr: 0, core: 28 },
      desc: '搭载非法时间核心的机体。敌人几乎凝固，而你依旧锋利。',
      mods: { hp: 95, speed: 1.04, damage: 1.08, fireRate: 1, chronoDrain: 0.62, chronoRegen: 1.4, crit: 0.05, dashCd: 0.95, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.15, chronoDamage: 1.4, killEnergy: 2 },
      passive: '时停消耗 -38% · 敌人减速至 15% · 时停中伤害 +40% · 击杀回能翻倍'
    },
    {
      id: 'nova', name: '新星 · 艾', en: 'NOVA A.I.', icon: '☄️', color: 'pink',
      tagline: '超高火力，玻璃大炮', price: { cr: 0, core: 38 },
      desc: '把反应炉全部接进主炮，用火力密度代替一切防御。',
      mods: { hp: 90, speed: 1.08, damage: 1.28, fireRate: 1.18, chronoDrain: 1, chronoRegen: 1, crit: 0.08, dashCd: 1, shield: 0, dmgTaken: 1.1, shockwave: 1, slowScale: 0.24, shieldRegen: 0.5 },
      passive: '伤害 +28% · 射速 +18% · 暴击 +8% · 受伤 +10%'
    }
  ];

  // ---------- 武器 ----------
  // 战斗中按 Q 在主/副武器间切换；两把武器都可以是已解锁的任意武器
  const WEAPONS = [
    {
      id: 'pulse', name: '脉冲步枪 MK-I', en: 'PULSE RIFLE', icon: '🔫', color: 'cyan', hex: 0x00e5ff,
      tagline: '精准均衡的制式主炮', price: { cr: 0, core: 0 },
      desc: '单发稳定、弹速快、无后坐力，适合所有流派。',
      stats: { dmg: 15, cd: 0.145, count: 1, spread: 0, speed: 56, pierce: 0, explosive: 0, size: 0.8, len: 1.8 },
      perk: '全能均衡'
    },
    {
      id: 'scatter', name: '风暴散射炮', en: 'STORM SCATTER', icon: '💥', color: 'pink', hex: 0xff2e7e,
      tagline: '近距清空一片敌群', price: { cr: 950, core: 0 },
      desc: '一次喷出 6 枚扇形弹丸，配合多重散射与爆裂弹头效果拔群。',
      stats: { dmg: 9, cd: 0.29, count: 6, spread: 0.115, speed: 48, pierce: 0, explosive: 0, size: 0.62, len: 1.3 },
      perk: '6 弹扇形齐射'
    },
    {
      id: 'rail', name: '磁轨狙击枪', en: 'RAIL LANCE', icon: '🎯', color: 'gold', hex: 0xffd166,
      tagline: '一发贯穿整列敌人', price: { cr: 1500, core: 0 },
      desc: '高初速穿甲弹，天然穿透 +2，专治重甲与 Boss。',
      stats: { dmg: 68, cd: 0.60, count: 1, spread: 0, speed: 96, pierce: 2, explosive: 0, size: 0.6, len: 3.6 },
      perk: '穿透 +2 · 单发 68 伤害'
    },
    {
      id: 'vulcan', name: '火神加特林', en: 'VULCAN GATLING', icon: '🔥', color: 'gold', hex: 0xff9f1c,
      tagline: '越打越快的持续压制', price: { cr: 0, core: 22 },
      desc: '六管旋转炮，持续开火 2 秒后进入超频，射速提升至 1.7 倍。',
      stats: { dmg: 5.2, cd: 0.058, count: 1, spread: 0.075, speed: 62, pierce: 0, explosive: 0, size: 0.55, len: 1.5, ramp: true },
      perk: '持续开火自动超频 · 射速 +70%'
    },
    {
      id: 'arc', name: '电弧发射器', en: 'ARC CASTER', icon: '⚡', color: 'pink', hex: 0xc77dff,
      tagline: '命中自动连锁放电', price: { cr: 0, core: 30 },
      desc: '高压电弧弹，命中必定触发 2 次连锁闪电，清群效率极高。',
      stats: { dmg: 22, cd: 0.25, count: 1, spread: 0.02, speed: 64, pierce: 0, explosive: 0, size: 0.75, len: 1.6, arc: 2 },
      perk: '必触发 2 跳连锁闪电'
    },
    {
      id: 'nova', name: '新星榴弹炮', en: 'NOVA LAUNCHER', icon: '🧨', color: 'cyan', hex: 0x5ef2c8,
      tagline: '范围爆破，弹幕清场', price: { cr: 0, core: 35 },
      desc: '低速高爆榴弹，命中产生半径 4.2 的冲击波，炸散贴脸敌群。',
      stats: { dmg: 34, cd: 0.42, count: 1, spread: 0.03, speed: 40, pierce: 0, explosive: 2, size: 1.15, len: 1.2 },
      perk: '自带 4.2 米范围爆炸'
    }
  ];

  // ---------- 机甲皮肤 ----------
  const SKINS = [
    { id: 'neon',    name: '霓虹青',   en: 'NEON CYAN',     icon: '💠', color: 'cyan',  price: { cr: 0, core: 0 },  body: 0x00e5ff, core: 0x7df9ff, trail: 0x00e5ff, thruster: 0xff9f1c, emissive: 0.55 },
    { id: 'crimson', name: '猩红脉冲', en: 'CRIMSON PULSE', icon: '❤️', color: 'pink',  price: { cr: 600, core: 0 },  body: 0xff2e7e, core: 0xffb3d1, trail: 0xff2e7e, thruster: 0xffd166, emissive: 0.75 },
    { id: 'gilded',  name: '黄金协议', en: 'GILDED PROTO',  icon: '👑', color: 'gold',  price: { cr: 1400, core: 0 }, body: 0xffd166, core: 0xfff3c4, trail: 0xffd166, thruster: 0xff9f1c, emissive: 0.85 },
    { id: 'void',    name: '暗物质',   en: 'DARK MATTER',   icon: '🕳️', color: 'pink',  price: { cr: 0, core: 18 },  body: 0x9d4edd, core: 0xe0aaff, trail: 0x9d4edd, thruster: 0x5ef2c8, emissive: 0.95 },
    { id: 'holo',    name: '全息幻彩', en: 'HOLO PRISM',    icon: '🌈', color: 'cyan',  price: { cr: 0, core: 26 },  body: 0x5ef2c8, core: 0xffffff, trail: 0xff2e7e, thruster: 0x00e5ff, emissive: 1.05, prism: true },
    { id: 'sakura',  name: '赛博樱花', en: 'CYBER SAKURA',  icon: '🌸', color: 'pink',  price: { cr: 0, core: 32 },  body: 0xff85c0, core: 0xffe5f1, trail: 0xff85c0, thruster: 0xffd166, emissive: 0.80 }
  ];

  // ---------- 竞技场主题 ----------
  const ARENAS = [
    { id: 'sector07', name: 'SECTOR 07 · 霓虹', icon: '🌃', color: 'cyan', price: { cr: 0, core: 0 },
      bg: 0x050512, fog: 0x07071a, floor: 0x0a0a1e, grid1: 0x00e5ff, grid2: 0x1e2a58, edge: 0xff2e7e, ringA: 0x00e5ff, ringB: 0xff2e7e, dust: 0x66e8ff, lightA: 0x00e5ff, lightB: 0xff2e7e },
    { id: 'redzone', name: '赤红警戒区', icon: '🚨', color: 'pink', price: { cr: 900, core: 0 },
      bg: 0x12040c, fog: 0x1c0612, floor: 0x1d0a16, grid1: 0xff2e7e, grid2: 0x4a1836, edge: 0xff9f1c, ringA: 0xff2e7e, ringB: 0xffd166, dust: 0xff9f1c, lightA: 0xff2e7e, lightB: 0xff9f1c },
    { id: 'abyss', name: '深空幽蓝', icon: '🌌', color: 'cyan', price: { cr: 0, core: 20 },
      bg: 0x020814, fog: 0x041020, floor: 0x06162a, grid1: 0x5ef2c8, grid2: 0x163a55, edge: 0x5ef2c8, ringA: 0x5ef2c8, ringB: 0x00b4d8, dust: 0xa0f5ff, lightA: 0x5ef2c8, lightB: 0x00b4d8 },
    { id: 'sakurabay', name: '樱花夜市', icon: '🏮', color: 'gold', price: { cr: 0, core: 28 },
      bg: 0x100718, fog: 0x1a0b24, floor: 0x1a1026, grid1: 0xff85c0, grid2: 0x3d224f, edge: 0xffd166, ringA: 0xff85c0, ringB: 0xffd166, dust: 0xffd6ec, lightA: 0xff85c0, lightB: 0xffd166 }
  ];

  // ---------- 战前增益（消耗品） ----------
  const BOOSTS = [
    { id: 'medkit', name: '纳米修复包', icon: '🩹', color: 'cyan', price: { cr: 300, core: 0 }, desc: '开局额外 +40 装甲上限并回满', value: 40, tag: '生存' },
    { id: 'overclock', name: '超频启动器', icon: '⚡', color: 'gold', price: { cr: 0, core: 8 }, desc: '开局自带 1 级「超频扳机」与「高能弹头」', tag: '火力' },
    { id: 'chrono_cell', name: '时停蓄电池', icon: '⏳', color: 'pink', price: { cr: 0, core: 10 }, desc: '开局时停能量 100% 且消耗 -20%（整局）', tag: '时停' },
    { id: 'double_xp', name: '双倍数据晶片', icon: '🧬', color: 'cyan', price: { cr: 0, core: 12 }, desc: '本局经验获取 ×1.5，升级速度大幅提升', tag: '成长' }
  ];

  // ---------- 充值档位（服务端以此表为准，严禁客户端传金额） ----------
  const TOPUPS = [
    { id: 't1',   rmb: 1,   core: 10,   bonus: 0,   tag: '体验' },
    { id: 't6',   rmb: 6,   core: 60,   bonus: 0,   tag: '' },
    { id: 't30',  rmb: 30,  core: 300,  bonus: 30,  tag: '热门' },
    { id: 't68',  rmb: 68,  core: 680,  bonus: 90,  tag: '超值' },
    { id: 't128', rmb: 128, core: 1280, bonus: 220, tag: '' },
    { id: 't328', rmb: 328, core: 3280, bonus: 700, tag: '推荐' },
    { id: 't648', rmb: 648, core: 6480, bonus: 1600, tag: '至尊' }
  ];

  // ---------- 永久装备（经典养成，可升级，真实影响战斗数值） ----------
  const EQUIPMENT = [
    { id: 'armor_core',  name: '纳米装甲核心', en: 'ARMOR CORE',   icon: '🛡️', color: 'cyan', desc: '每级 +18 最大装甲',               per: 'HP +18 / 级',       max: 5, costs: [ [350, 0], [800, 0], [1600, 0], [3200, 6], [6000, 12] ] },
    { id: 'gun_barrel',  name: '聚能炮管',     en: 'FOCUS BARREL', icon: '🔫', color: 'pink', desc: '每级 +8% 全武器伤害',            per: 'DMG +8% / 级',      max: 5, costs: [ [400, 0], [900, 0], [1800, 0], [3400, 8], [6800, 14] ] },
    { id: 'shield_gen',  name: '护盾发生器',   en: 'SHIELD GEN',   icon: '⚡', color: 'gold', desc: '每级 +12 开局护盾上限',          per: 'SHD +12 / 级',      max: 5, costs: [ [380, 0], [860, 0], [1700, 0], [3200, 6], [6200, 12] ] },
    { id: 'chrono_cap',  name: '时停电容',     en: 'CHRONO CAP',   icon: '⏱️', color: 'cyan', desc: '每级时停消耗 -8%、回能 +10%',     per: '时停效率 +8% / 级', max: 5, costs: [ [450, 0], [1000, 0], [2000, 0], [3800, 8], [7200, 16] ] },
    { id: 'crit_chip',   name: '过载暴击芯片', en: 'CRIT CHIP',    icon: '🎯', color: 'pink', desc: '每级 +4% 暴击率（暴击双倍伤害）', per: 'CRIT +4% / 级',     max: 5, costs: [ [420, 0], [950, 0], [1900, 0], [3600, 8], [7000, 15] ] },
    { id: 'thruster',    name: '矢量推进器',   en: 'THRUSTER',     icon: '🚀', color: 'gold', desc: '每级 +5% 移速、冲刺冷却 -5%',     per: 'MOBILITY +5% / 级', max: 5, costs: [ [360, 0], [820, 0], [1650, 0], [3100, 6], [5900, 12] ] },
    { id: 'magnet_coil', name: '数据磁吸线圈', en: 'MAGNET COIL',  icon: '🧲', color: 'cyan', desc: '每级拾取范围 +25%、经验 +8%',    per: 'XP +8% / 级',       max: 5, costs: [ [320, 0], [740, 0], [1500, 0], [2900, 5], [5600, 10] ] },
    { id: 'revive_proto',name: '复活协议',     en: 'REVIVE PROTO', icon: '♻️', color: 'pink', desc: '每级复活费用 -2 CORE，最低 2',    per: '复活 -2 CORE / 级', max: 5, costs: [ [500, 0], [1100, 0], [2200, 0], [4000, 10], [8000, 18] ] }
  ];

  // ---------- 复活（死亡即时原地满血，保留波次/分数/构筑） ----------
  const REVIVE = { baseCore: 12, stepCore: 8, maxPerRun: 3, hpRatio: 0.85, clearBullets: true };

  // ---------- 局内战术补给站（战斗中按 B 打开） ----------
  const SUPPLY_SHOP = [
    { id: 'repair',        name: '紧急装甲修复', icon: '🩹', color: 'cyan', desc: '立刻恢复 60% 最大装甲',              cr: 25, core: 0 },
    { id: 'shield_inject', name: '护盾过载注入', icon: '🛡️', color: 'cyan', desc: '护盾上限 +30 并充满',               cr: 35, core: 3 },
    { id: 'chrono_battery',name: '时停蓄电池',   icon: '⏳', color: 'pink', desc: '时停能量回满',                       cr: 20, core: 0 },
    { id: 'reroll',        name: '强化重抽器',   icon: '🎲', color: 'gold', desc: '下次升级三选一额外重抽一次',         cr: 15, core: 2 },
    { id: 'fire_overclock',name: '火力超频模块', icon: '🔥', color: 'pink', desc: '本局所有武器伤害永久 +25%',          cr: 0,  core: 4 },
    { id: 'extra_module',  name: '额外强化协议', icon: '✨', color: 'gold', desc: '立刻获得一次强化三选一',             cr: 0,  core: 6 },
    { id: 'revive_chip',   name: '备用复活芯片', icon: '♻️', color: 'cyan', desc: '本局死亡自动免费复活一次',           cr: 0,  core: 12 }
  ];

  // ---------- 画质预设 ----------
  const QUALITY = {
    low:    { name: '省电', pixelRatio: 0.75, particles: 0.35, dust: 0.25, effects: false, shadows: false, maxFps: 60,  scanlines: false, shake: false },
    medium: { name: '均衡', pixelRatio: 1.0,  particles: 0.7,  dust: 0.6,  effects: true,  shadows: false, maxFps: 60,  scanlines: true,  shake: true },
    high:   { name: '高画质', pixelRatio: 1.5, particles: 1.0, dust: 1.0,  effects: true, shadows: true,  maxFps: 120, scanlines: true,  shake: true },
    ultra:  { name: '极致', pixelRatio: 2.0,  particles: 1.4, dust: 1.0,  effects: true,  shadows: true,  maxFps: 144, scanlines: true,  shake: true }
  };

  const CATALOG = { CHARACTERS, WEAPONS, SKINS, ARENAS, BOOSTS, TOPUPS, QUALITY, EQUIPMENT, REVIVE, SUPPLY_SHOP };
  const byId = (arr, id) => arr.find(x => x.id === id) || arr[0];

  if (typeof window !== 'undefined') {
    window.ZH_CATALOG = CATALOG;
    window.ZH_BY_ID = byId;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CATALOG, byId };
  }
})();
