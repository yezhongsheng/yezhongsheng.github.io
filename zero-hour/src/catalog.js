/* ============================================================
   ZERO HOUR V2 · 内容目录 (Catalog)
   Pilot / Weapon / SKINS / ARENAS主题 / BOOSTS / Topup tier / Quality preset
   所有数值集中定义，便于后续平衡与 Steam 后台同步
   ============================================================ */
(function () {
  'use strict';

  // ---------- Pilot ----------
  // mods: hp / speed / damage / fireRate / chronoDrain / chronoRegen / crit / dashCd / shield / dmgTaken / shockwave / slowScale
  const CHARACTERS = [
    {
      id: 'vanguard', name: 'VANGUARD · ZERO', en: 'VANGUARD 00', icon: '🛡️', color: 'cyan',
      tagline: 'Standard-issue mech with perfectly balanced stats', price: { cr: 0, core: 0 },
      desc: 'Mass-produced frame for the First Response squad. Stable, reliable, no weak spots.',
      mods: { hp: 100, speed: 1, damage: 1, fireRate: 1, chronoDrain: 1, chronoRegen: 1, crit: 0, dashCd: 1, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.24 },
      passive: 'Balanced performance · no penalties'
    },
    {
      id: 'phantom', name: 'WRAITH · K', en: 'PHANTOM K', icon: '🗡️', color: 'pink',
      tagline: 'Blazing dash, core of a crit build', price: { cr: 1200, core: 0 },
      desc: 'Experimental lightweight frame trading armor for burst mobility and precision strikes.',
      mods: { hp: 85, speed: 1.22, damage: 1.05, fireRate: 1.08, chronoDrain: 0.72, chronoRegen: 1.1, crit: 0.12, dashCd: 0.72, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.24 },
      passive: 'Move Speed +22% · Dash CD -28% · CRIT +12% · Chrono Cost -28%'
    },
    {
      id: 'bastion', name: 'BASTION · TITAN', en: 'BASTION TITAN', icon: '🏰', color: 'gold',
      tagline: 'Heavy shield, double shockwave radius', price: { cr: 2200, core: 0 },
      desc: 'A mobile fortress that tanks bullet hell; its close-range shockwave clears half the screen.',
      mods: { hp: 165, speed: 0.86, damage: 1, fireRate: 0.95, chronoDrain: 1.05, chronoRegen: 1, crit: 0, dashCd: 1.15, shield: 55, dmgTaken: 0.85, shockwave: 1.45, slowScale: 0.24 },
      passive: 'HP 165 · Start Shield 55 · Damage Taken -15% · Shockwave +45%'
    },
    {
      id: 'chronarch', name: 'CHRONOS · EON', en: 'CHRONARCH AEON', icon: '⏱️', color: 'cyan',
      tagline: 'Bullet-time specialist; stronger the longer you fight', price: { cr: 0, core: 28 },
      desc: 'A frame fitted with an illegal time core. Enemies freeze; you stay razor sharp.',
      mods: { hp: 95, speed: 1.04, damage: 1.08, fireRate: 1, chronoDrain: 0.62, chronoRegen: 1.4, crit: 0.05, dashCd: 0.95, shield: 0, dmgTaken: 1, shockwave: 1, slowScale: 0.15, chronoDamage: 1.4, killEnergy: 2 },
      passive: 'Chrono Cost -38% · Enemies at 15% speed · +40% DMG while slowed · Double energy on kill'
    },
    {
      id: 'nova', name: 'NOVA · AI', en: 'NOVA A.I.', icon: '☄️', color: 'pink',
      tagline: 'Insane firepower, glass cannon', price: { cr: 0, core: 38 },
      desc: 'Reactor wired straight into the main cannon. Firepower replaces all defense.',
      mods: { hp: 90, speed: 1.08, damage: 1.28, fireRate: 1.18, chronoDrain: 1, chronoRegen: 1, crit: 0.08, dashCd: 1, shield: 0, dmgTaken: 1.1, shockwave: 1, slowScale: 0.24, shieldRegen: 0.5 },
      passive: 'DMG +28% · Fire Rate +18% · CRIT +8% · Damage Taken +10%'
    }
  ];

  // ---------- Weapon ----------
  // 战斗中按 Q 在主/副Weapon间切换；两把Weapon都可以是已解锁的任意Weapon
  const WEAPONS = [
    {
      id: 'pulse', name: 'Pulse Rifle MK-I', en: 'PULSE RIFLE', icon: '🔫', color: 'cyan', hex: 0x00e5ff,
      tagline: 'Precise, well-balanced standard cannon', price: { cr: 0, core: 0 },
      desc: 'Stable single shots, high velocity, zero recoil. Fits every build.',
      stats: { dmg: 15, cd: 0.145, count: 1, spread: 0, speed: 56, pierce: 0, explosive: 0, size: 0.8, len: 1.8 },
      perk: 'All-rounder'
    },
    {
      id: 'scatter', name: 'Storm Scattergun', en: 'STORM SCATTER', icon: '💥', color: 'pink', hex: 0xff2e7e,
      tagline: 'Wipes out a cluster at close range', price: { cr: 950, core: 0 },
      desc: 'Fires 6 pellets in a spread. Devastating with Multi-Scatter and Explosive Rounds.',
      stats: { dmg: 9, cd: 0.29, count: 6, spread: 0.115, speed: 48, pierce: 0, explosive: 0, size: 0.62, len: 1.3 },
      perk: '6-pellet fan volley'
    },
    {
      id: 'rail', name: 'Rail Sniper', en: 'RAIL LANCE', icon: '🎯', color: 'gold', hex: 0xffd166,
      tagline: 'One shot pierces an entire column', price: { cr: 1500, core: 0 },
      desc: 'High-velocity AP rounds with +2 natural pierce. Built for heavy armor and bosses.',
      stats: { dmg: 68, cd: 0.60, count: 1, spread: 0, speed: 96, pierce: 2, explosive: 0, size: 0.6, len: 3.6 },
      perk: 'Pierce +2 · 68 damage per shot'
    },
    {
      id: 'vulcan', name: 'Vulcan Gatling', en: 'VULCAN GATLING', icon: '🔥', color: 'gold', hex: 0xff9f1c,
      tagline: 'Sustained suppression that ramps up the longer you fire', price: { cr: 0, core: 22 },
      desc: 'Six-barrel rotary cannon. Overclocks after 2s of sustained fire to 1.7x rate.',
      stats: { dmg: 5.2, cd: 0.058, count: 1, spread: 0.075, speed: 62, pierce: 0, explosive: 0, size: 0.55, len: 1.5, ramp: true },
      perk: 'Auto-overclock on sustained fire · +70% fire rate'
    },
    {
      id: 'arc', name: 'Arc Emitter', en: 'ARC CASTER', icon: '⚡', color: 'pink', hex: 0xc77dff,
      tagline: 'Auto chain-lightning on hit', price: { cr: 0, core: 30 },
      desc: 'High-voltage arc rounds always trigger 2 chain lightning jumps. Elite crowd control.',
      stats: { dmg: 22, cd: 0.25, count: 1, spread: 0.02, speed: 64, pierce: 0, explosive: 0, size: 0.75, len: 1.6, arc: 2 },
      perk: 'Always triggers 2 chain jumps'
    },
    {
      id: 'nova', name: 'Nova Grenade Launcher', en: 'NOVA LAUNCHER', icon: '🧨', color: 'cyan', hex: 0x5ef2c8,
      tagline: 'Area blast for bullet-hell clearing', price: { cr: 0, core: 35 },
      desc: 'Slow high-explosive grenades with a 4.2m blast radius. Clears enemies off your face.',
      stats: { dmg: 34, cd: 0.42, count: 1, spread: 0.03, speed: 40, pierce: 0, explosive: 2, size: 1.15, len: 1.2 },
      perk: 'Built-in 4.2m splash explosion'
    }
  ];

  // ---------- SKINS ----------
  const SKINS = [
    { id: 'neon',    name: 'Neon Cyan',   en: 'NEON CYAN',     icon: '💠', color: 'cyan',  price: { cr: 0, core: 0 },  body: 0x00e5ff, core: 0x7df9ff, trail: 0x00e5ff, thruster: 0xff9f1c, emissive: 0.55 },
    { id: 'crimson', name: 'Crimson Pulse', en: 'CRIMSON PULSE', icon: '❤️', color: 'pink',  price: { cr: 600, core: 0 },  body: 0xff2e7e, core: 0xffb3d1, trail: 0xff2e7e, thruster: 0xffd166, emissive: 0.75 },
    { id: 'gilded',  name: 'Golden Protocol', en: 'GILDED PROTO',  icon: '👑', color: 'gold',  price: { cr: 1400, core: 0 }, body: 0xffd166, core: 0xfff3c4, trail: 0xffd166, thruster: 0xff9f1c, emissive: 0.85 },
    { id: 'void',    name: 'Dark Matter',   en: 'DARK MATTER',   icon: '🕳️', color: 'pink',  price: { cr: 0, core: 18 },  body: 0x9d4edd, core: 0xe0aaff, trail: 0x9d4edd, thruster: 0x5ef2c8, emissive: 0.95 },
    { id: 'holo',    name: 'Holo Iridescent', en: 'HOLO PRISM',    icon: '🌈', color: 'cyan',  price: { cr: 0, core: 26 },  body: 0x5ef2c8, core: 0xffffff, trail: 0xff2e7e, thruster: 0x00e5ff, emissive: 1.05, prism: true },
    { id: 'sakura',  name: 'Cyber Sakura', en: 'CYBER SAKURA',  icon: '🌸', color: 'pink',  price: { cr: 0, core: 32 },  body: 0xff85c0, core: 0xffe5f1, trail: 0xff85c0, thruster: 0xffd166, emissive: 0.80 }
  ];

  // ---------- ARENAS主题 ----------
  const ARENAS = [
    { id: 'sector07', name: 'SECTOR 07 · NEON', icon: '🌃', color: 'cyan', price: { cr: 0, core: 0 },
      bg: 0x050512, fog: 0x07071a, floor: 0x0a0a1e, grid1: 0x00e5ff, grid2: 0x1e2a58, edge: 0xff2e7e, ringA: 0x00e5ff, ringB: 0xff2e7e, dust: 0x66e8ff, lightA: 0x00e5ff, lightB: 0xff2e7e },
    { id: 'redzone', name: 'Red Alert Zone', icon: '🚨', color: 'pink', price: { cr: 900, core: 0 },
      bg: 0x12040c, fog: 0x1c0612, floor: 0x1d0a16, grid1: 0xff2e7e, grid2: 0x4a1836, edge: 0xff9f1c, ringA: 0xff2e7e, ringB: 0xffd166, dust: 0xff9f1c, lightA: 0xff2e7e, lightB: 0xff9f1c },
    { id: 'abyss', name: 'Deep Void Blue', icon: '🌌', color: 'cyan', price: { cr: 0, core: 20 },
      bg: 0x020814, fog: 0x041020, floor: 0x06162a, grid1: 0x5ef2c8, grid2: 0x163a55, edge: 0x5ef2c8, ringA: 0x5ef2c8, ringB: 0x00b4d8, dust: 0xa0f5ff, lightA: 0x5ef2c8, lightB: 0x00b4d8 },
    { id: 'sakurabay', name: 'Sakura Night Market', icon: '🏮', color: 'gold', price: { cr: 0, core: 28 },
      bg: 0x100718, fog: 0x1a0b24, floor: 0x1a1026, grid1: 0xff85c0, grid2: 0x3d224f, edge: 0xffd166, ringA: 0xff85c0, ringB: 0xffd166, dust: 0xffd6ec, lightA: 0xff85c0, lightB: 0xffd166 }
  ];

  // ---------- BOOSTS（消耗品） ----------
  const BOOSTS = [
    { id: 'medkit', name: 'Nano Repair Kit', icon: '🩹', color: 'cyan', price: { cr: 300, core: 0 }, desc: 'Start with +40 Max Armor, fully repaired', value: 40, tag: 'SURVIVAL' },
    { id: 'overclock', name: 'Overclock Starter', icon: '⚡', color: 'gold', price: { cr: 0, core: 8 }, desc: 'Start with LV1 Overclock Trigger & High-Energy Rounds', tag: 'FIREPOWER' },
    { id: 'chrono_cell', name: 'Chrono Battery', icon: '⏳', color: 'pink', price: { cr: 0, core: 10 }, desc: 'Start with 100% Chrono Energy and -20% cost (whole run)', tag: 'CHRONO' },
    { id: 'double_xp', name: 'Double Data Shard', icon: '🧬', color: 'cyan', price: { cr: 0, core: 12 }, desc: 'XP gain x1.5 this run, much faster leveling', tag: 'GROWTH' }
  ];

  // ---------- Topup tier（Server以此表为准，严禁客户端传金额） ----------
  const TOPUPS = [
    { id: 't1',   rmb: 1,   core: 10,   bonus: 0,   tag: 'FEEL' },
    { id: 't6',   rmb: 6,   core: 60,   bonus: 0,   tag: '' },
    { id: 't30',  rmb: 30,  core: 300,  bonus: 30,  tag: 'POPULAR' },
    { id: 't68',  rmb: 68,  core: 680,  bonus: 90,  tag: 'VALUE' },
    { id: 't128', rmb: 128, core: 1280, bonus: 220, tag: '' },
    { id: 't328', rmb: 328, core: 3280, bonus: 700, tag: 'PICK' },
    { id: 't648', rmb: 648, core: 6480, bonus: 1600, tag: 'PREMIUM' }
  ];

  // ---------- EQUIPMENT（经典养成，可升级，真实影响战斗数值） ----------
  const EQUIPMENT = [
    { id: 'armor_core',  name: 'Nano Armor Core', en: 'ARMOR CORE',   icon: '🛡️', color: 'cyan', desc: '+18 Max Armor / level',               per: 'HP +18 / LV',       max: 5, costs: [ [350, 0], [800, 0], [1600, 0], [3200, 6], [6000, 12] ] },
    { id: 'gun_barrel',  name: 'Focused Barrel',     en: 'FOCUS BARREL', icon: '🔫', color: 'pink', desc: '+8% All Weapon DMG / level',            per: 'DMG +8% / LV',      max: 5, costs: [ [400, 0], [900, 0], [1800, 0], [3400, 8], [6800, 14] ] },
    { id: 'shield_gen',  name: 'Shield Generator',   en: 'SHIELD GEN',   icon: '⚡', color: 'gold', desc: '+12 Start Shield Cap / level',          per: 'SHD +12 / LV',      max: 5, costs: [ [380, 0], [860, 0], [1700, 0], [3200, 6], [6200, 12] ] },
    { id: 'chrono_cap',  name: 'Chrono Cell',     en: 'CHRONO CAP',   icon: '⏱️', color: 'cyan', desc: '-8% Chrono Cost, +10% Energy Regen / level',     per: 'Chrono Efficiency +8% / LV', max: 5, costs: [ [450, 0], [1000, 0], [2000, 0], [3800, 8], [7200, 16] ] },
    { id: 'crit_chip',   name: 'Overload Crit Chip', en: 'CRIT CHIP',    icon: '🎯', color: 'pink', desc: '+4% Crit Rate / level (crit deals 2x)', per: 'CRIT +4% / LV',     max: 5, costs: [ [420, 0], [950, 0], [1900, 0], [3600, 8], [7000, 15] ] },
    { id: 'thruster',    name: 'Vector Thruster',   en: 'THRUSTER',     icon: '🚀', color: 'gold', desc: '+5% Move Speed, -5% Dash CD / level',     per: 'MOBILITY +5% / LV', max: 5, costs: [ [360, 0], [820, 0], [1650, 0], [3100, 6], [5900, 12] ] },
    { id: 'magnet_coil', name: 'Data Magnet Coil', en: 'MAGNET COIL',  icon: '🧲', color: 'cyan', desc: '+25% Pickup Range, +8% XP / level',    per: 'XP +8% / LV',       max: 5, costs: [ [320, 0], [740, 0], [1500, 0], [2900, 5], [5600, 10] ] },
    { id: 'revive_proto',name: 'Revive Protocol',     en: 'REVIVE PROTO', icon: '♻️', color: 'pink', desc: '-2 CORE revive cost / level (min 2)',    per: 'Revive -2 CORE / LV', max: 5, costs: [ [500, 0], [1100, 0], [2200, 0], [4000, 10], [8000, 18] ] }
  ];

  // ---------- 复活（死亡即时原地满血，保留WAVE/分数/构筑） ----------
  const REVIVE = { baseCore: 12, stepCore: 8, maxPerRun: 3, hpRatio: 0.85, clearBullets: true };

  // ---------- 局内战术Supply站（战斗中按 B 打开） ----------
  const SUPPLY_SHOP = [
    { id: 'repair',        name: 'Emergency Armor Repair', icon: '🩹', color: 'cyan', desc: 'Instantly restore 60% Max Armor',              cr: 25, core: 0 },
    { id: 'shield_inject', name: 'Shield Overcharge Injector', icon: '🛡️', color: 'cyan', desc: '+30 Shield Cap, fully charged',               cr: 35, core: 3 },
    { id: 'chrono_battery',name: 'Chrono Battery',   icon: '⏳', color: 'pink', desc: 'Chrono energy fully restored',                       cr: 20, core: 0 },
    { id: 'reroll',        name: 'Upgrade Reroller',   icon: '🎲', color: 'gold', desc: 'One extra reroll on your next upgrade pick',         cr: 15, core: 2 },
    { id: 'fire_overclock',name: 'Firepower Overclock Module', icon: '🔥', color: 'pink', desc: 'All weapon DMG +25% for this run',          cr: 0,  core: 4 },
    { id: 'extra_module',  name: 'Extra Upgrade Protocol', icon: '✨', color: 'gold', desc: 'Instantly gain one upgrade pick',             cr: 0,  core: 6 },
    { id: 'revive_chip',   name: 'Backup Revive Chip', icon: '♻️', color: 'cyan', desc: 'One free auto-revive on death this run',           cr: 0,  core: 12 }
  ];

  // ---------- Quality preset ----------
  const QUALITY = {
    low:    { name: 'Battery Saver', pixelRatio: 0.75, particles: 0.35, dust: 0.25, effects: false, shadows: false, maxFps: 60,  scanlines: false, shake: false },
    medium: { name: 'BALANCED', pixelRatio: 1.0,  particles: 0.7,  dust: 0.6,  effects: true,  shadows: false, maxFps: 60,  scanlines: true,  shake: true },
    high:   { name: 'High', pixelRatio: 1.5, particles: 1.0, dust: 1.0,  effects: true, shadows: true,  maxFps: 120, scanlines: true,  shake: true },
    ultra:  { name: 'Ultra', pixelRatio: 2.0,  particles: 1.4, dust: 1.0,  effects: true,  shadows: true,  maxFps: 144, scanlines: true,  shake: true }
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
