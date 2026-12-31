/* ============================================================
   ZERO HOUR V3 · 玩家档案 / 云端账户 / 真实收款 / 装备养成 / 性能
   - 离线：localStorage 本地档案（演示支付，明确标注不扣费）
   - 在线：连接 server/server.js，账户登录 + 服务端权威订单与发货
   - 双货币：CR 信用点（对局产出） / CORE 晶核（真实充值）
   ============================================================ */
(function () {
  'use strict';

  const C = window.ZH_CATALOG;
  const byId = window.ZH_BY_ID;
  const KEY = 'zero_hour_profile_v2';
  const URL_KEY = 'zero_hour_server_url';
  const TOKEN_KEY = 'zero_hour_token';
  const $ = id => document.getElementById(id);
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  };
  const uid = () => 'ZH-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function defaults() {
    return {
      version: 3,
      cr: 500,
      core: 0,
      owned: {
        chars: ['vanguard'],
        weapons: ['pulse'],
        skins: ['neon'],
        arenas: ['sector07']
      },
      equipment: {},
      boosts: {},
      activeBoosts: [],
      equipped: { char: 'vanguard', main: 'pulse', off: 'pulse', skin: 'neon', arena: 'sector07' },
      firstCharge: false,
      orders: [],
      spentIds: [],
      dailyClaim: '',
      lifetime: { runs: 0, kills: 0, bestScore: 0, totalCr: 0, totalRmb: 0 },
      settings: {
        quality: 'medium',
        pixelRatio: null,
        particles: null,
        maxFps: null,
        showFps: false,
        scanlines: true,
        shake: true,
        autoQuality: false
      }
    };
  }

  function qrSvg(text, size) {
    if (!window.qrcode || !text) return '';
    try {
      const q = window.qrcode(0, 'M');
      q.addData(text);
      q.make();
      const n = q.getModuleCount();
      const cell = size / n;
      let rects = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        if (q.isDark(r, c)) rects += `<rect x="${(c * cell).toFixed(2)}" y="${(r * cell).toFixed(2)}" width="${(cell + 0.2).toFixed(2)}" height="${(cell + 0.2).toFixed(2)}"/>`;
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#fff"/><g fill="#000">${rects}</g></svg>`;
    } catch (e) { return ''; }
  }

  class MetaProfile {
    constructor() {
      this.data = defaults();
      this.serverUrl = window.ZH_IAA_MODE ? '' : (localStorage.getItem(URL_KEY) || window.ZH_SERVER_URL || '').replace(/\/$/, '');
      this.token = window.ZH_IAA_MODE ? '' : (localStorage.getItem(TOKEN_KEY) || '');
      this.username = '';
      this.serverConfig = null;
      this.load();
      if (this.token) {
        this.api('/api/me').then(j => {
          this.username = j.profile && j.profile.username || '';
          this.applyServerProfile(j.profile);
        }).catch(() => { /* 服务端暂时不可用时保留会话，等待重试 */ });
      }
    }

    get online() { return !!(this.serverUrl && this.token); }

    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return;
        const d = JSON.parse(raw);
        const base = defaults();
        this.data = {
          ...base, ...d,
          owned: { ...base.owned, ...(d.owned || {}) },
          equipment: { ...(d.equipment || {}) },
          boosts: { ...(d.boosts || {}) },
          equipped: { ...base.equipped, ...(d.equipped || {}) },
          lifetime: { ...base.lifetime, ...(d.lifetime || {}) },
          settings: { ...base.settings, ...(d.settings || {}) },
          orders: Array.isArray(d.orders) ? d.orders.slice(0, 40) : [],
          spentIds: Array.isArray(d.spentIds) ? d.spentIds.slice(-200) : []
        };
        ['chars', 'weapons', 'skins', 'arenas'].forEach(k => {
          if (!this.data.owned[k] || !this.data.owned[k].length) this.data.owned[k] = base.owned[k];
        });
        const eq = this.data.equipped;
        if (!this.data.owned.chars.includes(eq.char)) eq.char = 'vanguard';
        if (!this.data.owned.weapons.includes(eq.main)) eq.main = 'pulse';
        if (!this.data.owned.weapons.includes(eq.off)) eq.off = 'pulse';
        if (!this.data.owned.skins.includes(eq.skin)) eq.skin = 'neon';
        if (!this.data.owned.arenas.includes(eq.arena)) eq.arena = 'sector07';
      } catch (e) { this.data = defaults(); }
    }

    save() {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.data));
        if (window.steamBridge) window.steamBridge.saveCloud('meta', this.data);
      } catch (e) { /* 隐私模式降级内存存档 */ }
    }

    reset() {
      this.data = defaults();
      this.save();
    }

    // ---------- 服务端通信 ----------
    setServerUrl(url) {
      this.serverUrl = String(url || '').trim().replace(/\/$/, '');
      if (this.serverUrl) localStorage.setItem(URL_KEY, this.serverUrl);
      else localStorage.removeItem(URL_KEY);
    }
    setSession(token, username) {
      this.token = token || '';
      this.username = username || '';
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    }
    async api(path, opts = {}) {
      if (!this.serverUrl) throw new Error('尚未连接收款服务端');
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      try {
        // 同源部署在带分享码的公网网关后时，需透传 sharecode 才会放行 API
        let reqPath = path;
        if (typeof location !== 'undefined') {
          const sc = new URLSearchParams(location.search).get('sharecode');
          if (sc) reqPath += (path.includes('?') ? '&' : '?') + 'sharecode=' + encodeURIComponent(sc);
        }
        const r = await fetch(this.serverUrl + reqPath, {
          ...opts,
          signal: ctrl.signal,
          headers: {
            'Content-Type': 'application/json',
            ...(this.token ? { Authorization: 'Bearer ' + this.token } : {}),
            ...(opts.headers || {})
          }
        });
        const j = await r.json().catch(() => ({ ok: false, msg: '服务端响应异常' }));
        if (!r.ok || !j.ok) throw new Error(j.msg || '请求失败 (' + r.status + ')');
        return j;
      } finally { clearTimeout(timer); }
    }
    async loadServerConfig() {
      if (!this.serverUrl) { this.serverConfig = null; return null; }
      try {
        const cfg = await this.api('/api/config');
        this.serverConfig = cfg;
        return cfg;
      } catch (e) { this.serverConfig = null; return null; }
    }
    async register(username, password) {
      const j = await this.api('/api/auth/register', { method: 'POST', body: JSON.stringify({ username, password }) });
      this.setSession(j.token, username);
      await this.syncToServer();
      this.applyServerProfile(j.profile);
      return j;
    }
    async login(username, password) {
      const j = await this.api('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
      this.setSession(j.token, username);
      this.applyServerProfile(j.profile);
      return j;
    }
    logout() { this.setSession('', ''); }
    async syncToServer() {
      if (!this.online) return;
      const d = this.data;
      await this.api('/api/sync', {
        method: 'POST',
        body: JSON.stringify({
          owned: d.owned, equipment: d.equipment, boosts: d.boosts,
          activeBoosts: d.activeBoosts, equipped: d.equipped,
          dailyClaim: d.dailyClaim, lifetime: d.lifetime, settings: d.settings
        })
      });
    }
    applyServerProfile(p) {
      if (!p) return;
      const d = this.data;
      d.cr = p.cr; d.core = p.core;
      d.owned = { ...d.owned, ...(p.owned || {}) };
      d.equipment = { ...(p.equipment || {}) };
      d.boosts = { ...(p.boosts || {}) };
      d.activeBoosts = (p.activeBoosts || []).slice();
      d.equipped = { ...d.equipped, ...(p.equipped || {}) };
      d.firstCharge = !!p.firstCharge;
      d.dailyClaim = p.dailyClaim || '';
      d.lifetime = { ...d.lifetime, ...(p.lifetime || {}) };
      d.settings = { ...d.settings, ...(p.settings || {}) };
      d.orders = (p.orders || []).slice();
      d.spentIds = (d.spentIds || []).slice(-200);
      this.save();
    }

    // ---------- 基础资产 ----------
    has(type, id) {
      if (type === 'boosts') return (this.data.boosts[id] || 0) > 0;
      return !!(this.data.owned[type] && this.data.owned[type].includes(id));
    }
    addCr(n) {
      this.data.cr = Math.max(0, this.data.cr + n);
      if (n > 0) this.data.lifetime.totalCr += n;
      this.save();
    }
    addCore(n) { this.data.core = Math.max(0, this.data.core + n); this.save(); }

    async buy(type, id, currency) {
      const list = { chars: C.CHARACTERS, weapons: C.WEAPONS, skins: C.SKINS, arenas: C.ARENAS, boosts: C.BOOSTS }[type];
      const item = byId(list, id);
      if (!item || this.has(type, id)) return { ok: false, msg: '已拥有' };
      if (this.online && !window.ZH_IAA_MODE) {
        try {
          const j = await this.api('/api/spend', { method: 'POST', body: JSON.stringify({ kind: 'buy', type, id, currency }) });
          this.applyServerProfile(j.profile);
          return { ok: true, item, server: true };
        } catch (e) { return { ok: false, msg: e.message }; }
      }
      const price = item.price || { cr: 0, core: 0 };
      const cost = price[currency] || 0;
      if (cost <= 0 || this.data[currency] < cost) return { ok: false, msg: currency === 'core' ? '晶核不足，请先充值' : '信用点不足' };
      this.data[currency] -= cost;
      if (type === 'boosts') this.data.boosts[id] = (this.data.boosts[id] || 0) + 1;
      else this.data.owned[type].push(id);
      this.save();
      return { ok: true, item };
    }

    async equipUpgrade(id) {
      const item = byId(C.EQUIPMENT, id);
      const lv = this.data.equipment[id] || 0;
      if (!item || item.id !== id || lv >= item.max) return { ok: false, msg: '已达满级' };
      if (this.online && !window.ZH_IAA_MODE) {
        try {
          const j = await this.api('/api/spend', { method: 'POST', body: JSON.stringify({ kind: 'equip_upgrade', id }) });
          this.applyServerProfile(j.profile);
          return { ok: true, level: j.level, item, server: true };
        } catch (e) { return { ok: false, msg: e.message }; }
      }
      const [crCost, rawCore] = item.costs[lv];
      const coreCost = window.ZH_IAA_MODE ? 0 : rawCore;
      if (this.data.cr < crCost || this.data.core < coreCost) return { ok: false, msg: '信用点或晶核不足' };
      this.data.cr -= crCost; this.data.core -= coreCost;
      this.data.equipment[id] = lv + 1;
      this.save();
      return { ok: true, level: lv + 1, item };
    }

    // 局内复活 / 补给消费（服务端 requestId 幂等）
    async consumeRun(kind, payload) {
      const rid = payload.requestId || uid();
      const body = { kind, ...payload, requestId: rid };
      if (this.online && !window.ZH_IAA_MODE) {
        try {
          const j = await this.api('/api/spend', { method: 'POST', body: JSON.stringify(body) });
          this.applyServerProfile(j.profile);
          return { ok: true, ...j };
        } catch (e) { return { ok: false, msg: e.message }; }
      }
      let costCr = 0, costCore = 0;
      if (kind === 'revive') {
        const disc = 2 * (this.data.equipment.revive_proto || 0);
        costCore = Math.max(2, C.REVIVE.baseCore + Math.min(C.REVIVE.maxPerRun, payload.reviveCount || 0) * C.REVIVE.stepCore - disc);
      } else {
        const item = byId(C.SUPPLY_SHOP, payload.id);
        costCr = item.cr || 0; costCore = item.core || 0;
      }
      if (window.ZH_IAA_MODE) costCore = 0;
      if (this.data.cr < costCr || this.data.core < costCore) return { ok: false, msg: '信用点不足，再打一局获取' };
      this.data.cr -= costCr; this.data.core -= costCore;
      this.save();
      return { ok: true, costCr, costCore };
    }

    reviveCost(reviveCount) {
      const disc = 2 * (this.data.equipment.revive_proto || 0);
      return Math.max(2, C.REVIVE.baseCore + Math.min(C.REVIVE.maxPerRun, reviveCount) * C.REVIVE.stepCore - disc);
    }

    equip(type, id) {
      if (!this.has(type, id)) return false;
      if (type === 'chars') this.data.equipped.char = id;
      else if (type === 'skins') this.data.equipped.skin = id;
      else if (type === 'arenas') this.data.equipped.arena = id;
      else if (type === 'weapons') this.data.equipped.main = id;
      this.save();
      return true;
    }
    equipOffhand(id) {
      if (!this.has('weapons', id)) return false;
      this.data.equipped.off = id;
      this.save();
      return true;
    }
    toggleBoost(id) {
      const list = this.data.activeBoosts;
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1);
      else {
        if ((this.data.boosts[id] || 0) <= 0) return false;
        if (list.length >= 2) return 'limit';
        list.push(id);
      }
      this.save();
      return true;
    }

    // ---------- 充值 ----------
    async topup(tierId, demo = false) {
      const tier = byId(C.TOPUPS, tierId);
      if (!tier) return { ok: false, msg: '无效档位' };
      if (demo || !this.online) {
        const double = !this.data.firstCharge;
        const core = tier.core + tier.bonus + (double ? tier.core : 0);
        const order = {
          id: 'DEMO-' + uid(), tier: tier.id, rmb: tier.rmb, core,
          bonus: tier.bonus, firstChargeBonus: double ? tier.core : 0,
          time: new Date().toLocaleString('zh-CN', { hour12: false }), status: 'paid',
          channel: '本地演示（不扣费）'
        };
        this.data.core += core;
        this.data.firstCharge = true;
        this.data.lifetime.totalRmb += tier.rmb;
        this.data.orders.unshift(order);
        this.data.orders = this.data.orders.slice(0, 40);
        this.save();
        return { ok: true, mode: 'demo', order, core };
      }
      const j = await this.api('/api/orders', { method: 'POST', body: JSON.stringify({ tier: tier.id }) });
      return { ok: true, mode: 'server', order: j.order, qrDataUrl: j.qrDataUrl, receiveLink: j.receiveLink, note: j.note };
    }
    async pollOrder(orderId) {
      const j = await this.api('/api/orders/' + encodeURIComponent(orderId));
      if (j.core !== undefined) this.data.core = j.core;
      if (j.order && j.order.status === 'paid') {
        this.data.orders = this.data.orders.filter(o => o.id !== j.order.id);
        this.data.orders.unshift({ id: j.order.id, rmb: j.order.rmb, core: j.order.core, time: j.order.paidAt, channel: j.order.channel, status: 'paid' });
        this.save();
      }
      return j;
    }
    async markOrderPaid(orderId) {
      return this.api('/api/orders/' + encodeURIComponent(orderId) + '/mark-paid', { method: 'POST', body: '{}' });
    }

    claimDaily() {
      if (this.data.dailyClaim === today()) return null;
      this.data.dailyClaim = today();
      this.addCr(250);
      const gift = ['medkit', 'overclock', 'chrono_cell', 'double_xp'][Math.floor(Math.random() * 4)];
      this.data.boosts[gift] = (this.data.boosts[gift] || 0) + 1;
      this.save();
      return { cr: 250, gift };
    }

    async settleRun(game) {
      const cr = Math.round(game.score / 22 + game.kills * 1.2 + game.wave * 18);
      const runId = game.runId || uid();
      if (this.online && !window.ZH_IAA_MODE) {
        try {
          const j = await this.api('/api/settle', {
            method: 'POST',
            body: JSON.stringify({ runId, score: game.score, kills: game.kills, wave: game.wave, elapsed: game.elapsed })
          });
          this.applyServerProfile(j.profile);
          return j.cr;
        } catch (e) { /* 网络异常时本地结算 */ }
      }
      this.addCr(cr);
      this.data.lifetime.runs++;
      this.data.lifetime.kills += game.kills;
      this.data.lifetime.bestScore = Math.max(this.data.lifetime.bestScore, game.score);
      for (const id of this.data.activeBoosts) this.data.boosts[id] = Math.max(0, (this.data.boosts[id] || 0) - 1);
      this.data.activeBoosts = [];
      this.save();
      return cr;
    }

    getLoadout() {
      const eq = this.data.equipped;
      return {
        char: byId(C.CHARACTERS, eq.char),
        main: byId(C.WEAPONS, eq.main),
        off: byId(C.WEAPONS, eq.off),
        skin: byId(C.SKINS, eq.skin),
        arena: byId(C.ARENAS, eq.arena),
        boosts: this.data.activeBoosts.slice(),
        equipment: this.data.equipment || {}
      };
    }
    qualityVal(key) {
      const s = this.data.settings;
      const preset = C.QUALITY[s.quality] || C.QUALITY.high;
      return s[key] !== null && s[key] !== undefined ? s[key] : preset[key];
    }
    setQuality(name) {
      if (!C.QUALITY[name]) return;
      this.data.settings.quality = name;
      this.data.settings.pixelRatio = null;
      this.data.settings.particles = null;
      this.data.settings.maxFps = null;
      this.save();
    }
  }

  // ============================================================
  // 商城 / 军械库 / 装备 / 充值 / 账户 / 设置 UI
  // ============================================================
  const ALL_TABS = [
    ['loadout', '战备总览'], ['chars', '角色'], ['weapons', '武器'],
    ['equipment', '永久装备'], ['skins', '机甲皮肤'], ['arenas', '竞技场'], ['boosts', '战前增益'],
    ['topup', '充值中心'], ['orders', '订单'], ['account', '账户'], ['settings', '性能设置']
  ];
  // IAA 纯净发行版：隐藏全部充值/订单/账户入口，仅保留免费游戏进度
  const TABS = window.ZH_IAA_MODE
    ? ALL_TABS.filter(t => !['topup', 'orders', 'account'].includes(t[0]))
    : ALL_TABS;
  const TYPE_LABEL = { chars: '角色', weapons: '武器', skins: '机甲皮肤', arenas: '竞技场', boosts: '战前增益' };

  class MetaUI {
    constructor(game, profile) {
      this.game = game;
      this.p = profile;
      this.tab = 'loadout';
      this.pollTimer = null;
      this.activeOrder = null;
      this.render = this.render.bind(this);
      this._bind();
    }

    _bind() {
      const tabs = $('meta-tabs');
      tabs.innerHTML = TABS.map(([id, label]) => `<button class="meta-tab" data-tab="${id}">${label}</button>`).join('');
      tabs.addEventListener('click', e => {
        const b = e.target.closest('[data-tab]');
        if (!b) return;
        this.game.audio.sfx('click');
        this.tab = b.dataset.tab;
        if (this.tab === 'topup' || this.tab === 'account') this.p.loadServerConfig().then(() => this.render());
        else this.render();
      });
      $('meta-close').addEventListener('click', () => this.close());
      $('meta-body').addEventListener('click', async e => {
        const el = e.target.closest('[data-act2]');
        if (!el) return;
        this.game.audio.unlock();
        this.game.audio.sfx('click');
        await this._action(el.dataset.act2, el.dataset);
        this.render();
        this.game.refreshWallet();
      });
      $('meta-body').addEventListener('change', e => {
        const el = e.target.closest('[data-setting]');
        if (!el) return;
        const k = el.dataset.setting;
        let v = el.type === 'checkbox' ? el.checked : el.value;
        if (el.dataset.num === '1') v = Number(v);
        this.p.data.settings[k] = v;
        this.p.save();
        this.game.applySettings();
        this.render();
      });
      $('meta-body').addEventListener('input', e => {
        const el = e.target.closest('[data-slider]');
        if (!el) return;
        const k = el.dataset.slider;
        this.p.data.settings[k] = Number(el.value);
        this.p.save();
        this.game.applySettings();
        const out = $('sl-' + k);
        if (out) out.textContent = el.value;
      });
      $('pay-cancel').addEventListener('click', () => this.closePayModal());
      $('pay-confirm').addEventListener('click', () => this._confirmPay());
      $('pay-mark').addEventListener('click', () => this._markTransferred());
    }

    open(tab) {
      this.tab = tab || 'loadout';
      this.game.state = 'meta';
      this.game._showScreen('screen-meta');
      if (this.tab === 'topup' || this.tab === 'account') this.p.loadServerConfig().then(() => this.render());
      else this.render();
    }

    close() {
      this.closePayModal();
      this.game.state = 'title';
      this.game._showScreen('screen-title');
      this.game.applyLoadout();
      this.game.refreshWallet();
    }

    closePayModal() {
      if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
      this.activeOrder = null;
      $('pay-modal').classList.add('hidden');
    }

    _showPayConfirm(tierId) {
      const cfg = this.p.serverConfig;
      const ready = this.p.online && cfg && cfg.paymentReady;
      this.pendingTier = tierId;
      this.pendingDemo = !ready;
      const tier = byId(C.TOPUPS, tierId);
      const dbl = !this.p.data.firstCharge;
      $('pay-tier').textContent = `${tier.tag ? '[' + tier.tag + '] ' : ''}¥${tier.rmb} 档位`;
      $('pay-core').textContent = `${tier.core} + ${tier.bonus} 赠送${dbl ? ` + ${tier.core} 首充双倍` : ''} = ${tier.core + tier.bonus + (dbl ? tier.core : 0)} CORE`;
      $('pay-warn').innerHTML = ready
        ? '确认后将创建真实收款订单，支付到账后由服务端发放晶核。'
        : '<b>本地演示模式</b>：未登录账户或未连接收款服务端，此次充值仅增加本地演示晶核，<b>不产生真实扣费、站长也收不到钱</b>。要真实收款请到「账户」页登录并连接服务端。';
      $('pay-qr-box').innerHTML = '';
      $('pay-order-id').textContent = '';
      $('pay-status').textContent = '';
      $('pay-mark').classList.add('hidden');
      $('pay-copy').classList.add('hidden');
      $('pay-confirm').classList.remove('hidden');
      $('pay-confirm').textContent = ready ? '创建收款订单' : '确认领取演示晶核';
      $('pay-modal').classList.remove('hidden');
    }

    // 复活 / 局内补给站快捷充值，不离开当前战斗界面
    openPayDirect(tierId) { this._showPayConfirm(tierId || 't6'); }

    async _confirmPay() {
      if (this.pendingDemo) {
        const res = await this.p.topup(this.pendingTier, true);
        $('pay-modal').classList.add('hidden');
        if (res.ok) {
          this.game.audio.sfx('achievement');
          this.game.showToast('演示晶核已到账', `+${res.core} CORE（本地演示，未扣费）`);
          this.tab = 'loadout';
        }
        this.render();
        this.game.refreshWallet();
        return;
      }
      const btn = $('pay-confirm');
      btn.disabled = true; btn.textContent = '创建订单…';
      try {
        const res = await this.p.topup(this.pendingTier);
        if (!res.ok) throw new Error(res.msg || '下单失败');
        this.activeOrder = res.order;
        this._renderPayOrder(res);
        this._startPolling(res.order.id);
      } catch (e) {
        $('pay-modal').classList.add('hidden');
        this.game.showToast('下单失败', e.message);
      }
      btn.disabled = false; btn.textContent = '确认支付';
    }

    _renderPayOrder(res) {
      const o = res.order;
      const mode = this.p.serverConfig ? this.p.serverConfig.payMode : 'manual_qr';
      const qrImg = res.qrDataUrl ? `<img class="pay-qr" src="${res.qrDataUrl}" alt="收款二维码">`
        : (res.payUrl ? `<div class="pay-qr-svg">${qrSvg(res.payUrl, 190)}</div>` : '');
      $('pay-tier').textContent = `订单 ${o.id} · ¥${o.rmb}`;
      $('pay-core').textContent = `到账 ${o.core} CORE`;
      $('pay-warn').innerHTML = mode === 'manual_qr'
        ? `<b>个人收款码支付</b>：请扫描下方二维码向站长转账 <b>¥${o.rmb}</b>，备注 <b>${o.id}</b>。到账后在管理后台核销，晶核将自动下发到你的账户。<div class="pay-note">${esc(res.note || '')}</div>`
        : `<b>${mode === 'wechat_v3' ? '微信支付' : '支付宝'}扫码支付</b>：扫码完成 ¥${o.rmb} 付款，服务端验签回调后自动到账。`;
      $('pay-qr-box').innerHTML = qrImg || '<div class="pay-qr-empty">未配置收款码</div>';
      $('pay-order-id').textContent = o.id;
      $('pay-status').textContent = '等待付款 / 核销…';
      $('pay-mark').classList.toggle('hidden', mode !== 'manual_qr');
      $('pay-confirm').classList.add('hidden');
      $('pay-copy').classList.toggle('hidden', !res.payUrl);
      $('pay-copy').onclick = () => {
        navigator.clipboard && navigator.clipboard.writeText(res.payUrl);
        this.game.showToast('已复制', '支付链接已复制到剪贴板');
      };
      $('pay-modal').classList.remove('hidden');
    }

    _startPolling(orderId) {
      if (this.pollTimer) clearInterval(this.pollTimer);
      this.pollTimer = setInterval(async () => {
        try {
          const j = await this.p.pollOrder(orderId);
          if (j.order && j.order.status === 'paid') {
            clearInterval(this.pollTimer); this.pollTimer = null;
            this.activeOrder = null;
            $('pay-modal').classList.add('hidden');
            this.game.audio.sfx('achievement');
            this.game.showToast('充值到账', `+${j.order.core} CORE 已存入账户`);
            this.render();
            this.game.refreshWallet();
          } else if (j.order && j.order.status === 'awaiting_verify') {
            $('pay-status').textContent = '已标记转账，等待站长核对到账…';
          }
        } catch (e) { /* 轮询失败忽略 */ }
      }, 2500);
    }

    async _markTransferred() {
      if (!this.activeOrder) return;
      try {
        await this.p.markOrderPaid(this.activeOrder.id);
        $('pay-status').textContent = '已通知站长，等待核对到账…';
        this.game.showToast('已提交核销请求', '请等待站长确认收款后发货');
      } catch (e) { this.game.showToast('提交失败', e.message); }
    }

    async _action(act, d) {
      const p = this.p;
      if (act === 'goto') { this.tab = d.tab; return; }
      else if (act === 'buy') {
        const r = await p.buy(d.type, d.id, d.cur);
        if (r.ok) {
          this.game.audio.sfx('upgrade');
          this.game.showToast('购买成功', `${r.item.name} 已加入库存`);
          if (d.type === 'weapons') p.equip('weapons', d.id);
          else if (d.type !== 'boosts') p.equip(d.type, d.id);
          this.game.applyLoadout();
        } else this.game.showToast('无法购买', r.msg);
      } else if (act === 'equip-up') {
        const r = await p.equipUpgrade(d.id);
        if (r.ok) {
          this.game.audio.sfx('upgrade');
          this.game.showToast('强化成功', `${r.item.name} 升至 LV ${r.level}`);
        } else this.game.showToast('无法强化', r.msg);
      } else if (act === 'equip') {
        if (d.slot === 'off') p.equipOffhand(d.id);
        else p.equip(d.type, d.id);
        this.game.audio.sfx('upgrade');
        this.game.applyLoadout();
      } else if (act === 'boost') {
        const r = p.toggleBoost(d.id);
        if (r === 'limit') this.game.showToast('槽位已满', '最多同时启用 2 个战前增益');
        else this.game.audio.sfx('click');
      } else if (act === 'topup') {
        this._showPayConfirm(d.id);
      } else if (act === 'daily') {
        const r = p.claimDaily();
        if (r) {
          this.game.audio.sfx('achievement');
          this.game.showToast('每日补给已领取', `+250 CR · 赠送 ${byId(C.BOOSTS, r.gift).name}`);
        }
      } else if (act === 'preset') {
        p.setQuality(d.id);
        this.game.applySettings();
        this.game.audio.sfx('click');
      } else if (act === 'set-url') {
        const input = $('acc-server-url');
        p.setServerUrl(input ? input.value : '');
        p.setSession('', '');
        const cfg = await p.loadServerConfig();
        this.game.showToast(cfg ? '服务端已连接' : '连接失败', cfg ? '请登录账户后充值' : '请检查服务端地址与网络');
      } else if (act === 'register' || act === 'login') {
        const u = ($('acc-username').value || '').trim();
        const pw = $('acc-password').value || '';
        try {
          if (act === 'register') await p.register(u, pw);
          else await p.login(u, pw);
          this.game.audio.sfx('achievement');
          this.game.showToast('账户已登录', `欢迎回来，${u}`);
          await p.loadServerConfig();
        } catch (e) { this.game.showToast('操作失败', e.message); }
      } else if (act === 'logout') {
        p.logout();
        this.game.showToast('已退出登录', '资产已保留在本地档案');
      } else if (act === 'reset') {
        if (!this._confirmReset) {
          this._confirmReset = true;
          this.game.showToast('再次点击确认', '将清空所有角色、武器、皮肤与余额');
          const btn = $('meta-body').querySelector('[data-act2="reset"]');
          if (btn) btn.textContent = '⚠ 再次点击确认清空存档';
          return;
        }
        this._confirmReset = false;
        p.reset();
        this.game.applyLoadout();
        this.game.applySettings();
        this.game.showToast('存档已重置', '已恢复初始状态');
      }
    }

    _price(item, cur) {
      const n = item.price[cur] || 0;
      if (!n) return '';
      return `<button class="meta-btn buy ${cur === 'core' ? 'gold' : 'cyan'}" data-act2="buy" data-type="${this.tab}" data-id="${item.id}" data-cur="${cur}">${cur === 'core' ? '💎 ' + n + ' CORE' : '🪙 ' + n.toLocaleString() + ' CR'}</button>`;
    }

    render() {
      this._confirmReset = false;
      const p = this.p;
      document.querySelectorAll('.meta-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === this.tab));
      $('meta-wallet').innerHTML = `<span>🪙 <b>${p.data.cr.toLocaleString()}</b> CR</span><span>💎 <b>${p.data.core.toLocaleString()}</b> CORE</span>${p.online ? '<span class="wallet-online">● 云端账户 ' + esc(p.username) + '</span>' : ''}`;
      const body = $('meta-body');
      let html = '';
      if (this.tab === 'loadout') html = this._loadout();
      else if (this.tab === 'equipment') html = this._equipment();
      else if (this.tab === 'topup') html = this._topup();
      else if (this.tab === 'orders') html = this._orders();
      else if (this.tab === 'account') html = this._account();
      else if (this.tab === 'settings') html = this._settings();
      else html = this._catalogTab(this.tab);
      body.innerHTML = html;
    }

    _loadout() {
      const p = this.p, eq = p.data.equipped;
      const L = p.getLoadout();
      const daily = p.data.dailyClaim === today();
      const boosts = p.data.boosts;
      const eqCount = Object.values(p.data.equipment || {}).reduce((a, b) => a + b, 0);
      return `
        <div class="meta-head"><h2>战备总览 <small>LOADOUT</small></h2><p>配置出战角色、双武器、永久装备与战前增益</p></div>
        <div class="loadout-grid">
          <div class="loadout-card cyan"><div class="lc-label">出战角色</div><div class="lc-icon">${L.char.icon}</div><div class="lc-name">${L.char.name}</div><div class="lc-sub">${L.char.passive}</div><button class="meta-btn" data-act2="goto" data-tab="chars">更换角色</button></div>
          <div class="loadout-card pink"><div class="lc-label">主武器 [Q 切换]</div><div class="lc-icon">${L.main.icon}</div><div class="lc-name">${L.main.name}</div><div class="lc-sub">${L.main.perk}</div><button class="meta-btn" data-act2="goto" data-tab="weapons">更换武器</button></div>
          <div class="loadout-card gold"><div class="lc-label">副武器 [Q 切换]</div><div class="lc-icon">${L.off.icon}</div><div class="lc-name">${L.off.name}</div><div class="lc-sub">${L.off.perk}</div><button class="meta-btn" data-act2="goto" data-tab="weapons">更换副武器</button></div>
          <div class="loadout-card cyan"><div class="lc-label">永久装备 / 外观</div><div class="lc-icon">⚙️ ${L.skin.icon}</div><div class="lc-name">装备总等级 ${eqCount}/40</div><div class="lc-sub">${L.skin.name} · ${L.arena.name}</div><button class="meta-btn" data-act2="goto" data-tab="equipment">强化装备</button></div>
        </div>
        <div class="meta-banner">
          <div><b>每日签到补给</b><span>每天可领 250 CR + 1 个随机战前增益</span></div>
          <button class="meta-btn gold" data-act2="daily" ${daily ? 'disabled' : ''}>${daily ? '今日已领取 ✓' : '立即领取'}</button>
        </div>
        <div class="meta-section-title">战前增益（最多启用 2 个，开局自动生效并消耗）</div>
        <div class="boost-strip">${C.BOOSTS.map(b => `
          <div class="boost-chip ${p.data.activeBoosts.includes(b.id) ? 'on' : ''}">
            <span>${b.icon} ${b.name} <em>×${boosts[b.id] || 0}</em></span>
            <button class="meta-btn tiny" data-act2="boost" data-id="${b.id}">${p.data.activeBoosts.includes(b.id) ? '已启用' : '启用'}</button>
          </div>`).join('')}
        </div>
        <div class="meta-foot">累计出击 ${p.data.lifetime.runs} 次 · 击毁 ${p.data.lifetime.kills} · 最高分 ${p.data.lifetime.bestScore.toLocaleString()} · 累计充值 ¥${p.data.lifetime.totalRmb}</div>
      `;
    }

    _equipment() {
      const p = this.p;
      const cards = C.EQUIPMENT.map(it => {
        const lv = p.data.equipment[it.id] || 0;
        const max = lv >= it.max;
        const [cr, core] = max ? [0, 0] : it.costs[lv];
        return `<div class="shop-card ${it.color} ${max ? 'equipped' : ''}">
          <div class="shop-top"><span class="shop-icon">${it.icon}</span><span class="shop-tag">${it.en} · LV ${lv}/${it.max}</span></div>
          <div class="shop-name">${it.name}</div>
          <div class="shop-desc">${it.desc}</div>
          <div class="item-stats">${it.per} · 当前 ${lv > 0 ? 'Lv.' + lv + ' 已生效' : '未强化'}</div>
          <div class="shop-actions">${max ? '<span class="own-count">★ 已满级</span>' :
            `<button class="meta-btn buy cyan" data-act2="equip-up" data-id="${it.id}">🪙 ${cr.toLocaleString()} CR ${core ? ` + 💎 ${core} CORE` : ''} · 升级</button>`}</div>
        </div>`;
      }).join('');
      return `<div class="meta-head"><h2>永久装备 <small>EQUIPMENT</small></h2><p>8 套机甲模块，每套 5 级，永久生效并作用于每一局战斗</p></div>
        <div class="shop-grid">${cards}</div>`;
    }

    _catalogTab(tab) {
      const p = this.p, eq = p.data.equipped;
      const list = { chars: C.CHARACTERS, weapons: C.WEAPONS, skins: C.SKINS, arenas: C.ARENAS, boosts: C.BOOSTS }[tab];
      if (!list) return '<div class="empty-state">页面不存在</div>';
      const owned = p.data.owned[tab] || [];
      const cards = list.map(item => {
        const isOwn = tab === 'boosts' ? (p.data.boosts[item.id] || 0) > 0 : owned.includes(item.id);
        const isEq = tab === 'weapons' ? (eq.main === item.id || eq.off === item.id) : eq[tab === 'chars' ? 'char' : tab === 'skins' ? 'skin' : 'arena'] === item.id;
        let actions = '';
        if (tab === 'boosts') {
          actions = this._price(item, 'cr') + this._price(item, 'core') +
            (isOwn ? `<button class="meta-btn tiny" data-act2="boost" data-id="${item.id}">${p.data.activeBoosts.includes(item.id) ? '已启用 ✓' : '启用增益'}</button><span class="own-count">持有 ${p.data.boosts[item.id] || 0}</span>` : '');
        } else if (!isOwn) {
          actions = this._price(item, 'cr') + this._price(item, 'core');
        } else {
          if (tab === 'weapons') {
            actions = `<button class="meta-btn ${eq.main === item.id ? 'active' : ''}" data-act2="equip" data-type="weapons" data-id="${item.id}">${eq.main === item.id ? '✓ 主武器' : '设为主武器'}</button>
                       <button class="meta-btn tiny ${eq.off === item.id ? 'active' : ''}" data-act2="equip" data-slot="off" data-id="${item.id}">${eq.off === item.id ? '✓ 副武器' : '设为副武器'}</button>`;
          } else {
            actions = `<button class="meta-btn ${isEq ? 'active' : ''}" data-act2="equip" data-type="${tab}" data-id="${item.id}">${isEq ? '✓ 已装备' : '立即装备'}</button>`;
          }
        }
        const extra = item.stats ? `<div class="item-stats">伤害 ${item.stats.dmg} · 间隔 ${item.stats.cd}s · 弹数 ${item.stats.count}</div>`
          : item.passive ? `<div class="item-stats">${item.passive}</div>` : '';
        return `<div class="shop-card ${item.color} ${isEq ? 'equipped' : ''}">
          <div class="shop-top"><span class="shop-icon">${item.icon}</span><span class="shop-tag">${item.tagline || item.tag || item.en || ''}</span></div>
          <div class="shop-name">${item.name}</div>
          <div class="shop-desc">${item.desc}</div>
          ${extra}
          <div class="shop-actions">${actions || '<span class="own-count">已拥有</span>'}</div>
        </div>`;
      }).join('');
      return `<div class="meta-head"><h2>${TYPE_LABEL[tab]} <small>${tab.toUpperCase()}</small></h2><p>已拥有 ${isNaN(owned.length) ? Object.values(p.data.boosts).filter(v => v > 0).length : owned.length} / ${list.length}</p></div>
              <div class="shop-grid">${cards}</div>`;
    }

    _topup() {
      const p = this.p, dbl = !p.data.firstCharge;
      const cfg = p.serverConfig;
      const ready = p.online && cfg && cfg.paymentReady;
      const modeText = !p.online ? '未登录云端账户 · 当前为本地演示模式'
        : !cfg ? '未连接服务端'
          : cfg.payMode === 'manual_qr' ? '个人收款码 · 钱直接进站长微信/支付宝，核销后发货'
            : cfg.payMode === 'wechat_v3' ? '微信支付 V3 · 验签回调自动发货'
              : cfg.payMode === 'alipay' ? '支付宝当面付 · 验签回调自动发货' : 'Steam 微交易';
      return `<div class="meta-head"><h2>充值中心 <small>TOPUP</small></h2><p>${esc(modeText)}</p></div>
        ${ready ? '<div class="meta-banner gold"><div><b>💳 真实收款已就绪</b><span>订单由服务端权威定价，付款到账后自动/核销发放晶核</span></div><button class="meta-btn" data-act2="goto" data-tab="account">账户设置</button></div>'
          : '<div class="meta-banner"><div><b>⚠ 演示模式 · 不产生真实扣费</b><span>要让玩家付款真正进入你的账户，请先在「账户」页连接 server/server.js 并登录</span></div><button class="meta-btn gold" data-act2="goto" data-tab="account">去配置收款</button></div>'}
        ${dbl ? '<div class="meta-banner gold"><div><b>⚡ 首充双倍</b><span>首次充值额外赠送等额晶核，永久生效一次</span></div></div>' : ''}
        <div class="topup-grid">${C.TOPUPS.map(t => `
          <div class="topup-card ${t.tag ? 'featured' : ''}">
            ${t.tag ? `<div class="topup-tag">${t.tag}</div>` : ''}
            <div class="topup-rmb">¥<b>${t.rmb}</b></div>
            <div class="topup-core">${t.core} CORE</div>
            <div class="topup-bonus">+${t.bonus} 赠送${dbl ? ` + ${t.core} 首充` : ''}</div>
            <button class="meta-btn gold" data-act2="topup" data-id="${t.id}">${ready ? '立即充值' : '演示领取'}</button>
          </div>`).join('')}</div>
        <div class="meta-note">💡 <b>站内复活与局内补给</b>同样消耗 CORE / CR：死亡可按 <b>[R]</b> 原地满血复活，战斗中按 <b>[B]</b> 打开战术补给站购买修复、护盾、超频与复活芯片。</div>`;
    }

    _orders() {
      const orders = this.p.data.orders;
      return `<div class="meta-head"><h2>充值订单 <small>ORDERS</small></h2><p>共 ${orders.length} 笔记录</p></div>
        ${orders.length ? `<div class="order-list">${orders.map(o => `
          <div class="order-row"><span class="o-id">${esc(o.id)}</span><span>${esc(o.time || o.createdAt || '')}</span><span>${esc(o.channel || '')}</span><span>¥${o.rmb}</span><span class="o-core">+${o.core} CORE</span><span class="o-paid">${o.status === 'paid' ? '已到账' : '待核销'}</span></div>`).join('')}</div>`
          : '<div class="empty-state">暂无充值记录</div>'}`;
    }

    _account() {
      const p = this.p, cfg = p.serverConfig;
      return `<div class="meta-head"><h2>账户与收款 <small>ACCOUNT</small></h2><p>登录云端账户后，充值、装备与订单由服务端权威记账，可跨设备同步</p></div>
        <div class="settings-grid">
          <label class="setting-row"><span>收款服务端地址</span><input id="acc-server-url" type="text" placeholder="https://pay.yourdomain.com" value="${esc(p.serverUrl)}" style="flex:1;max-width:340px;padding:7px 10px"></label>
          <div><button class="meta-btn" data-act2="set-url">连接 / 更新服务端</button></div>
        </div>
        <div class="meta-banner ${p.online ? 'gold' : ''}">
          <div><b>${p.online ? '● 已登录云端账户：' + esc(p.username) : '○ 当前为本地离线档案'}</b>
          <span>${cfg ? '收款模式：' + esc(cfg.payMode) + (cfg.paymentReady ? ' · 可真实收款' : ' · 站长尚未配置收款码/商户密钥') : '未连接服务端，充值仅本地演示'}</span></div>
          ${p.online ? '<button class="meta-btn tiny" data-act2="logout">退出登录</button>' : ''}
        </div>
        ${p.online ? '' : `<div class="settings-grid" style="margin-top:14px">
          <label class="setting-row"><span>账户名</span><input id="acc-username" placeholder="3~24 位字母数字" style="padding:7px 10px"></label>
          <label class="setting-row"><span>密码</span><input id="acc-password" type="password" placeholder="至少 6 位" style="padding:7px 10px"></label>
          <div class="row"><button class="meta-btn cyan" data-act2="register">注册账户</button><button class="meta-btn gold" data-act2="login">登录账户</button></div>
        </div>`}
        <div class="meta-note"><b>站长须知：</b>运行 <code>node server/server.js</code> 并公网部署，打开 <code>/admin</code> 上传你的个人收款码即可零资质真实收款；钱直接进你的微信/支付宝，核对后点「确认到账并发货」。有营业执照后可在 <code>server/config.json</code> 配置微信支付 V3 / 支付宝商户参数实现全自动收款。<b>网页端与 Steam 桌面端共用同一个服务端账户。</b></div>`;
    }

    _settings() {
      const s = this.p.data.settings;
      const q = C.QUALITY[s.quality];
      const fps = this.game.fps || 60;
      return `<div class="meta-head"><h2>性能与画质 <small>PERFORMANCE</small></h2><p>当前帧率 ${Math.round(fps)} FPS · 画质预设实时生效并自动保存</p></div>
        <div class="quality-row">${Object.entries(C.QUALITY).map(([id, v]) => `
          <button class="quality-btn ${s.quality === id ? 'active' : ''}" data-act2="preset" data-id="${id}"><b>${v.name}</b><small>${Math.round(v.pixelRatio * 100)}% 分辨率 · ${Math.round(v.particles * 100)}% 粒子</small></button>`).join('')}</div>
        <div class="settings-grid">
          <label class="setting-row"><span>渲染倍率 <em>${this.p.qualityVal('pixelRatio').toFixed(2)}x</em></span><input type="range" min="0.5" max="2" step="0.05" value="${this.p.qualityVal('pixelRatio')}" data-slider="pixelRatio"><b id="sl-pixelRatio">${this.p.qualityVal('pixelRatio').toFixed(2)}</b></label>
          <label class="setting-row"><span>粒子密度 <em>${Math.round(this.p.qualityVal('particles') * 100)}%</em></span><input type="range" min="0" max="1.5" step="0.05" value="${this.p.qualityVal('particles')}" data-slider="particles"><b id="sl-particles">${Math.round(this.p.qualityVal('particles') * 100)}%</b></label>
          <label class="setting-row"><span>帧率上限</span><select data-setting="maxFps" data-num="1">${[30, 45, 60, 90, 120, 144, 0].map(v => `<option value="${v}" ${this.p.qualityVal('maxFps') === v ? 'selected' : ''}>${v ? v + ' FPS' : '不限制'}</option>`).join('')}</select></label>
          <label class="setting-row"><span>显示 FPS 计数器</span><input type="checkbox" data-setting="showFps" ${s.showFps ? 'checked' : ''}></label>
          <label class="setting-row"><span>扫描线滤镜</span><input type="checkbox" data-setting="scanlines" ${s.scanlines ? 'checked' : ''}></label>
          <label class="setting-row"><span>镜头震动与冲击光晕</span><input type="checkbox" data-setting="shake" ${s.shake ? 'checked' : ''}></label>
          <label class="setting-row"><span>低帧率自动降档提示</span><input type="checkbox" data-setting="autoQuality" ${s.autoQuality ? 'checked' : ''}></label>
        </div>
        <div class="meta-banner"><div><b>当前预设：${q.name}</b><span>低配设备建议「省电」，高刷屏建议「高画质」以上</span></div><button class="meta-btn tiny" data-act2="reset">清空存档</button></div>`;
    }
  }

  window.MetaProfile = MetaProfile;
  window.MetaUI = MetaUI;
})();
