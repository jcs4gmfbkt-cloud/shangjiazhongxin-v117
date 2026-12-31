/* ==========================================================================
   核心：图标、工具、状态、路由、外壳渲染、全局弹层
   ========================================================================== */
const SCREENS = {};          // 各页面渲染函数：route -> () => html
const SCREEN_ORDER = [];     // 侧边栏顺序（不含 reqs）

const ICONS = {
  chevL: '<path d="M15 18l-6-6 6-6"/>',
  chevR: '<path d="M9 18l6-6-6-6"/>',
  chevD: '<path d="M6 9l6 6 6-6"/>',
  chevU: '<path d="M18 15l-6-6-6 6"/>',
  arrowL: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
  arrowR: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  note: '<path d="M4 4h16v12l-4 4H4z"/><path d="M8 9h8"/><path d="M8 13h6"/>',
  close: '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/>',
  voice: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M19 5a10 10 0 0 1 0 14"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  shop: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  order: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  flame: '<path d="M12 2c1.5 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-1.6.6-3 1.5-4 .3 1.5 1.2 2.3 2 2.5C10 7.5 9.8 4.6 12 2z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  refresh: '<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>',
  menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  code: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  ticket: '<path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z"/>',
  chart: '<path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>',
  qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M20 14h1"/><path d="M14 20h3"/><path d="M20 17v4"/>',
  spark: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z"/>',
  warn: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05"/><path d="M12 22.08V12"/>',
  empty: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4"/><path d="M12 11v10"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  map: '<path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4z"/><path d="M8 2v16"/><path d="M16 6v16"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98"/><path d="M15.41 6.51l-6.82 3.98"/>'
};

function icon(name, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function nowStr() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function getPath(obj, path) { return path.split('.').reduce((a, k) => (a == null ? a : a[k]), obj); }
function setPath(obj, path, val) {
  const ks = path.split('.'); const last = ks.pop();
  let t = obj; for (const k of ks) { if (t[k] == null) t[k] = {}; t = t[k]; }
  t[last] = val;
}
function todayDate() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

/* ---------------- 全局状态 ---------------- */
const state = {
  route: 'plan',
  showNotes: true,
  scrollMemo: {},
  /* 小程序商城 */
  mall: { q: '', query: '', major: '临床执业医师', cat: '课程', majorOpen: false, shareOpen: false, shareCampus: '保定', sharePid: null },
  /* 商品详情授权 / 二维码弹层 */
  auth: { loginSheet: false, qrOpen: false, newOrderId: null },
  /* 订单 */
  orderTab: 'all',
  payOrderId: null,
  payForm: { name: '', remark: '' },
  detailOrderId: null,
  phoneModal: null,          // {type:'cancel'|'delete'|'payConfirm'|'phone'}
  /* 商家端订单列表 */
  mOrderTab: 'all',
  mOrderQ: { kw: '', status: 'all' },
  adminModal: null,          // {type:'pay'|'cancel'|'delete'|'view', orderId}
  /* 活动线索 */
  lead: { f: { uid: '', phone: '', app: '', platform: '', activity: '', campus: '', merchant: '', start: '', end: '' }, q: { uid: '', phone: '', app: '', platform: '', activity: '', campus: '', merchant: '', start: '', end: '' } },
  branchLead: { f: { uid: '', phone: '', app: '', platform: '', activity: '', campus: '', merchant: '', start: '', end: '' }, q: { uid: '', phone: '', app: '', platform: '', activity: '', campus: '', merchant: '', start: '', end: '' } },
  /* 商品列表 */
  productF: { kw: '', project: '', major: '', type: '' },
  productQ: { kw: '', project: '', major: '', type: '' },
  qrProductId: null,
  /* 分享裂变 */
  flF: { name: '', status: '' },
  flQ: { name: '', status: '' },
  flAdd: { type: '', name: '' },
  flUsersActivity: '2026年主治医师节活动',
  flUsersF: { uid: '', phone: '', campus: '', merchant: '', regStart: '', regEnd: '', joinStart: '', joinEnd: '' },
  flUsersQ: { uid: '', phone: '', campus: '', merchant: '', regStart: '', regEnd: '', joinStart: '', joinEnd: '' },
  /* 新增需求 R8：扫码下载 APP 引导页 */
  dl: { sheet: false, pop: false, authorized: false },
  /* 用户端 · 商家商城（专业切换 / 商品类型 tab / 搜索） */
  shop: { cat: '课程', major: '临床执业医师', majorOpen: false, q: '', query: '' },
  /* 商家信息（线上页面复刻） */
  mi: { qrCampus: '' },
  miModal: null,
  miRec: { amount: '', upper: '', account: '', voucher: false, remark: '' },
  miAlert: { threshold: '1000', phone: '', enabled: '0' },
  miAcc: { name: '', bank: '', card: '' }
};

/* ---------------- Toast ---------------- */
function toast(msg, type) {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = 'toast ' + (type || '');
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .25s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 260); }, 2300);
}

/* ---------------- 全局小弹窗（确认 / 提示） ---------------- */
let _gmodalOk = null;
function closeGModal() { document.getElementById('gmodal-root').innerHTML = ''; _gmodalOk = null; }
function showGModal(opts) {
  // opts: { title, body, okText, cancelText, onOk, danger, width, hideFoot }
  _gmodalOk = opts.onOk || null;
  const root = document.getElementById('gmodal-root');
  root.innerHTML =
    '<div class="gmodal-mask" data-action="gmodal-mask"><div class="gmodal" style="width:' + (opts.width || 440) + 'px" role="dialog" aria-modal="true">' +
      '<div class="gmodal-head"><h3>' + esc(opts.title || '提示') + '</h3><button class="gmodal-x" data-action="gmodal-close" aria-label="关闭">' + icon('close') + '</button></div>' +
      '<div class="gmodal-body">' + (opts.body || '') + '</div>' +
      (opts.hideFoot ? '' : '<div class="gmodal-foot">' + (opts.hideCancel ? '' : '<button class="gbtn" data-action="gmodal-close">' + esc(opts.cancelText || '取消') + '</button>') + '<button class="gbtn ' + (opts.danger ? 'danger' : 'primary') + '" data-action="gmodal-ok">' + esc(opts.okText || '确定') + '</button></div>') +
    '</div></div>';
}

/* ---------------- 下载 ---------------- */
function downloadUrl(url, filename) {
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(() => a.remove(), 100);
}

/* ---------------- 路由 ---------------- */
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '').split('?')[0];
  if (h === 'reqs') return 'plan';
  return (h && SCREEN_META[h]) ? h : 'plan';
}
function go(route, opts) {
  opts = opts || {};
  if (state.route === route) {
    if (opts.rerender !== false) render();
  } else {
    location.hash = '#/' + route;
  }
}
function onRouteChange() {
  const prev = state.route;
  state.route = parseHash();
  state.phoneModal = null;
  state.auth.loginSheet = false;
  if (state.route !== 'd-products') state.qrProductId = null;
  if (state.route !== 'm-pay') { /* 保留默认待支付选择 */ }
  if (state.route === 'm-mall-share') {
    state.mall.shareOpen = true;
    if (!state.mall.shareCampus) state.mall.shareCampus = '保定';
  } else if (prev === 'm-mall-share' || state.route !== 'm-mall') {
    state.mall.shareOpen = false;
  }
  if ((state.route === 'm-share-friend' || state.route === 'm-wechat-share') && !state.mall.shareCampus) state.mall.shareCampus = '保定';
  state.auth.qrOpen = (state.route === 'm-success');
  if (state.route === 'm-pay') {
    const pending = DB.orders.find(o => o.status === 'pending');
    if (!state.payOrderId || !DB.orders.some(o => o.id === state.payOrderId && o.status === 'pending')) {
      state.payOrderId = pending ? pending.id : (DB.orders[0] && DB.orders[0].id);
      state.payForm = { name: '', remark: '' };
    }
  }
  if (state.route === 'm-order-detail') {
    if (!state.detailOrderId || !DB.orders.some(o => o.id === state.detailOrderId)) {
      const done = DB.orders.find(o => o.status === 'done') || DB.orders[0];
      state.detailOrderId = done ? done.id : null;
    }
  }
  if (state.route === 'w-fenlie-users' && !state.flUsersActivity) state.flUsersActivity = '2026年主治医师节活动';
  if (state.route === 'd-orders') state.mOrderTab = state.mOrderTab || 'all';
  /* 新增需求 R8：下载 APP 引导页 / 下载弹窗（仅真实点击「允许」后才标记已授权，便于重复体验授权流程） */
  state.dl.sheet = false;
  state.dl.pop = (state.route === 'm-download-app');
  /* 商家信息（线上页面复刻）：切页重置弹层与校区选择 */
  state.miModal = null;
  state.mi.qrCampus = '';
  /* 商家商城 · 专业切换弹层 */
  state.shop.majorOpen = false;
  /* 商家端商城 · 专业切换弹层 */
  state.mall.majorOpen = false;
}

/* ---------------- 外壳渲染（PM 视图：深色侧栏 + 毛玻璃顶栏 + 窄屏两行导航） ---------------- */
function groupOfRoute(id) {
  for (let i = 0; i < NAV_GROUPS.length; i++) {
    if (NAV_GROUPS[i].items.indexOf(id) >= 0) return NAV_GROUPS[i];
  }
  return NAV_GROUPS[0];
}

/* 顶层单元：把带 parent 的叶子分组聚合到同一个父级（小程序：商家端 / 用户端；后台：商家中心后台 / 网校后台） */
function navTopUnits() {
  const units = [];
  NAV_GROUPS.forEach(g => {
    const key = g.parent || ('solo:' + g.id);
    let u = null;
    for (let i = 0; i < units.length; i++) if (units[i].id === key) u = units[i];
    if (!u) {
      const isMini = g.parent === 'mini', isAdmin = g.parent === 'admin';
      u = {
        id: key,
        isSection: !!g.parent,
        label: g.parent ? g.parentLabel : g.label,
        sub: g.parent ? (g.parentSub || '') : (g.sub || ''),
        tag: g.parentTag || '',
        step: g.parent ? '' : (g.id === 'overview' ? 'PM' : (g.step || '')),
        g1: isMini ? '#4C7CF3' : (isAdmin ? '#FF4B3E' : g.g1),
        g2: isMini ? '#7BA2FF' : (isAdmin ? '#FF7A6E' : g.g2),
        groups: []
      };
      units.push(u);
    }
    u.groups.push(g);
  });
  return units;
}

function sideHtml() {
  let n = 0;
  const itemBtns = (g) => g.items.map(id => {
    const m = SCREEN_META[id];
    n += 1;
    let tag = '';
    if (m.badge === 'add') tag = '<span class="tag add">补充</span>';
    else if (m.badge === 'newreq') tag = '<span class="tag new">新增</span>';
    return '<button class="sg-item' + (state.route === id ? ' active' : '') + '" data-action="go" data-route="' + id + '"><span class="dot"></span><span class="num">' + pad(n) + '</span><span class="lbl">' + esc(m.short || m.label) + '</span>' + tag + '</button>';
  }).join('');
  const leaf = (g, child) => {
    const items = itemBtns(g);
    const head = '<div class="sg-head' + (child ? ' child' : '') + '"><span class="sg-step">' + esc(g.step || '') + '</span><span class="sg-label">' + esc(g.label) + '</span>' + (g.items.length > 1 || child ? '<span class="sg-count">' + g.items.length + ' 页</span>' : '') + '</div>';
    const sub = g.sub ? '<div class="sg-sub' + (child ? ' child' : '') + '">' + esc(g.sub) + '</div>' : '';
    return '<div class="side-group' + (child ? ' is-child' : '') + '" style="--sg1:' + g.g1 + ';--sg2:' + g.g2 + '">' + head + sub + '<div class="sg-items' + (child ? ' child' : '') + '">' + items + '</div></div>';
  };
  const blocks = navTopUnits().map(u => {
    /* 单元 / 独立页面（只有一页）：直接渲染为单个入口，侧栏更短、切换不跳动 */
    if (!u.isSection && u.groups[0].items.length === 1) {
      const g = u.groups[0], oid = g.items[0];
      const pm = u.id === 'solo:overview';
      return '<div class="side-group" style="--sg1:' + g.g1 + ';--sg2:' + g.g2 + '"><button class="sg-overview-home' + (state.route === oid ? ' active' : '') + '" data-action="go" data-route="' + oid + '" data-nav-id="' + u.id + '"><span class="sg-step"' + (pm ? ' style="font-family:var(--font)"' : '') + '>' + esc(pm ? 'PM' : (g.step || '')) + '</span><span class="oh-txt"><b>' + esc(g.label) + '</b><small>' + esc(pm ? (g.sub || '') : (g.sub || '').split('｜')[0].trim()) + '</small></span></button></div>';
    }
    if (!u.isSection) return leaf(u.groups[0], false);
    const tagCls = u.id === 'mini' ? '' : ' blue';
    const head = '<div class="sg-section-head"><span class="sg-section-tag' + tagCls + '">' + esc(u.tag || u.step) + '</span><span class="sg-section-title">' + esc(u.label) + '</span><span class="sg-section-sub">' + esc(u.sub || '') + '</span></div>';
    return '<div class="side-section">' + head + u.groups.map(cg => leaf(cg, true)).join('') + '</div>';
  }).join('');
  return '<div class="side-brand"><div class="side-logo">1.1.7</div><div><div class="side-name">商家中心 v1.1.7</div><div class="side-sub">一月迭代 · 产品方案原型</div></div></div>' +
    '<nav class="side-nav">' + blocks + '</nav>' +
    '<div class="side-foot"><div class="legend"><span><i style="background:#38bdf8"></i>墨刀复刻</span><span><i style="background:#fbbf24"></i>补充设计</span></div>目录：方案总览 · 业务流程总图 · 商家通小程序（商家端 / 用户端）· 后台（商家中心后台 / 网校后台）· 平台端，共 ' + SCREEN_ORDER.length + ' 个页面。</div>';
}

function topbarHtml(meta, g, idx, prev, next) {
  const isOverview = meta.kind === 'overview';
  const crumb = isOverview
    ? '<div class="tb-crumb"><span class="tb-group"><i></i>' + esc(g.label) + '</span></div>'
    : '<div class="tb-crumb">' + (g.parentLabel ? '<span class="tb-group"><i></i>' + esc(g.parentLabel) + '</span><span class="tb-sep">/</span>' : '') + '<span class="tb-group"><i></i>' + esc(g.label) + '</span><span class="tb-sep">/</span><span class="tb-cur">' + esc(meta.label) + '</span></div>';
  const nav = isOverview ? '' : '<div class="tb-nav" role="group" aria-label="上一页 / 下一页">' +
    '<button data-action="prev-screen"' + (prev ? '' : ' disabled') + ' aria-label="上一页">' + icon('chevL') + '</button>' +
    '<span class="cnt">' + pad(idx + 1) + ' / ' + pad(SCREEN_ORDER.length) + '</span>' +
    '<button data-action="next-screen"' + (next ? '' : ' disabled') + ' aria-label="下一页">' + icon('chevR') + '</button></div>';
  return '<div class="tb-left"><div class="tb-brand"><div class="tb-logo">1.1.7</div><div class="tb-title">商家中心 v1.1.7 · 产品方案</div></div>' + crumb + '</div>' +
    '<div class="tb-right">' + nav +
      '<button class="tb-btn' + (state.showNotes ? ' on' : '') + '" data-action="toggle-notes" title="显示 / 隐藏墨刀批注">' + icon('note') +
        '<span class="only-wide">墨刀批注：' + (state.showNotes ? '显示' : '隐藏') + '</span><span class="only-narrow">批注' + (state.showNotes ? '开' : '关') + '</span></button>' +
      '<button class="tb-btn" data-action="reset-demo" title="重置演示数据">' + icon('refresh') + '<span class="only-wide">重置演示数据</span></button>' +
    '</div>';
}

function mobileNavHtml(g) {
  const units = navTopUnits();
  let activeUnit = units[0];
  units.forEach(u => { if (u.groups.indexOf(g) >= 0) activeUnit = u; });
  const chip = (id) => {
    const m = SCREEN_META[id];
    return '<button class="mn-p' + (state.route === id ? ' on' : '') + '" data-action="go" data-route="' + id + '">' + esc(m.short || m.label) + (m.badge === 'add' ? '<span class="tag">补充</span>' : m.badge === 'newreq' ? '<span class="tag r">新增</span>' : '') + '</button>';
  };
  /* 固定两行：第 1 行一级单元；第 2 行当前单元全部页面（有子分组时用分组小标签分隔），切换页面时导航高度不变，避免跳动 */
  const topRow = '<div class="mn-row mn-units">' + units.map(u =>
    '<button class="mn-g' + (u === activeUnit ? ' on' : '') + '" style="--sg1:' + u.g1 + ';--sg2:' + u.g2 + '" data-action="go" data-route="' + u.groups[0].items[0] + '">' +
      (u.isSection ? '' : '<i class="step">' + esc(u.step || '') + '</i>') + esc(u.label) + '</button>'
  ).join('') + '</div>';
  const pageRow = activeUnit.isSection
    ? '<div class="mn-row mn-pages">' + activeUnit.groups.map(cg =>
        '<span class="mn-glabel"><i>' + esc(cg.step || '') + '</i>' + esc(cg.label) + '</span>' + cg.items.map(chip).join('')
      ).join('') + '</div>'
    : '<div class="mn-row mn-pages">' + activeUnit.groups[0].items.map(chip).join('') + '</div>';
  return topRow + pageRow;
}

function notesHtml(key) {
  const notes = NOTES[key] || [];
  if (!notes.length) return '';
  return '<div class="notes"><div class="notes-head"><span class="notes-ic">' + icon('note') + '</span>墨刀批注 · 需求说明<span class="src">原文复刻自墨刀画布批注</span></div><div class="notes-body">' +
    notes.map(p => {
      if (p.indexOf('\n') >= 0) {
        const lines = p.split('\n');
        return '<p>' + lines[0] + '</p><p class="sub">' + lines.slice(1).map(esc).join('<br>') + '</p>';
      }
      return '<p>' + p + '</p>';
    }).join('') + '</div></div>';
}

function headerHtml() {
  const route = state.route;
  const meta = SCREEN_META[route] || SCREEN_META['plan'];
  if (meta.kind === 'overview') return '';
  const idx = SCREEN_ORDER.indexOf(route);
  const g = groupOfRoute(route);
  const badge = meta.badge === 'add' ? '<span class="badge amber">' + icon('spark') + '补充设计 · 待确认</span>'
    : meta.badge === 'newreq' ? '<span class="badge red">' + icon('spark') + '新增需求 · 本轮</span>'
    : meta.badge === 'diagram' ? '<span class="badge red">' + icon('map') + '业务流程图 · 本轮整理</span>'
    : meta.badge === 'online' ? '<span class="badge blue">' + icon('monitor') + '线上页面复刻</span>'
    : '<span class="badge green">' + icon('check') + '墨刀复刻</span>';
  let chips = badge;
  if (meta.req) chips += '<span class="badge blue">' + icon('flag') + '对应需求 ' + meta.req + '</span>';
  if (meta.canvas) chips += '<span class="badge gray">' + icon('layers') + '墨刀画布：' + esc(meta.canvas) + '</span>';
  const notes = state.showNotes ? (notesHtml(route) + (meta.notesExtra ? notesHtml(meta.notesExtra) : '')) : '';
  let noneNote = '';
  if (state.showNotes && meta.badge !== 'newreq' && meta.badge !== 'diagram' && meta.badge !== 'online' && !(NOTES[route] || []).length && !meta.notesExtra) {
    noneNote = '<div class="notes none"><div class="notes-head"><span class="notes-ic">' + icon('note') + '</span>墨刀批注<span class="src" style="background:#F5F6F8;color:#8A8A90">该画布在墨刀原型中暂无批注</span></div></div>';
  }
  const kicker = (g.parentLabel ? g.parentLabel + ' · ' : '') + g.label + (g.sub ? ' · ' + g.sub.split('｜')[0].trim() : '');
  return '<section class="hero" data-idx="' + pad(idx + 1) + '">' +
      '<div class="hero-top"><div class="hero-kicker"><i></i>' + esc(kicker) + '</div><div class="chips">' + chips + '</div></div>' +
      '<div class="hero-title-row"><h1 class="hero-title">' + esc(meta.title || meta.label) + '</h1></div>' +
      '<p class="hero-desc">' + esc(meta.desc || '') + '</p>' +
    '</section>' +
    (meta.hint ? '<div class="hintbar">' + icon('info') + '<div><b>复刻 / 补充说明：</b>' + esc(meta.hint) + '</div></div>' : '') +
    notes + noneNote;
}

function render() {
  const route = state.route;
  const meta = SCREEN_META[route] || SCREEN_META['plan'];
  const g = groupOfRoute(route);
  const app = document.getElementById('app');
  const sy = window.scrollY;
  const idx = SCREEN_ORDER.indexOf(route);
  const prev = idx > 0 ? SCREEN_ORDER[idx - 1] : null;
  const next = (idx >= 0 && idx < SCREEN_ORDER.length - 1) ? SCREEN_ORDER[idx + 1] : null;
  let stage = '';
  if (meta.kind === 'overview') {
    stage = (SCREENS['plan'] || (() => ''))();
  } else {
    const fn = SCREENS[route];
    const inner = fn ? fn() : '<div style="padding:40px;text-align:center;color:#999">页面开发中…</div>';
    if (meta.kind === 'mobile') {
      stage = '<div class="stage-mobile"><div class="phone-wrap"><div class="phone"><div class="phone-screen" id="phone-screen">' + inner + '</div></div><div class="phone-label">商家通小程序 · 390 × 844 · 可交互</div></div>' + tipsHtml(meta, g) + '</div>';
    } else if (meta.kind === 'flow') {
      stage = '<div class="stage-flow" id="flow-stage">' + inner + '</div>';
    } else {
      const addr = '昭昭医考 · ' + (meta.canvas ? String(meta.canvas).split(' + ')[0] : meta.label);
      stage = '<div class="stage-desktop"><div class="win-bar"><span class="win-dots"><i></i><i></i><i></i></span><span class="win-url">' + icon('monitor') + '<b>' + esc(addr) + '</b></span><span class="win-meta"><i></i>桌面端 · 设计稿复刻</span></div><div id="desktop-stage">' + inner + '</div></div>';
    }
  }
  /* 保留导航滚动位置：宽屏侧栏纵向滚动、窄屏导航行横向滚动；切换页面时让当前项滚入可见 / 居中，避免目录跳动 */
  const oldSide = app.querySelector('.side');
  const oldSideTop = oldSide ? oldSide.scrollTop : 0;
  const oldRowLeft = Array.from(app.querySelectorAll('.mobile-nav .mn-row')).map(x => x.scrollLeft);
  const sameRoute = state._renderedRoute === route;
  app.innerHTML =
    '<div class="app-shell">' +
      '<aside class="side">' + sideHtml() + '</aside>' +
      '<div class="main-col">' +
        '<header class="topbar">' + topbarHtml(meta, g, idx, prev, next) + '</header>' +
        '<div class="mobile-nav" id="mobile-nav">' + mobileNavHtml(g) + '</div>' +
        '<main class="main"><div class="main-inner" style="--g1:' + g.g1 + ';--g2:' + g.g2 + '">' + (meta.kind === 'overview' ? stage : headerHtml() + stage) + '</div></main>' +
      '</div>' +
    '</div>';
  const ns = app.querySelector('.side');
  if (ns) {
    ns.scrollTop = oldSideTop;
    const act = ns.querySelector('.sg-item.active, .sg-overview-home.active');
    if (act) {
      const sr = ns.getBoundingClientRect(), ar = act.getBoundingClientRect();
      if (ar.top < sr.top + 46 || ar.bottom > sr.bottom - 14) ns.scrollTop += (ar.top - sr.top) - (sr.height - ar.height) / 2;
    }
  }
  app.querySelectorAll('.mobile-nav .mn-row').forEach((row, i) => {
    const act = row.querySelector('.on');
    if (sameRoute) { row.scrollLeft = oldRowLeft[i] || 0; return; }
    if (!act) { row.scrollLeft = 0; return; }
    row.scrollLeft = 0;
    const rr = row.getBoundingClientRect(), ar = act.getBoundingClientRect();
    row.scrollLeft = Math.max(0, (ar.left - rr.left) - (row.clientWidth - ar.width) / 2);
  });
  state._renderedRoute = route;
  if (meta.kind !== 'overview') window.scrollTo(0, sy);
  if (typeof afterRender === 'function') afterRender();
}

function tipsHtml(meta, g) {
  const tips = meta.tips || [];
  g = g || groupOfRoute(state.route);
  const idx = g.items.indexOf(state.route);
  const prev = idx > 0 ? g.items[idx - 1] : null;
  const next = idx >= 0 && idx < g.items.length - 1 ? g.items[idx + 1] : null;
  const links = [];
  if (prev) links.push('<a data-action="go" data-route="' + prev + '">' + icon('chevL') + esc(SCREEN_META[prev].label) + '</a>');
  if (next) links.push('<a data-action="go" data-route="' + next + '">' + esc(SCREEN_META[next].label) + icon('chevR') + '</a>');
  const flLbl = '同模块其他页面 · ' + (g.parentLabel ? g.parentLabel + ' · ' : '') + g.label;
  return '<div class="m-tips"><h4><span class="tic">' + icon('hand') + '</span>可交互点' + (tips.length ? '<span style="margin-left:auto;font-size:10.5px;font-weight:700;color:#94a3b8;font-family:var(--mono)">' + tips.length + ' STEPS</span>' : '') + '</h4>' +
    (tips.length ? '<ol>' + tips.map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>' : '<ol><li>本页为静态展示页，无额外交互。</li></ol>') +
    (links.length ? '<div class="flow"><span class="fl-lbl">' + esc(flLbl) + '</span>' + links.join('') + '</div>' : '') + '</div>';
}
