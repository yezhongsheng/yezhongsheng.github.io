/* ============================================================
   ZERO HOUR: NEON ARENA / ZERO HOUR
   Three.js 3D ARENAS肉鸽弹幕Fire · Steam 就绪
   无外部素材依赖 · 键鼠 / 手柄 / Steam Deck
   ============================================================ */
(function () {
  'use strict';

  const ARENA = 46;
  const $ = id => document.getElementById(id);

  function mulberry32(a) {
    let s = a >>> 0;
    return function () {
      s |= 0; s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  }

  // ---------- 敌人类型 ----------
  const ENEMY_TYPES = {
    stalker:  { hp: 26,  speed: 6.4, dmg: 10, r: 0.95, color: 0xff2e7e, score: 65,  xp: 4,  geo: 'tetra' },
    shooter:  { hp: 40,  speed: 3.6, dmg: 8,  r: 1.05, color: 0xff9f1c, score: 100, xp: 6,  geo: 'octa', ranged: true },
    dasher:   { hp: 36,  speed: 5.0, dmg: 15, r: 0.95, color: 0xc77dff, score: 120, xp: 7,  geo: 'cone', dasher: true },
    tank:     { hp: 145, speed: 2.5, dmg: 19, r: 1.6,  color: 0x00b4d8, score: 240, xp: 15, geo: 'box' },
    splitter: { hp: 52,  speed: 4.1, dmg: 10, r: 1.15, color: 0x70e000, score: 130, xp: 8,  geo: 'dodeca', split: true },
    boss:     { hp: 1600,speed: 2.3, dmg: 26, r: 3.1,  color: 0xff2e7e, score: 3500,xp: 120,geo: 'boss', boss: true }
  };

  // ---------- 升级模块 ----------
  const UPGRADES = [
    { id: 'multishot', icon: '🔱', name: 'Multi-Scatter', desc: 'Main cannon fires +1 projectile',       tag: 'FIREPOWER', max: 4, color: 'cyan' },
    { id: 'firerate',  icon: '⚡', name: 'Overclock Trigger', desc: 'Fire rate +22%',                   tag: 'FIREPOWER', max: 5, color: 'pink' },
    { id: 'damage',    icon: '💥', name: 'High-Energy Rounds', desc: 'All weapon DMG +30%',               tag: 'FIREPOWER', max: 5, color: 'gold' },
    { id: 'pierce',    icon: '🗡️', name: 'Armor-Piercing Core', desc: 'Bullets pierce +1 enemy',              tag: 'FIREPOWER', max: 3, color: 'cyan' },
    { id: 'explosive', icon: '💣', name: 'Explosive Rounds', desc: 'Hits trigger an AoE blast hitting nearby enemies',   tag: 'AREA', max: 3, color: 'pink' },
    { id: 'drone',     icon: '🛸', name: 'Orbiting Drone', desc: '+1 auto-targeting combat drone',   tag: 'SUMMON', max: 4, color: 'gold' },
    { id: 'laser',     icon: '🌐', name: 'Orbital Laser', desc: 'Fires a battlefield-piercing laser every 4s',     tag: 'BURST', max: 3, color: 'cyan' },
    { id: 'chain',     icon: '🌩️', name: 'Chain Lightning', desc: '35% chance to arc lightning to a nearby enemy',   tag: 'AREA', max: 3, color: 'pink' },
    { id: 'speed',     icon: '🚀', name: 'Vector Boost', desc: 'Move speed +14%, Dash CD -15%',         tag: 'MOBILITY', max: 4, color: 'gold' },
    { id: 'shield',    icon: '🛡️', name: 'Energy Shield', desc: '+30 Shield Cap, instantly filled',          tag: 'DEFENSE', max: 4, color: 'cyan' },
    { id: 'vitality',  icon: '❤️', name: 'Armor Plating', desc: '+25 Max HP and instantly repair 35',        tag: 'DEFENSE', max: 5, color: 'pink' },
    { id: 'magnet',    icon: '🧲', name: 'Data Magnet', desc: 'Shard pickup range +60%, XP +20%',      tag: 'GROWTH', max: 3, color: 'gold' },
    { id: 'chronos',   icon: '⏱️', name: 'Time Core', desc: 'Bullet-time cost -25%, +4 energy on kill',    tag: 'CHRONO', max: 3, color: 'cyan' },
    { id: 'overdrive', icon: '🔥', name: 'Overload Core', desc: 'Crit rate +18%, crits deal double damage',     tag: 'BURST', max: 4, color: 'pink' }
  ];
  // 模块全满级后用于补足三选一的Supply卡，避免空界面卡死
  const SUPPLY_CARD = { id: 'supply', icon: '✨', name: 'System Supply', desc: 'Armor +40 · Shield full · Chrono full · +3,000 PTS', tag: 'Supply', max: Infinity, color: 'gold' };

  class ZeroHourGame {
    constructor() {
      this.audio = new window.SoundEngine();
      this.steam = new window.SteamBridge((name, desc) => this.showToast(name, desc));
      this.state = 'title';
      this.rand = Math.random;
      this.keys = {};
      this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, down: false, right: false, ndc: new THREE.Vector2() };
      this.prevPad = [];
      this.toasts = [];
      this.upgrades = {};
      this.bannerTimer = 0;
      this.hintTimer = 0;
      this.damageFlash = 0;
      this.camShake = 0;
      this.fps = 60;
      this.fpsAcc = 0;
      this.fpsFrames = 0;
      this.lowFpsTime = 0;
      this.downgradeNotice = false;
      this.vulcanHeat = 0;

      this.meta = new window.MetaProfile();
      this.metaUI = new window.MetaUI(this, this.meta);
      this.mods = window.ZH_BY_ID(window.ZH_CATALOG.CHARACTERS, 'vanguard').mods;
      this.weaponSlots = ['pulse', 'pulse'];
      this.weaponIdx = 0;

      this._initThree();
      this._buildArena();
      this._buildPlayer();
      this._initPools();
      this._bindInput();
      this.reset(false);
      this.state = 'title';
      this._bindUI();
      this.applySettings();
      this.applyLoadout();
      this._refreshTitle();
      this.lastFrame = performance.now();
      this.lastRender = 0;
      requestAnimationFrame(t => this._loop(t));
    }

    // ---------- Three.js 初始化 ----------
    _initThree() {
      this.canvas = $('view');
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(clamp(this.meta.qualityVal('pixelRatio'), 0.5, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x050512);
      this.scene.fog = new THREE.FogExp2(0x07071a, 0.011);
      this.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 260);
      this.camera.position.set(0, 21.5, 22);
      this.camera.lookAt(0, 0, 0);
      this.raycaster = new THREE.Raycaster();
      this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      this.aimPoint = new THREE.Vector3(0, 0, -10);

      this.scene.add(new THREE.AmbientLight(0x2c2c58, 1.1));
      const hemi = new THREE.HemisphereLight(0x00e5ff, 0x180828, 0.55);
      this.scene.add(hemi);
      this.playerLight = new THREE.PointLight(0x00e5ff, 2.2, 34);
      this.playerLight.position.set(0, 4, 0);
      this.scene.add(this.playerLight);
      this.pinkLight = new THREE.PointLight(0xff2e7e, 1.5, 60);
      this.pinkLight.position.set(-24, 10, -24);
      this.scene.add(this.pinkLight);
      this.cyanLight = new THREE.PointLight(0x00e5ff, 1.4, 60);
      this.cyanLight.position.set(24, 10, 24);
      this.scene.add(this.cyanLight);

      window.addEventListener('resize', () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      });
    }

    _buildArena() {
      // 地板
      this.floor = new THREE.Mesh(
        new THREE.PlaneGeometry(ARENA * 2 + 6, ARENA * 2 + 6),
        new THREE.MeshStandardMaterial({ color: 0x0a0a1e, roughness: 0.55, metalness: 0.55 })
      );
      this.floor.rotation.x = -Math.PI / 2;
      this.scene.add(this.floor);

      this.grid = new THREE.GridHelper(ARENA * 2, 46, 0x00e5ff, 0x1e2a58);
      this.grid.material.transparent = true;
      this.grid.material.opacity = 0.42;
      this.grid.position.y = 0.02;
      this.gridBaseColors = Float32Array.from(this.grid.geometry.attributes.color.array);
      this.scene.add(this.grid);

      // 发光边界
      this.edgeMat = new THREE.MeshBasicMaterial({ color: 0xff2e7e });
      const edgeGeo = new THREE.BoxGeometry(ARENA * 2, 0.22, 0.22);
      [[0, -ARENA], [0, ARENA]].forEach(([x, z]) => {
        const m = new THREE.Mesh(edgeGeo, this.edgeMat); m.position.set(x, 0.2, z); this.scene.add(m);
      });
      const edgeGeo2 = new THREE.BoxGeometry(0.22, 0.22, ARENA * 2);
      [[-ARENA, 0], [ARENA, 0]].forEach(([x, z]) => {
        const m = new THREE.Mesh(edgeGeo2, this.edgeMat); m.position.set(x, 0.2, z); this.scene.add(m);
      });

      // 中央能量环
      this.arenaRings = [];
      [8, 17, 28].forEach((r, i) => {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(r - 0.08, r + 0.08, 96),
          new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff2e7e : 0x00e5ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
        this.scene.add(ring);
        this.arenaRings.push(ring);
      });

      // 角柱 / 全息方尖碑
      const pillarGeo = new THREE.BoxGeometry(1.6, 11, 1.6);
      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x10122e, emissive: 0x1a1040, metalness: 0.8, roughness: 0.25 });
      const stripGeo = new THREE.BoxGeometry(0.18, 9.5, 0.18);
      this.pillarStrips = [];
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(sx * (ARENA + 2), 5.5, sz * (ARENA + 2));
        this.scene.add(p);
        const strip = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: sx * sz > 0 ? 0x00e5ff : 0xff2e7e }));
        strip.position.set(sx * (ARENA + 2), 5.5, sz * (ARENA + 2));
        this.scene.add(strip);
        this.pillarStrips.push({ mesh: strip, flip: sx * sz > 0 });
      }

      // 漂浮数据尘埃
      const count = 380;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 130;
        pos[i * 3 + 1] = 1 + Math.random() * 26;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 130;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x66e8ff, size: 0.28, transparent: true, opacity: 0.55 }));
      this.scene.add(this.dust);
    }

    _applyArenaTheme(t) {
      if (!t) return;
      this.scene.background = new THREE.Color(t.bg);
      this.scene.fog.color.setHex(t.fog);
      this.floor.material.color.setHex(t.floor);
      const col = this.grid.geometry.attributes.color;
      const c1 = new THREE.Color(t.grid1), c2 = new THREE.Color(t.grid2);
      const base = this.gridBaseColors;
      for (let i = 0; i < col.count; i++) {
        // 原始中心高亮线亮度更高，映射为主色；其余映射为次级网格色
        const bright = base[i * 3] + base[i * 3 + 1] + base[i * 3 + 2] > 1.2;
        const c = bright ? c1 : c2;
        col.setXYZ(i, c.r, c.g, c.b);
      }
      col.needsUpdate = true;
      this.edgeMat.color.setHex(t.edge);
      this.arenaRings.forEach((r, i) => r.material.color.setHex(i === 1 ? t.ringB : t.ringA));
      this.pillarStrips.forEach(p => p.mesh.material.color.setHex(p.flip ? t.lightA : t.lightB));
      this.dust.material.color.setHex(t.dust);
      this.playerLight.color.setHex(t.lightA);
      this.pinkLight.color.setHex(t.lightB);
      this.cyanLight.color.setHex(t.lightA);
    }

    _neonMat(color, intensity = 0.95) {
      return new THREE.MeshStandardMaterial({
        color: 0x0c0e22, emissive: color, emissiveIntensity: intensity,
        metalness: 0.65, roughness: 0.28
      });
    }

    _buildPlayer() {
      this.playerGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), this._neonMat(0x00e5ff, 0.55));
      body.scale.set(1, 0.62, 1.35);
      body.position.y = 1.05;
      this.playerGroup.add(body);
      this.playerBody = body;

      const core = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 12), new THREE.MeshBasicMaterial({ color: 0x7df9ff }));
      core.position.set(0, 1.15, 0.2);
      this.playerGroup.add(core);
      this.playerCore = core;

      const wingGeo = new THREE.BoxGeometry(0.32, 0.28, 1.5);
      for (const s of [-1, 1]) {
        const w = new THREE.Mesh(wingGeo, this._neonMat(0x00e5ff, 0.45));
        w.position.set(s * 0.95, 0.95, 0.05);
        this.playerGroup.add(w);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.65, 6), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
        tip.rotation.x = Math.PI / 2;
        tip.position.set(s * 0.95, 0.95, 0.95);
        this.playerGroup.add(tip);
      }
      const thruster = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.3, 8), new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.85 }));
      thruster.rotation.x = -Math.PI / 2;
      thruster.position.set(0, 0.95, -1.15);
      this.playerGroup.add(thruster);
      this.thruster = thruster;

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.35, 1.55, 32),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06;
      this.playerGroup.add(ring);
      this.playerRing = ring;

      const aimLine = new THREE.Mesh(
        new THREE.PlaneGeometry(0.14, 7),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
      );
      aimLine.rotation.x = -Math.PI / 2;
      aimLine.position.set(0, 0.08, 4.2);
      this.playerGroup.add(aimLine);
      this.aimLine = aimLine;
      this.playerWings = this.playerGroup.children.filter(c => c.geometry && c.geometry.type === 'BoxGeometry');
      this.playerTips = this.playerGroup.children.filter(c => c.geometry && c.geometry.type === 'ConeGeometry' && c !== thruster);

      this.scene.add(this.playerGroup);
    }

    _applySkin(s) {
      if (!s) return;
      this.skin = s;
      this.playerBody.material.color.setHex(s.body);
      this.playerBody.material.emissive.setHex(s.body);
      this.playerBody.material.emissiveIntensity = s.emissive;
      this.playerCore.material.color.setHex(s.core);
      this.playerRing.material.color.setHex(s.trail);
      this.thruster.material.color.setHex(s.thruster);
      this.aimLine.material.color.setHex(s.trail);
      this.playerWings.forEach(w => { w.material.color.setHex(s.body); w.material.emissive.setHex(s.body); });
      this.playerTips.forEach(t => t.material.color.setHex(s.trail));
      this.playerLight.color.setHex(s.trail);
      this.playerTrailColor = s.trail;
    }

    _initPools() {
      this.geos = {
        tetra: new THREE.TetrahedronGeometry(1.0),
        octa: new THREE.OctahedronGeometry(0.95),
        cone: new THREE.ConeGeometry(0.85, 1.9, 5),
        box: new THREE.BoxGeometry(1.55, 1.55, 1.55),
        dodeca: new THREE.DodecahedronGeometry(1.0),
        boss: new THREE.IcosahedronGeometry(2.9, 0),
        bullet: new THREE.SphereGeometry(0.28, 8, 8),
        ebullet: new THREE.SphereGeometry(0.34, 8, 8),
        shard: new THREE.OctahedronGeometry(0.32),
        particle: new THREE.BoxGeometry(0.3, 0.3, 0.3)
      };
      this.matCache = {};
      this.enemies = [];
      this.bullets = [];
      this.ebullets = [];
      this.shards = [];
      this.particles = [];
      this.effects = [];
      this.drones = [];
      // Mesh 复用池：避免高频 new/remove 带来的 GC 抖动
      this.bulletPool = [];
      this.ebulletPool = [];
      this.particlePool = [];
      this.particleCap = 320;
    }

    _acquire(pool, geo, mat) {
      const m = pool.pop() || new THREE.Mesh(geo, mat);
      m.material = mat;
      m.visible = true;
      this.scene.add(m);
      return m;
    }
    _release(pool, mesh) {
      this.scene.remove(mesh);
      if (pool.length < 260) pool.push(mesh);
    }

    _mat(color, opacity = 1) {
      const key = color + '_' + opacity;
      if (!this.matCache[key]) {
        this.matCache[key] = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity });
      }
      return this.matCache[key];
    }

    // ---------- 重置 ----------
    reset(daily) {
      this.daily = !!daily;
      const seed = daily ? hashStr('ZEROHOUR-DAILY-' + todayKey()) : (Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
      this.rand = mulberry32(seed);
      this.seed = seed;

      this.score = 0;
      this.kills = 0;
      this.combo = 0;
      this.maxCombo = 0;
      this.comboTimer = 0;
      this.level = 1;
      this.xp = 0;
      this.xpNeed = 32;
      this.wave = 1;
      this.waveTimer = 0;
      this.spawnTimer = 0.6;
      this.elapsed = 0;
      this.bulletEnergy = 100;
      this.bulletTimeSec = 0;
      this.dashCount = 0;
      this.dashCooldown = 0;
      this.dashTimer = 0;
      this.dashDir = new THREE.Vector3(0, 0, -1);
      this.invuln = 0;
      this.shootTimer = 0;
      this.laserTimer = 3.5;
      this.upgrades = {};
      this.upgradeCount = 0;
      this.vulcanHeat = 0;
      this.slowActive = false;
      this.player = { x: 0, z: 0, aimAngle: 0 };
      this.runId = 'RUN-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      this.gameOverDone = false;
      this.reviveCount = 0;
      this.autoReviveChips = 0;
      this.rerollTokens = 0;
      this.runDamageMult = 1;
      this.supplyBought = {};

      // 应用ACTIVE PILOT / 双Weapon / EQUIPMENT / BOOSTS
      const L = this.meta.getLoadout();
      const E = L.equipment || {};
      this.mods = Object.assign({}, L.char.mods);
      this.weaponSlots = [L.main.id, L.off.id];
      this.weaponIdx = 0;
      this.activeBoosts = L.boosts;
      this.xpMult = this.mods.xpMult || 1;
      this.boostDrain = 1;
      this.shieldRegenRate = this.mods.shieldRegen === undefined ? 6 : 6 * this.mods.shieldRegen;
      // EQUIPMENT真实加成
      this.mods.hp += 18 * (E.armor_core || 0);
      this.mods.shield = (this.mods.shield || 0) + 12 * (E.shield_gen || 0);
      this.mods.damage *= (1 + 0.08 * (E.gun_barrel || 0));
      this.mods.chronoDrain *= Math.pow(0.92, E.chrono_cap || 0);
      this.mods.chronoRegen = (this.mods.chronoRegen || 1) * (1 + 0.10 * (E.chrono_cap || 0));
      this.mods.crit = (this.mods.crit || 0) + 0.04 * (E.crit_chip || 0);
      this.mods.speed *= (1 + 0.05 * (E.thruster || 0));
      this.mods.dashCd *= Math.pow(0.95, E.thruster || 0);
      this.mods.magnet = (E.magnet_coil || 0);
      this.xpMult *= (1 + 0.08 * (E.magnet_coil || 0));
      if (L.boosts.includes('medkit')) this.mods.hp += 40;
      if (L.boosts.includes('overclock')) { this.upgrades.firerate = 1; this.upgrades.damage = 1; }
      if (L.boosts.includes('chrono_cell')) this.boostDrain *= 0.8;
      if (L.boosts.includes('double_xp')) this.xpMult *= 1.5;

      this.hp = this.maxHp = this.mods.hp;
      this.maxShield = this.mods.shield || 0;
      this.shield = this.maxShield;
      this.shieldRegenDelay = 0;
      this.playerGroup.position.set(0, 0, 0);

      this._clearList(this.enemies);
      this._clearList(this.bullets, this.bulletPool);
      this._clearList(this.ebullets, this.ebulletPool);
      this._clearList(this.shards);
      this._clearList(this.particles, this.particlePool);
      this._clearList(this.effects);
      this._clearList(this.drones);
      this.boss = null;
      this._refreshChips();
      this._updateHUD();
    }

    _clearList(list, pool) {
      for (const item of list) {
        const mesh = item.mesh || item.obj;
        if (mesh) {
          if (pool) this._release(pool, mesh);
          else if (mesh.parent) mesh.parent.remove(mesh);
        }
      }
      list.length = 0;
    }

    up(id) { return this.upgrades[id] || 0; }

    // ---------- 输入 ----------
    _bindInput() {
      window.addEventListener('mousemove', e => {
        this.mouse.x = e.clientX; this.mouse.y = e.clientY;
        $('crosshair').style.left = e.clientX + 'px';
        $('crosshair').style.top = e.clientY + 'px';
      });
      this.canvas.addEventListener('mousedown', e => {
        this.audio.unlock();
        if (e.button === 0) this.mouse.down = true;
        if (e.button === 2) this.mouse.right = true;
      });
      window.addEventListener('mouseup', e => {
        if (e.button === 0) this.mouse.down = false;
        if (e.button === 2) this.mouse.right = false;
      });
      window.addEventListener('contextmenu', e => e.preventDefault());
      window.addEventListener('keydown', e => {
        const k = e.key.toLowerCase();
        this.keys[k] = true;
        if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
        this.audio.unlock();
        if (k === ' ') this.tryDash();
        if (k === 'p' || k === 'escape') this.togglePause();
        if (k === 'm') this.audio.toggleMute();
        if (k === 'q' && this.state === 'playing') this.switchWeapon();
        if (k === 'b' && this.state === 'playing') this.openSupply();
        else if (k === 'b' && this.state === 'supply') this.closeSupply();
        if (k === 'r' && this.state === 'revive') this.tryRevive();
        if (k === 'e' && this.state === 'revive') this.gameOver();
        if (k === 't' && this.state === 'revive') this.quickTopup();
        if (this.state === 'upgrade' && ['1', '2', '3'].includes(k)) this.pickUpgrade(Number(k) - 1);
      });
      window.addEventListener('keyup', e => { this.keys[e.key.toLowerCase()] = false; });
    }

    _bindUI() {
      document.querySelectorAll('[data-act]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.audio.unlock();
          this.audio.sfx('click');
          const act = btn.dataset.act;
          if (act === 'start') this.startRun(false);
          else if (act === 'daily') this.startRun(true);
          else if (act === 'resume') this.state = 'playing';
          else if (act === 'menu') { this.state = 'title'; this.audio.stopMusic(); this.applyLoadout(); this._refreshTitle(); }
          else if (act === 'retry') this.startRun(this.daily);
          else if (act === 'achievements') this._showAchievements();
          else if (act === 'loadout') this.metaUI.open('loadout');
          else if (act === 'shop') this.metaUI.open('chars');
          else if (act === 'topup') this.metaUI.open('topup');
          else if (act === 'settings') this.metaUI.open('settings');
          else if (act === 'meta-back') { this.state = 'title'; this._showScreen('screen-title'); this.applyLoadout(); }
          else if (act === 'revive') this.tryRevive();
          else if (act === 'giveup') this.gameOver();
          else if (act === 'quick-topup') this.quickTopup();
          else if (act === 'supply-close') this.closeSupply();
        });
      });
      const rr = $('btn-reroll');
      if (rr) rr.addEventListener('click', () => {
        if (this.rerollTokens > 0 && this.state === 'upgrade') {
          this.rerollTokens--;
          this.audio.sfx('click');
          this._openUpgrade();
        }
      });
    }

    switchWeapon() {
      if (this.weaponSlots.length < 2) return;
      this.weaponIdx = 1 - this.weaponIdx;
      const w = window.ZH_BY_ID(window.ZH_CATALOG.WEAPONS, this.weaponSlots[this.weaponIdx]);
      this.vulcanHeat = 0;
      this.audio.sfx('click');
      this.showHint(`Swapped to ${w.icon} ${w.name}`);
      this._updateHUD();
    }

    applyLoadout() {
      const L = this.meta.getLoadout();
      this.char = L.char;
      this.skin = L.skin;
      this.arenaTheme = L.arena;
      this.weaponSlots = [L.main.id, L.off.id];
      this._applySkin(L.skin);
      this._applyArenaTheme(L.arena);
      this._updateHUD();
      this.refreshWallet();
    }

    applySettings() {
      const p = this.meta;
      this.renderer.setPixelRatio(clamp(p.qualityVal('pixelRatio'), 0.5, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.particleCap = Math.round(320 * p.qualityVal('particles'));
      this.dust.geometry.setDrawRange(0, Math.max(0, Math.round(380 * p.qualityVal('dust'))));
      this.shakeEnabled = !!p.qualityVal('shake');
      this.maxFps = p.qualityVal('maxFps') || 0;
      $('scanlines').classList.toggle('off', !p.data.settings.scanlines);
      document.body.classList.toggle('low-fx', !p.data.settings.scanlines);
      $('fps-label').classList.toggle('hidden', !p.data.settings.showFps);
    }

    refreshWallet() {
      const d = this.meta.data;
      const txt = `🪙 ${d.cr.toLocaleString()} CR &nbsp; 💎 ${d.core.toLocaleString()} CORE`;
      const a = $('title-wallet'), b = $('hud-wallet');
      if (a) a.innerHTML = txt;
      if (b) b.innerHTML = txt;
    }

    startRun(daily) {
      this.applyLoadout();
      this.reset(daily);
      this.steam.addStat('TOTAL_RUNS', 1);
      this.audio.startMusic();
      this.state = 'playing';
      this.audio.sfx('levelup');
      this._showScreen('none');
      $('hud').classList.remove('hidden');
      $('crosshair').classList.remove('hidden');
      this.showBanner('WAVE 01');
    }

    togglePause() {
      if (this.state === 'playing') { this.state = 'paused'; this._showScreen('screen-pause'); }
      else if (this.state === 'paused') { this.state = 'playing'; this._showScreen('none'); }
      else if (this.state === 'supply') this.closeSupply();
      else if (this.state === 'achievements' || this.state === 'meta') { this.state = 'title'; this._refreshTitle(); this.refreshWallet(); this._showScreen('screen-title'); }
    }

    _showScreen(id) {
      ['screen-title', 'screen-upgrade', 'screen-pause', 'screen-gameover', 'screen-achievements', 'screen-meta', 'screen-revive', 'screen-supply'].forEach(s => {
        $(s).classList.toggle('hidden', s !== id);
      });
      if (id !== 'none') $('crosshair').classList.add('hidden');
      else $('crosshair').classList.remove('hidden');
      if (id === 'screen-title' || id === 'screen-achievements' || id === 'screen-meta') $('hud').classList.add('hidden');
      else $('hud').classList.remove('hidden');
    }

    _refreshTitle() {
      $('title-best').textContent = `BEST SCORE ${this.steam.getBestScore().toLocaleString()}  ·  ${this.steam.isSteam ? 'STEAMWORKS CONNECTED' : 'STEAM-READY BUILD'}`;
    }

    _showAchievements() {
      this.state = 'achievements';
      const list = this.steam.getAchievementList();
      const got = list.filter(a => a.unlocked).length;
      $('ach-count').textContent = `${got} / ${list.length} UNLOCKED`;
      $('ach-list').innerHTML = list.map(a =>
        `<div class="ach-item ${a.unlocked ? 'got' : ''}"><div>${a.unlocked ? '🏆' : '🔒'}<span class="a-name">${a.name}</span></div><div class="a-desc">${a.desc}</div></div>`
      ).join('');
      this._showScreen('screen-achievements');
    }

    // ---------- 主循环 ----------
    _loop(now) {
      requestAnimationFrame(t => this._loop(t));
      if (this.maxFps && now - this.lastRender < 1000 / this.maxFps - 1.2) return;
      const rawDt = Math.min(0.05, (now - this.lastFrame) / 1000);
      this.lastFrame = now;
      this.lastRender = now;

      this.fpsFrames++;
      this.fpsAcc += rawDt;
      if (this.fpsAcc >= 0.5) {
        this.fps = this.fpsFrames / this.fpsAcc;
        this.fpsFrames = 0; this.fpsAcc = 0;
        if ($('fps-label') && !$('fps-label').classList.contains('hidden')) {
          $('fps-label').textContent = `${Math.round(this.fps)} FPS`;
        }
        // 低FPS自动降档
        if (this.state === 'playing' && this.meta.data.settings.autoQuality) {
          if (this.fps < 32) {
            this.lowFpsTime += 0.5;
            if (this.lowFpsTime >= 3) {
              this.lowFpsTime = 0;
              const order = ['ultra', 'high', 'medium', 'low'];
              const cur = order.indexOf(this.meta.data.settings.quality);
              if (cur >= 0 && cur < order.length - 1) {
                this.meta.setQuality(order[cur + 1]);
                this.applySettings();
                this.showToast('Auto Performance Tuning', `Low FPS detected, switched to "${window.ZH_CATALOG.QUALITY[order[cur + 1]].name}"`);
              }
            }
          } else this.lowFpsTime = Math.max(0, this.lowFpsTime - 0.5);
        }
      }

      this._pollGamepad(rawDt);
      this._update(rawDt);
      this.renderer.render(this.scene, this.camera);
    }

    _pollGamepad(dt) {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads && [...pads].find(p => p && p.connected);
      if (!pad) return;
      const lx = pad.axes[0] || 0, ly = pad.axes[1] || 0;
      const rx = pad.axes[2] || 0, ry = pad.axes[3] || 0;
      if (this.state === 'playing') {
        if (Math.hypot(lx, ly) > 0.15) {
          this.keys['a'] = lx < -0.15; this.keys['d'] = lx > 0.15;
          this.keys['w'] = ly < -0.15; this.keys['s'] = ly > 0.15;
        }
        if (Math.hypot(rx, ry) > 0.2) {
          this.player.aimAngle = Math.atan2(rx, ry);
          this.mouse.down = !!(pad.buttons[7] && pad.buttons[7].pressed);
          this.mouse.right = !!(pad.buttons[6] && pad.buttons[6].pressed);
        }
        const a = !!(pad.buttons[0] && pad.buttons[0].pressed);
        if (a && !this.prevPad[0]) this.tryDash();
        const lb = !!(pad.buttons[4] && pad.buttons[4].pressed);
        if (lb && !this.prevPad[4]) this.switchWeapon();
        if (this.state === 'upgrade') {
          [0, 1, 2].forEach(i => {
            if (pad.buttons[i + 1] && pad.buttons[i + 1].pressed && !this.prevPad[i + 1]) this.pickUpgrade(i);
          });
        }
      }
      this.prevPad = pad.buttons.map(b => !!b.pressed);
    }

    _update(dt) {
      this.dust.rotation.y += dt * 0.02;
      this._updateEffects(dt);
      if (this.state !== 'playing') {
        this._updateCamera(dt);
        return;
      }

      // Bullet Time
      const wantSlow = (this.keys['shift'] || this.mouse.right) && this.bulletEnergy > 1;
      if (wantSlow && !this.slowActive) this.audio.sfx('slowmo');
      this.slowActive = wantSlow;
      document.body.classList.toggle('slowmo', this.slowActive);
      if (this.slowActive) {
        this.bulletEnergy = Math.max(0, this.bulletEnergy - 26 * this.mods.chronoDrain * this.boostDrain * dt / (1 + 0.25 * this.up('chronos')));
        this.bulletTimeSec += dt;
      } else {
        this.bulletEnergy = Math.min(100, this.bulletEnergy + 9 * this.mods.chronoRegen * dt);
      }
      this.audio.setFever(this.slowActive);

      const eScale = this.slowActive ? this.mods.slowScale : 1;
      const pScale = this.slowActive ? 0.86 : 1;
      const pdt = dt * pScale;
      const edt = dt * eScale;
      this.elapsed += dt;
      this.invuln = Math.max(0, this.invuln - pdt);
      this.dashCooldown = Math.max(0, this.dashCooldown - pdt);
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer === 0) this.combo = 0;
      if (this.shieldRegenDelay > 0) this.shieldRegenDelay -= dt;
      else if (this.maxShield > 0) this.shield = Math.min(this.maxShield, this.shield + this.shieldRegenRate * dt);
      if (this.damageFlash > 0) { this.damageFlash = Math.max(0, this.damageFlash - dt * 3); document.body.classList.toggle('hurt', this.damageFlash > 0); }
      if (this.bannerTimer > 0) { this.bannerTimer -= dt; if (this.bannerTimer <= 0) $('wave-banner').classList.add('hidden'); }
      if (this.hintTimer > 0) { this.hintTimer -= dt; if (this.hintTimer <= 0) $('hint-toast').classList.add('hidden'); }

      this._updatePlayer(pdt);
      this._updateArenaAim();
      this._updateShooting(pdt);
      this._updateDrones(pdt, edt);
      this._updateSpawning(edt);
      this._updateEnemies(edt, pdt);
      this._updateBullets(edt, pdt);
      this._updateShards(pdt);
      this._updateCamera(dt);
      this._updateHUD();
      this.checkAchievements();
    }

    _updatePlayer(dt) {
      let dx = (this.keys['d'] || this.keys['arrowright'] ? 1 : 0) - (this.keys['a'] || this.keys['arrowleft'] ? 1 : 0);
      let dz = (this.keys['s'] || this.keys['arrowdown'] ? 1 : 0) - (this.keys['w'] || this.keys['arrowup'] ? 1 : 0);
      const len = Math.hypot(dx, dz);
      if (len > 0) { dx /= len; dz /= len; }
      const speed = 13.5 * this.mods.speed * (1 + 0.14 * this.up('speed'));

      if (this.dashTimer > 0) {
        this.dashTimer -= dt;
        this.player.x += this.dashDir.x * 44 * dt;
        this.player.z += this.dashDir.z * 44 * dt;
        if (Math.random() < 0.7) this._spawnAfterimage();
      } else {
        this.player.x += dx * speed * dt;
        this.player.z += dz * speed * dt;
      }
      this.player.x = clamp(this.player.x, -ARENA + 1.6, ARENA - 1.6);
      this.player.z = clamp(this.player.z, -ARENA + 1.6, ARENA - 1.6);
      this.playerGroup.position.set(this.player.x, 0, this.player.z);
      this.playerGroup.rotation.y = this.player.aimAngle;
      this.thruster.scale.set(1, len > 0 || this.dashTimer > 0 ? 1.4 : 0.65, 1);
      this.playerRing.rotation.z += dt * 1.5;
      this.playerLight.position.set(this.player.x, 4.5, this.player.z);
      this.playerCore.material.color.setHex(this.slowActive ? 0xffd166 : this.skin.core);
    }

    _updateArenaAim() {
      this.mouse.ndc.set(this.mouse.x / window.innerWidth * 2 - 1, -(this.mouse.y / window.innerHeight) * 2 + 1);
      if (this.mouse.ndc.lengthSq() > 0.001) {
        this.raycaster.setFromCamera(this.mouse.ndc, this.camera);
        const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this.aimPoint);
        if (hit) {
          const ax = this.aimPoint.x - this.player.x;
          const az = this.aimPoint.z - this.player.z;
          if (Math.hypot(ax, az) > 0.4) this.player.aimAngle = Math.atan2(ax, az);
        }
      }
    }

    _updateShooting(dt) {
      const W = window.ZH_BY_ID(window.ZH_CATALOG.WEAPONS, this.weaponSlots[this.weaponIdx]);
      const st = W.stats;
      // 自动Fire（按住LMB或手柄 RT）
      if (this.mouse.down) {
        if (st.ramp) this.vulcanHeat = Math.min(2, this.vulcanHeat + dt);
        const ramp = st.ramp ? (1 + 0.7 * Math.min(1, this.vulcanHeat / 1.2)) : 1;
        this.shootTimer -= dt;
        if (this.shootTimer <= 0) {
          this.shootTimer = st.cd / (1 + 0.22 * this.up('firerate')) / this.mods.fireRate / ramp;
          this._firePrimary(W);
        }
      } else this.vulcanHeat = Math.max(0, this.vulcanHeat - dt * 2.2);
      // Orbital Laser
      if (this.up('laser') > 0) {
        this.laserTimer -= dt;
        if (this.laserTimer <= 0) {
          this.laserTimer = 4.0 / (1 + 0.15 * (this.up('laser') - 1));
          this._fireLaser();
        }
      }
    }

    _firePrimary(W) {
      const st = W.stats;
      const extra = st.count > 1 ? Math.ceil(this.up('multishot') / 2) : this.up('multishot');
      const count = st.count + extra;
      const spread = st.count > 1 ? st.spread : st.spread + 0.11;
      const dirX = Math.sin(this.player.aimAngle), dirZ = Math.cos(this.player.aimAngle);
      const chronoMul = this.slowActive ? (this.mods.chronoDamage || 1) : 1;
      const dmg = st.dmg * (1 + 0.30 * this.up('damage')) * this.mods.damage * chronoMul * (this.runDamageMult || 1);
      for (let i = 0; i < count; i++) {
        const a = this.player.aimAngle + (i - (count - 1) / 2) * spread + (this.rand() - 0.5) * 0.012;
        this._spawnBullet(
          this.player.x + Math.sin(a) * 1.3, this.player.z + Math.cos(a) * 1.3,
          Math.sin(a), Math.cos(a), dmg,
          st.pierce + this.up('pierce'), st.explosive + this.up('explosive'), W.hex,
          { speed: st.speed, size: st.size, len: st.len, arc: st.arc || 0 }
        );
      }
      this.audio.sfx('shoot', { pitch: 0.9 + Math.random() * 0.2 });
      this._burst(this.player.x + dirX * 1.4, 1.0, this.player.z + dirZ * 1.4, W.hex, 2, 4);
    }

    _spawnBullet(x, z, dx, dz, dmg, pierce, explosive, color, opt) {
      opt = opt || {};
      const mesh = this._acquire(this.bulletPool, this.geos.bullet, this._mat(color));
      mesh.scale.set(opt.size || 0.8, opt.size || 0.8, opt.len || 1.8);
      mesh.position.set(x, 1.0, z);
      this.bullets.push({
        mesh, x, z, dx, dz, speed: opt.speed || 56, dmg, pierce, explosive,
        color, arc: opt.arc || 0, life: opt.life || 1.5, hitSet: new Set()
      });
    }

    _fireLaser() {
      const dx = Math.sin(this.player.aimAngle), dz = Math.cos(this.player.aimAngle);
      const length = 95;
      const geo = new THREE.CylinderGeometry(0.25, 0.25, length, 8);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9 }));
      mesh.rotation.z = Math.PI / 2;
      mesh.rotation.y = this.player.aimAngle - Math.PI / 2;
      mesh.position.set(this.player.x + dx * length / 2, 1.0, this.player.z + dz * length / 2);
      this.scene.add(mesh);
      this.effects.push({ mesh, life: 0.22, maxLife: 0.22, kind: 'laser' });
      this.audio.sfx('laser');
      const dmg = 70 * (1 + 0.30 * this.up('damage')) * (1 + 0.5 * this.up('laser')) * this.mods.damage * (this.runDamageMult || 1) * (this.slowActive ? (this.mods.chronoDamage || 1) : 1);
      for (const e of this.enemies) {
        const ex = e.x - this.player.x, ez = e.z - this.player.z;
        const proj = ex * dx + ez * dz;
        if (proj < 0 || proj > length) continue;
        const perp = Math.abs(ex * dz - ez * dx);
        if (perp < e.radius + 0.9) this._damageEnemy(e, dmg);
      }
      this.camShake = Math.max(this.camShake, 6);
    }

    // ---------- 冲刺 ----------
    tryDash() {
      if (this.state !== 'playing' || this.dashCooldown > 0) return;
      let dx = (this.keys['d'] || this.keys['arrowright'] ? 1 : 0) - (this.keys['a'] || this.keys['arrowleft'] ? 1 : 0);
      let dz = (this.keys['s'] || this.keys['arrowdown'] ? 1 : 0) - (this.keys['w'] || this.keys['arrowup'] ? 1 : 0);
      if (dx === 0 && dz === 0) { dx = Math.sin(this.player.aimAngle); dz = Math.cos(this.player.aimAngle); }
      const len = Math.hypot(dx, dz) || 1;
      this.dashDir.set(dx / len, 0, dz / len);
      this.dashTimer = 0.17;
      this.dashCooldown = 1.55 * Math.pow(0.85, this.up('speed')) * this.mods.dashCd;
      this.invuln = 0.4;
      this.dashCount++;
      this.audio.sfx('dash');
      // 冲击波
      const R = 6.5 * this.mods.shockwave;
      this._shockwave(this.player.x, this.player.z, this.playerTrailColor || 0x00e5ff, R);
      for (const e of this.enemies) {
        if (Math.hypot(e.x - this.player.x, e.z - this.player.z) < R) {
          this._damageEnemy(e, 28 * (1 + 0.3 * this.up('damage')) * this.mods.damage);
        }
      }
      this.ebullets = this.ebullets.filter(b => {
        if (Math.hypot(b.x - this.player.x, b.z - this.player.z) < R + 0.5) { this._release(this.ebulletPool, b.mesh); return false; }
        return true;
      });
    }

    _spawnAfterimage() {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), new THREE.MeshBasicMaterial({ color: this.playerTrailColor || 0x00e5ff, transparent: true, opacity: 0.45 }));
      m.scale.set(1, 0.62, 1.35);
      m.position.set(this.player.x, 1.05, this.player.z);
      this.scene.add(m);
      this.effects.push({ mesh: m, life: 0.28, maxLife: 0.28, kind: 'fade' });
    }

    _shockwave(x, z, color, maxR) {
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
      mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, 0.12, z);
      this.scene.add(mesh);
      this.effects.push({ mesh, life: 0.35, maxLife: 0.35, kind: 'ring', maxR });
    }

    // ---------- 无人机 ----------
    _updateDrones(dt, edt) {
      const want = this.up('drone');
      while (this.drones.length < want) {
        const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), this._mat(0xffd166));
        this.scene.add(mesh);
        this.drones.push({ mesh, angle: this.drones.length * Math.PI * 2 / Math.max(1, want), cd: 0.2 });
      }
      const time = this.elapsed * 2.2;
      for (const d of this.drones) {
        const a = time + d.angle;
        d.mesh.position.set(this.player.x + Math.cos(a) * 3.1, 1.5 + Math.sin(a * 2) * 0.25, this.player.z + Math.sin(a) * 3.1);
        d.mesh.rotation.y += dt * 4;
        d.cd -= dt;
        if (d.cd <= 0) {
          const target = this._nearestEnemy(d.mesh.position.x, d.mesh.position.z, 24);
          if (target) {
            d.cd = 0.62 / (1 + 0.15 * this.up('firerate'));
            const dx = target.x - d.mesh.position.x, dz = target.z - d.mesh.position.z;
            const l = Math.hypot(dx, dz) || 1;
            this._spawnBullet(d.mesh.position.x, d.mesh.position.z, dx / l, dz / l, 11 * (1 + 0.3 * this.up('damage')), 0, 0, 0xffd166);
          }
        }
      }
    }

    _nearestEnemy(x, z, maxDist) {
      let best = null, bd = maxDist;
      for (const e of this.enemies) {
        const d = Math.hypot(e.x - x, e.z - z);
        if (d < bd) { bd = d; best = e; }
      }
      return best;
    }

    // ---------- 刷怪与WAVE ----------
    _updateSpawning(edt) {
      this.waveTimer += edt;
      if (this.waveTimer >= 24) {
        this.waveTimer = 0;
        this.wave++;
        this.score += 500 * this.wave;
        this.showBanner(this.wave % 3 === 0 ? `WAVE ${this.wave}  ·  BOSS` : `WAVE ${this.wave}`, this.wave % 3 === 0);
        if (this.wave % 3 === 0) this._spawnEnemy('boss');
        this.checkAchievements();
      }

      this.spawnTimer -= edt;
      if (this.spawnTimer <= 0 && this.enemies.length < 95) {
        const w = this.wave;
        this.spawnTimer = Math.max(0.22, 1.15 - w * 0.055) * (0.75 + this.rand() * 0.45);
        const count = 1 + Math.floor(w / 4) + (this.rand() < 0.35 ? 1 : 0);
        const pool = ['stalker', 'stalker', 'stalker'];
        if (w >= 2) pool.push('shooter');
        if (w >= 3) pool.push('dasher');
        if (w >= 4) pool.push('splitter');
        if (w >= 6) pool.push('tank');
        for (let i = 0; i < count; i++) {
          const type = pool[Math.floor(this.rand() * pool.length)];
          this._spawnEnemy(type);
        }
      }
    }

    _spawnEnemy(type, x, z) {
      const def = ENEMY_TYPES[type];
      const hpScale = 1 + (this.wave - 1) * 0.16;
      let sx = x, sz = z;
      if (sx === undefined) {
        const a = this.rand() * Math.PI * 2;
        const dist = 26 + this.rand() * 10;
        sx = clamp(this.player.x + Math.cos(a) * dist, -ARENA + 2, ARENA - 2);
        sz = clamp(this.player.z + Math.sin(a) * dist, -ARENA + 2, ARENA - 2);
      }
      const mesh = new THREE.Mesh(this.geos[def.geo], this._neonMat(def.color, def.boss ? 1.3 : 1.0));
      mesh.position.set(sx, def.r * 1.1, sz);
      // 地面光环，提升 3D 空间可读性
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(def.r * 0.85, def.r * 1.08, 24),
        new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = -def.r * 1.1 + 0.06;
      mesh.add(halo);
      if (def.boss) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.16, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
        ring.rotation.x = Math.PI / 2;
        mesh.add(ring);
        mesh.userData.ring = ring;
        this.audio.sfx('boss');
        this.boss = null;
      }
      this.scene.add(mesh);
      const e = {
        type, def, mesh, x: sx, z: sz,
        hp: def.hp * hpScale, maxHp: def.hp * hpScale,
        radius: def.r, fireCd: 1.0 + this.rand(), dashCd: 1.4 + this.rand(),
        dashState: 'approach', dashTimer: 0, dx: 0, dz: 0,
        phase: this.rand() * Math.PI * 2, hitFlash: 0
      };
      this.enemies.push(e);
      if (def.boss) this.boss = e;
      return e;
    }

    _updateEnemies(edt, pdt) {
      const px = this.player.x, pz = this.player.z;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        if (e.hp <= 0) { this._killEnemy(e, i); continue; }
        const dx = px - e.x, dz = pz - e.z;
        const dist = Math.hypot(dx, dz) || 1;
        const nx = dx / dist, nz = dz / dist;
        e.phase += edt * 3;

        if (e.def.ranged) {
          if (dist > 17) { e.x += nx * e.def.speed * edt; e.z += nz * e.def.speed * edt; }
          else if (dist < 11) { e.x -= nx * e.def.speed * edt; e.z -= nz * e.def.speed * edt; }
          else { e.x += -nz * e.def.speed * 0.6 * edt; e.z += nx * e.def.speed * 0.6 * edt; }
          e.fireCd -= edt;
          if (e.fireCd <= 0) {
            e.fireCd = 1.85;
            this._spawnEnemyBullet(e.x, e.z, nx, nz, 18, e.def.dmg, 0xff9f1c);
          }
        } else if (e.def.dasher) {
          e.dashCd -= edt;
          if (e.dashState === 'approach') {
            e.x += nx * e.def.speed * edt; e.z += nz * e.def.speed * edt;
            if (dist < 15 && e.dashCd <= 0) { e.dashState = 'telegraph'; e.dashTimer = 0.55; }
          } else if (e.dashState === 'telegraph') {
            e.dashTimer -= edt;
            e.mesh.scale.setScalar(1 + Math.sin(this.elapsed * 35) * 0.18);
            if (e.dashTimer <= 0) { e.dashState = 'dash'; e.dashTimer = 0.42; e.dx = nx; e.dz = nz; e.mesh.scale.setScalar(1); }
          } else {
            e.x += e.dx * 30 * edt; e.z += e.dz * 30 * edt;
            e.dashTimer -= edt;
            if (e.dashTimer <= 0) { e.dashState = 'approach'; e.dashCd = 2.2; }
          }
        } else if (e.def.boss) {
          if (dist > 15) { e.x += nx * e.def.speed * edt; e.z += nz * e.def.speed * edt; }
          else { e.x += -nz * e.def.speed * 0.8 * edt; e.z += nx * e.def.speed * 0.8 * edt; }
          e.fireCd -= edt;
          if (e.fireCd <= 0) {
            e.fireCd = 2.1;
            const n = 14;
            for (let k = 0; k < n; k++) {
              const a = e.phase + k / n * Math.PI * 2;
              this._spawnEnemyBullet(e.x, e.z, Math.cos(a), Math.sin(a), 15, e.def.dmg, 0xff2e7e);
            }
          }
          e.dashCd -= edt;
          if (e.dashCd <= 0) {
            e.dashCd = 6.5;
            for (let k = 0; k < 3; k++) this._spawnEnemy('stalker', e.x + (k - 1) * 2.5, e.z + 2);
          }
          if (e.mesh.userData.ring) e.mesh.userData.ring.rotation.z += edt * 2;
        } else {
          e.x += nx * e.def.speed * edt;
          e.z += nz * e.def.speed * edt;
        }

        e.x = clamp(e.x, -ARENA + 1.5, ARENA - 1.5);
        e.z = clamp(e.z, -ARENA + 1.5, ARENA - 1.5);
        e.mesh.position.set(e.x, e.radius * 1.1 + Math.sin(e.phase) * 0.2, e.z);
        e.mesh.rotation.y += edt * (e.def.boss ? 0.6 : 1.8);
        if (e.hitFlash > 0) {
          e.hitFlash -= edt;
          e.mesh.material.emissiveIntensity = e.hitFlash > 0 ? 2.4 : 1.0;
        }

        // 接触DMG
        if (dist < e.radius + 0.95 && this.invuln <= 0) {
          this._hurtPlayer(e.def.dmg);
        }
      }
    }

    _spawnEnemyBullet(x, z, dx, dz, speed, dmg, color) {
      const mesh = this._acquire(this.ebulletPool, this.geos.ebullet, this._mat(color));
      mesh.position.set(x, 1.0, z);
      this.ebullets.push({ mesh, x, z, dx, dz, speed, dmg, life: 3.2 });
    }

    // ---------- 子弹碰撞 ----------
    _updateBullets(edt, pdt) {
      for (let i = this.bullets.length - 1; i >= 0; i--) {
        const b = this.bullets[i];
        b.x += b.dx * b.speed * edt;
        b.z += b.dz * b.speed * edt;
        b.life -= edt;
        b.mesh.position.set(b.x, 1.0, b.z);
        let remove = b.life <= 0 || Math.abs(b.x) > ARENA + 3 || Math.abs(b.z) > ARENA + 3;
        if (!remove) {
          for (const e of this.enemies) {
            if (e.hp <= 0 || b.hitSet.has(e)) continue;
            if (Math.hypot(e.x - b.x, e.z - b.z) < e.radius + 0.45) {
              b.hitSet.add(e);
              const crit = this.rand() < (0.18 * this.up('overdrive') + this.mods.crit);
              this._damageEnemy(e, b.dmg * (crit ? 2 : 1));
              this._burst(b.x, 1.0, b.z, crit ? 0xffd166 : b.color, 4, 6);
              if (b.explosive > 0) this._explode(b.x, b.z, 3.2 + b.explosive * 0.8, b.dmg * 0.65 * b.explosive);
              if (b.arc > 0) this._chainLightning(e, b.dmg * 0.55, b.arc);
              if (this.up('chain') > 0 && this.rand() < 0.35) this._chainLightning(e, b.dmg * 0.55);
              if (b.pierce > 0) b.pierce--;
              else { remove = true; break; }
            }
          }
        }
        if (remove) { this._release(this.bulletPool, b.mesh); this.bullets.splice(i, 1); }
      }

      for (let i = this.ebullets.length - 1; i >= 0; i--) {
        const b = this.ebullets[i];
        b.x += b.dx * b.speed * edt;
        b.z += b.dz * b.speed * edt;
        b.life -= edt;
        b.mesh.position.set(b.x, 1.0, b.z);
        let remove = b.life <= 0 || Math.abs(b.x) > ARENA + 2 || Math.abs(b.z) > ARENA + 2;
        if (!remove && Math.hypot(b.x - this.player.x, b.z - this.player.z) < 1.05 && this.invuln <= 0) {
          this._hurtPlayer(b.dmg);
          remove = true;
        }
        if (remove) { this._release(this.ebulletPool, b.mesh); this.ebullets.splice(i, 1); }
      }
    }

    _explode(x, z, radius, dmg) {
      this._shockwave(x, z, 0xff9f1c, radius);
      this._burst(x, 1.0, z, 0xff9f1c, 12, 12);
      this.audio.sfx('explode');
      for (const e of this.enemies) {
        if (e.hp > 0 && Math.hypot(e.x - x, e.z - z) < radius) this._damageEnemy(e, dmg);
      }
    }

    _chainLightning(from, dmg, extraJumps) {
      let cur = from;
      const hit = new Set([from]);
      const jumps = 1 + this.up('chain') + (extraJumps || 0);
      for (let k = 0; k < jumps; k++) {
        let best = null, bd = 9;
        for (const e of this.enemies) {
          if (e.hp <= 0 || hit.has(e)) continue;
          const d = Math.hypot(e.x - cur.x, e.z - cur.z);
          if (d < bd) { bd = d; best = e; }
        }
        if (!best) break;
        hit.add(best);
        const pts = [new THREE.Vector3(cur.x, 1.2, cur.z), new THREE.Vector3(best.x, 1.2, best.z)];
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xc77dff, transparent: true, opacity: 0.95 }));
        this.scene.add(line);
        this.effects.push({ mesh: line, life: 0.15, maxLife: 0.15, kind: 'fade' });
        this._damageEnemy(best, dmg);
        cur = best;
      }
    }

    _damageEnemy(e, dmg) {
      if (e.hp <= 0) return;
      e.hp -= dmg;
      e.hitFlash = 0.08;
      e.mesh.material.emissiveIntensity = 2.4;
      this.audio.sfx('hit');
      if (e.hp <= 0) {
        // 标记死亡，在下一帧统一清理（避免在遍历中修改数组）
        e.dead = true;
      }
    }

    _killEnemy(e, index) {
      this.enemies.splice(index, 1);
      this.scene.remove(e.mesh);
      this.bulletEnergy = Math.min(100, this.bulletEnergy + (6 + 4 * this.up('chronos')) * (this.mods.killEnergy || 1));
      this.kills++;
      this.combo++;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.comboTimer = 3.2;
      const mult = 1 + Math.min(5, this.combo * 0.04);
      this.score += Math.round(e.def.score * mult);
      this.dashCooldown = Math.max(0, this.dashCooldown - 0.08);
      this._burst(e.x, 1.2, e.z, e.def.color, e.def.boss ? 48 : 10, e.def.boss ? 18 : 9);
      if (e.def.boss || e.def.tank) { this._shockwave(e.x, e.z, e.def.color, e.def.boss ? 12 : 5); this.audio.sfx('explode'); }
      if (e.def.boss) {
        this.boss = null;
        this.audio.sfx('levelup');
        this.steam.unlockAchievement('BOSS_DOWN');
        this.showHint('★ BOSS DESTROYED · UPGRADE MODULE ACQUIRED ★');
        this._openUpgrade();
      }
      if (e.def.split) {
        for (let k = 0; k < 2; k++) {
          const mini = this._spawnEnemy('stalker', e.x + (k ? 1.5 : -1.5), e.z);
          mini.hp *= 0.55; mini.maxHp *= 0.55; mini.mesh.scale.setScalar(0.65); mini.radius *= 0.65;
        }
      }
      // 经验晶片
      const shards = e.def.boss ? 12 : 1;
      for (let k = 0; k < shards; k++) {
        const mesh = new THREE.Mesh(this.geos.shard, this._mat(e.def.boss ? 0xffd166 : 0x5ef2c8));
        mesh.position.set(e.x + (this.rand() - 0.5) * 1.2, 0.7, e.z + (this.rand() - 0.5) * 1.2);
        this.scene.add(mesh);
        this.shards.push({ mesh, x: mesh.position.x, z: mesh.position.z, value: e.def.xp / shards, life: 22 });
      }
      this.steam.addStat('TOTAL_KILLS', 1);
      this.checkAchievements();
    }

    _updateShards(dt) {
      const range = 7 * (1 + 0.6 * (this.up('magnet') + (this.mods.magnet || 0)));
      for (let i = this.shards.length - 1; i >= 0; i--) {
        const s = this.shards[i];
        s.life -= dt;
        const dx = this.player.x - s.x, dz = this.player.z - s.z;
        const d = Math.hypot(dx, dz) || 1;
        if (d < range) {
          const pull = 10 + (1 - d / range) * 26;
          s.x += dx / d * pull * dt;
          s.z += dz / d * pull * dt;
        }
        s.mesh.position.set(s.x, 0.7 + Math.sin(this.elapsed * 5 + i) * 0.15, s.z);
        s.mesh.rotation.y += dt * 4;
        if (d < 1.25) {
          this.xp += s.value * (1 + 0.2 * this.up('magnet')) * this.xpMult;
          this.audio.sfx('pickup');
          this.scene.remove(s.mesh);
          this.shards.splice(i, 1);
          if (this.xp >= this.xpNeed && this.state === 'playing') this._levelUp();
        } else if (s.life <= 0) {
          this.scene.remove(s.mesh);
          this.shards.splice(i, 1);
        }
      }
    }

    _levelUp() {
      this.xp -= this.xpNeed;
      this.level++;
      this.xpNeed = Math.round(28 + this.level * 16 + Math.pow(this.level, 1.35) * 4);
      this.score += 250 * this.level;
      this.audio.sfx('levelup');
      // 所有模块满级后不再弹空的升级面板，直接发放超频Supply并RESUME
      if (UPGRADES.every(u => this.up(u.id) >= u.max)) {
        this._grantSupply();
        this.showHint('★ ALL MODULES MAXED · SYSTEM OVERCLOCK SUPPLY GRANTED ★');
        this.checkAchievements();
        return;
      }
      this._openUpgrade();
    }

    _grantSupply() {
      this.hp = Math.min(this.maxHp, this.hp + 40);
      this.maxShield = Math.max(this.maxShield, 40);
      this.shield = this.maxShield;
      this.bulletEnergy = 100;
      this.score += 3000;
      this._updateHUD();
    }

    _openUpgrade() {
      const pool = UPGRADES.filter(u => this.up(u.id) < u.max);
      const copy = [...pool];
      const picks = [];
      while (picks.length < 3 && copy.length) picks.push(copy.splice(Math.floor(this.rand() * copy.length), 1)[0]);
      // 可选模块不足 3 个时用Supply卡补齐，保证界面始终有可选项
      while (picks.length < 3) picks.push(SUPPLY_CARD);
      this.choiceCards = picks;
      $('upgrade-cards').innerHTML = picks.map((u, i) => {
        const tag = u.id === 'supply' ? u.tag : `${u.tag} · LV ${this.up(u.id) + 1}/${u.max}`;
        return `<div class="card ${u.color}" data-i="${i}"><div class="icon">${u.icon}</div><div class="name">${u.name}</div><div class="desc">${u.desc}</div><div class="tag">${tag}</div><div class="key">[ ${i + 1} ]</div></div>`;
      }).join('');
      document.querySelectorAll('#upgrade-cards .card').forEach(el => {
        el.addEventListener('click', () => this.pickUpgrade(Number(el.dataset.i)));
      });
      const rr = $('btn-reroll');
      if (rr) {
        rr.classList.toggle('hidden', !(this.rerollTokens > 0));
        rr.textContent = `🎲 Reroll Upgrade (${this.rerollTokens} left)`;
      }
      this.state = 'upgrade';
      this._showScreen('screen-upgrade');
    }

    pickUpgrade(i) {
      const u = this.choiceCards && this.choiceCards[i];
      if (!u) return;
      if (u.id === 'supply') {
        this._grantSupply();
      } else {
        this.upgrades[u.id] = (this.upgrades[u.id] || 0) + 1;
        if (u.id === 'shield') { this.maxShield += 30; this.shield = this.maxShield; }
        if (u.id === 'vitality') { this.maxHp += 25; this.hp = Math.min(this.maxHp, this.hp + 35); }
      }
      this.upgradeCount++;
      this.audio.sfx('upgrade');
      this._refreshChips();
      this._updateHUD();
      this.state = 'playing';
      this._showScreen('none');
      if (this.xp >= this.xpNeed) this._levelUp();
      this.checkAchievements();
    }

    _refreshChips() {
      const owned = Object.entries(this.upgrades).filter(([, v]) => v > 0);
      $('chips').innerHTML = owned.map(([id, v]) => {
        const u = UPGRADES.find(z => z.id === id);
        return u ? `<div class="chip">${u.icon} ${u.name}<span>x${v}</span></div>` : '';
      }).join('');
    }

    _hurtPlayer(dmg) {
      if (this.invuln > 0) return;
      dmg *= this.mods.dmgTaken;
      this.invuln = 0.75;
      this.shieldRegenDelay = 4.0;
      this.combo = 0;
      this.camShake = 12;
      this.damageFlash = 1;
      document.body.classList.add('hurt');
      this.audio.sfx('hurt');
      if (this.shield > 0) {
        const absorb = Math.min(this.shield, dmg);
        this.shield -= absorb;
        dmg -= absorb;
      }
      this.hp -= dmg;
      if (this.hp <= 0) this.onDeath();
    }

    // ---------- 死亡 / 付费复活 ----------
    onDeath() {
      this.hp = 0;
      this.slowActive = false;
      document.body.classList.remove('slowmo');
      this.audio.setFever(false);
      if (this.autoReviveChips > 0) {
        this.autoReviveChips--;
        this._doRevive('Backup Revive Chip triggered automatically');
        return;
      }
      this.state = 'revive';
      this.audio.sfx('gameover');
      this._renderRevive();
      this._showScreen('screen-revive');
    }

    _renderRevive() {
      const R = window.ZH_CATALOG.REVIVE;
      const iaa = !!window.ZH_IAA_MODE;
      const maxRev = iaa ? 1 : R.maxPerRun;
      const cost = this.meta.reviveCost(this.reviveCount);
      const left = maxRev - this.reviveCount;
      const can = left > 0 && (iaa || this.meta.data.core >= cost);
      $('revive-info').innerHTML = `
        <div class="revive-stat"><b>${this.score.toLocaleString()}</b><span>SCORE</span></div>
        <div class="revive-stat"><b>WAVE ${String(this.wave).padStart(2, '0')}</b><span>WAVE REACHED</span></div>
        <div class="revive-stat"><b>${this.kills}</b><span>KILLS</span></div>
        <div class="revive-stat"><b>${left} / ${maxRev}</b><span>REVIVES LEFT</span></div>`;
      $('revive-price').textContent = left > 0
        ? (iaa ? `Watch a rewarded ad to reboot free · ${Math.round(R.hpRatio * 100)}% HP · Clear enemy bullets · Keep build & score`
               : `💎 ${cost} CORE · Full HP ${Math.round(R.hpRatio * 100)}% reboot · Clear bullets · Keep build & score`)
        : 'No revives left this run';
      $('btn-revive').disabled = !can;
      $('btn-revive').textContent = left <= 0 ? 'NO REVIVES LEFT'
        : (iaa ? '▶ WATCH AD · FREE REBOOT [R]' : `EMERGENCY REBOOT [R] · 💎 ${cost} CORE`);
      $('revive-wallet').textContent = iaa
        ? 'Free to play · No IAP · Supported by rewarded ads'
        : `Balance: 🪙 ${this.meta.data.cr.toLocaleString()} CR · 💎 ${this.meta.data.core.toLocaleString()} CORE`;
      $('btn-quick-topup').classList.toggle('hidden', iaa || can);
    }

    async tryRevive() {
      if (this.state !== 'revive') return;
      const R = window.ZH_CATALOG.REVIVE;
      if (window.ZH_IAA_MODE) {
        if (this.reviveCount >= 1) return;
        const playAd = window.ZH_REWARD_AD || (cb => cb(true));
        playAd(ok => { if (ok) this._doRevive('Rewarded Ad · Free Reboot Successful'); });
        return;
      }
      if (this.reviveCount >= R.maxPerRun) return;
      const cost = this.meta.reviveCost(this.reviveCount);
      const r = await this.meta.consumeRun('revive', {
        reviveCount: this.reviveCount,
        requestId: this.runId + '-revive-' + this.reviveCount
      });
      if (!r.ok) { this.showToast('REVIVE FAILED', r.msg); return; }
      this._doRevive(`Emergency Reboot Successful · -${cost} CORE`);
    }

    _doRevive(msg) {
      const R = window.ZH_CATALOG.REVIVE;
      this.reviveCount++;
      this.hp = Math.max(1, this.maxHp * R.hpRatio);
      this.shield = this.maxShield;
      this.bulletEnergy = 100;
      this.invuln = 2.2;
      this.camShake = 18;
      this.damageFlash = 0.6;
      if (R.clearBullets) this._clearList(this.ebullets, this.ebulletPool);
      this._shockwave(this.player.x, this.player.z, 0x00e5ff, 12);
      this.audio.sfx('levelup');
      this.state = 'playing';
      this._showScreen('none');
      this.showToast('Protocol Reboot', msg);
      this.refreshWallet();
      this._updateHUD();
    }

    quickTopup() {
      this.meta.loadServerConfig().then(() => this.metaUI.openPayDirect('t6'));
    }

    // ---------- 局内战术Supply站 ----------
    openSupply() {
      this.state = 'supply';
      this._renderSupply();
      this._showScreen('screen-supply');
    }

    closeSupply() {
      this.state = 'playing';
      this._showScreen('none');
      if (this.pendingExtraUpgrade) {
        this.pendingExtraUpgrade = false;
        this._levelUp();
      }
    }

    _renderSupply() {
      const items = window.ZH_CATALOG.SUPPLY_SHOP;
      const d = this.meta.data;
      $('supply-wallet').textContent = `🪙 ${d.cr.toLocaleString()} CR · 💎 ${d.core.toLocaleString()} CORE`;
      $('supply-grid').innerHTML = items.map(it => {
        const bought = !!this.supplyBought[it.id];
        const can = !bought && (it.cr ? d.cr >= it.cr : d.core >= it.core);
        const price = it.cr ? `🪙 ${it.cr} CR` : `💎 ${it.core} CORE`;
        return `<div class="supply-card ${it.color} ${bought ? 'bought' : ''}">
          <div class="shop-icon">${it.icon}</div><div class="shop-name">${it.name}</div>
          <div class="shop-desc">${it.desc}</div>
          <button class="meta-btn ${it.core ? 'gold' : 'cyan'}" data-supply="${it.id}" ${can ? '' : 'disabled'}>${bought ? 'PURCHASED THIS RUN' : price}</button>
        </div>`;
      }).join('');
      $('supply-grid').querySelectorAll('[data-supply]').forEach(b => {
        b.onclick = () => this.buySupply(b.dataset.supply);
      });
    }

    async buySupply(id) {
      if (this.supplyBought[id]) return;
      const r = await this.meta.consumeRun('supply', { id, requestId: this.runId + '-sup-' + id });
      if (!r.ok) { this.showToast('PURCHASE FAILED', r.msg); return; }
      const item = window.ZH_BY_ID(window.ZH_CATALOG.SUPPLY_SHOP, id);
      if (id === 'repair') this.hp = Math.min(this.maxHp, this.hp + this.maxHp * 0.6);
      else if (id === 'shield_inject') { this.maxShield += 30; this.shield = this.maxShield; }
      else if (id === 'chrono_battery') this.bulletEnergy = 100;
      else if (id === 'reroll') this.rerollTokens += 1;
      else if (id === 'fire_overclock') this.runDamageMult *= 1.25;
      else if (id === 'revive_chip') this.autoReviveChips += 1;
      this.supplyBought[id] = true;
      this.audio.sfx('upgrade');
      this.showToast('SUPPLY APPLIED', item.name);
      this.refreshWallet();
      this._updateHUD();
      if (id === 'extra_module') { this.pendingExtraUpgrade = true; this.closeSupply(); return; }
      this._renderSupply();
    }

    async gameOver() {
      if (this.gameOverDone) return;
      this.gameOverDone = true;
      this.hp = 0;
      this.state = 'gameover';
      this.slowActive = false;
      document.body.classList.remove('slowmo');
      this.audio.setFever(false);
      this.audio.sfx('gameover');
      this.steam.addStat('TOTAL_SCORE', this.score);
      this.steam.submitScore(this.score, this.daily);
      if (this.daily) this.steam.unlockAchievement('DAILY_DONE');
      this.checkAchievements();
      const earnedCr = await this.meta.settleRun(this);
      this.refreshWallet();
      $('go-score').textContent = this.score.toLocaleString();
      $('go-stats').innerHTML = [
        ['WAVE', this.wave], ['DESTROYED', this.kills], ['LEVEL', this.level],
        ['MAX COMBO', this.maxCombo], ['SURVIVED', this._fmtTime(this.elapsed)],
        ['REVIVES', this.reviveCount], ['RUN EARNINGS', '+' + earnedCr + ' CR'], ['BEST', this.steam.getBestScore().toLocaleString()]
      ].map(([k, v]) => `<div class="go-stat"><b>${v}</b><span>${k}</span></div>`).join('');
      this._showScreen('screen-gameover');
    }

    // ---------- 粒子 / 特效 ----------
    _burst(x, y, z, color, count, speed) {
      if (this.particles.length > this.particleCap) return;
      const n = Math.max(1, Math.round(count * clamp(this.particleCap / 320, 0.2, 1.4)));
      for (let i = 0; i < n; i++) {
        const mesh = this._acquire(this.particlePool, this.geos.particle, this._mat(color));
        mesh.position.set(x, y, z);
        const s = 0.5 + Math.random() * 0.9;
        mesh.scale.setScalar(s);
        const a = Math.random() * Math.PI * 2;
        const up = Math.random() * 0.8 + 0.2;
        this.particles.push({
          mesh, vx: Math.cos(a) * speed * (0.4 + Math.random()), vy: up * speed * 0.7,
          vz: Math.sin(a) * speed * (0.4 + Math.random()), life: 0.35 + Math.random() * 0.35, maxLife: 0.7, s
        });
      }
    }

    _updateEffects(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y = Math.max(0.1, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        p.vy -= 18 * dt;
        p.mesh.scale.setScalar(Math.max(0.01, p.s * p.life / p.maxLife));
        if (p.life <= 0) { this._release(this.particlePool, p.mesh); this.particles.splice(i, 1); }
      }
      for (let i = this.effects.length - 1; i >= 0; i--) {
        const ef = this.effects[i];
        ef.life -= dt;
        const t = clamp(ef.life / ef.maxLife, 0, 1);
        if (ef.kind === 'ring') {
          const r = 1 + (1 - t) * ef.maxR;
          ef.mesh.scale.set(r, r, 1);
          ef.mesh.material.opacity = t * 0.85;
        } else {
          ef.mesh.material.opacity = t * 0.9;
        }
        if (ef.life <= 0) { this.scene.remove(ef.mesh); this.effects.splice(i, 1); }
      }
    }

    _updateCamera(dt) {
      const tx = this.player.x * 0.68, tz = this.player.z * 0.68 + 22;
      const target = new THREE.Vector3(tx, 21.5, tz);
      this.camera.position.lerp(target, Math.min(1, dt * 4.5));
      if (this.shakeEnabled && this.camShake > 0.2) {
        this.camera.position.x += (Math.random() - 0.5) * this.camShake * 0.25;
        this.camera.position.y += (Math.random() - 0.5) * this.camShake * 0.2;
        this.camShake = Math.max(0, this.camShake - dt * 38);
      }
      this.camera.lookAt(this.player.x * 0.8, 0, this.player.z * 0.8 - 2);
    }

    // ---------- HUD & 成就 ----------
    _fmtTime(sec) {
      return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
    }

    _updateHUD() {
      $('hp-fill').style.width = (100 * clamp(this.hp / this.maxHp, 0, 1)) + '%';
      $('hp-text').textContent = `${Math.ceil(this.hp)}/${this.maxHp}`;
      $('shd-fill').style.width = (100 * (this.maxShield ? clamp(this.shield / this.maxShield, 0, 1) : 0)) + '%';
      $('shd-text').textContent = `${Math.ceil(this.shield)}/${this.maxShield}`;
      $('chrono-fill').style.width = this.bulletEnergy + '%';
      $('chrono-text').textContent = Math.round(this.bulletEnergy) + '%';
      $('dash-indicator').textContent = this.dashCooldown > 0 ? `DASH ${this.dashCooldown.toFixed(1)}s` : 'DASH READY [SPACE]';
      $('dash-indicator').classList.toggle('cooling', this.dashCooldown > 0);
      $('wave-label').textContent = `WAVE ${String(this.wave).padStart(2, '0')}`;
      $('score-label').textContent = this.score.toLocaleString();
      $('combo-label').textContent = `x${this.combo} COMBO`;
      $('combo-label').classList.toggle('hidden', this.combo < 3);
      $('lvl-label').textContent = this.level;
      $('xp-fill').style.width = (100 * clamp(this.xp / this.xpNeed, 0, 1)) + '%';
      $('kills-label').textContent = this.kills;
      $('time-label').textContent = this._fmtTime(this.elapsed);
      $('crosshair').classList.toggle('slow', this.slowActive);
      if (this.boss && this.boss.hp > 0) {
        $('boss-wrap').classList.remove('hidden');
        $('boss-fill').style.width = (100 * clamp(this.boss.hp / this.boss.maxHp, 0, 1)) + '%';
      } else $('boss-wrap').classList.add('hidden');

      if ($('w-slot-a')) {
        const W = window.ZH_CATALOG.WEAPONS;
        const a = window.ZH_BY_ID(W, this.weaponSlots[0]);
        const b = window.ZH_BY_ID(W, this.weaponSlots[1]);
        $('w-slot-a').innerHTML = `${a.icon} ${a.name}`;
        $('w-slot-b').innerHTML = `${b.icon} ${b.name}`;
        $('w-slot-a').classList.toggle('active', this.weaponIdx === 0);
        $('w-slot-b').classList.toggle('active', this.weaponIdx === 1);
      }
      if ($('char-name') && this.char) $('char-name').textContent = `${this.char.icon} ${this.char.name}`;
    }

    showBanner(text, boss) {
      const el = $('wave-banner');
      el.textContent = text;
      el.classList.remove('hidden');
      el.classList.toggle('boss', !!boss);
      this.bannerTimer = 2.0;
    }

    showHint(text) {
      const el = $('hint-toast');
      el.textContent = text;
      el.classList.remove('hidden');
      this.hintTimer = 2.6;
    }

    showToast(name, desc) {
      const el = document.createElement('div');
      el.className = 'toast';
      el.innerHTML = `<div class="t1">★ STEAM ACHIEVEMENT UNLOCKED</div><div class="t2">${name}</div>`;
      $('toasts').appendChild(el);
      this.audio.sfx('achievement');
      setTimeout(() => el.remove(), 3600);
    }

    checkAchievements() {
      const s = this.steam;
      if (this.kills >= 1) s.unlockAchievement('FIRST_KILL');
      if (this.kills >= 100) s.unlockAchievement('KILL_100');
      if (this.kills >= 500) s.unlockAchievement('KILL_500');
      if (this.combo >= 25) s.unlockAchievement('COMBO_25');
      if (this.combo >= 60) s.unlockAchievement('COMBO_60');
      if (this.bulletTimeSec >= 10) s.unlockAchievement('BULLET_TIME_10');
      if (this.dashCount >= 50) s.unlockAchievement('DASH_50');
      if (this.wave >= 10) s.unlockAchievement('WAVE_10');
      if (this.upgradeCount >= 5) s.unlockAchievement('UPGRADE_5');
      if (this.score >= 50000) s.unlockAchievement('SCORE_50K');
      s.setMaxStat('BEST_SCORE', this.score);
      s.setMaxStat('BEST_COMBO', this.maxCombo);
      s.setMaxStat('MAX_WAVE', this.wave);
      s.saveCloud('progress', { score: this.score, wave: this.wave, kills: this.kills, level: this.level, upgrades: this.upgrades, daily: this.daily });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.neonRamen = new ZeroHourGame();
    if (new URLSearchParams(location.search).get('daily') === '1') window.neonRamen.startRun(true);
  });
})();
