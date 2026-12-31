/* ==========================================================================
   商家中心后台（桌面端）
   统一外壳（商家管理系统 · 商家端）：商家信息 / 商品列表 / 订单列表 / 活动线索 共用同一套菜单
   平台端「分校活动线索」单独一页，沿用旧版 .adm 外壳
   ========================================================================== */

function admTop(title, env, envCls) {
  return '<div class="adm-top"><span class="t">' + esc(title) + '</span>' + (env ? '<span class="env ' + (envCls || '') + '">' + esc(env) + '</span>' : '') + '</div>';
}
/* 统一侧栏：商家（商家信息 / 校区管理）· 账户 · 商品（商品列表 / 兑换码）· 订单（订单列表 / 退费记录）· 活动线索（活动线索列表，一级菜单）· 集中播放 · 买断 · 下载中心 · 教务系统 · 技能模拟 */
function mcSidebar(active) {
  const top = (label, ic, key, route) => {
    const on = active === key;
    return '<div class="ms-nav-item' + (on ? ' on' : '') + '" data-action="go" data-route="' + route + '">' + icon(ic) + '<span>' + esc(label) + '</span><span style="margin-left:auto">' + icon(on ? 'chevU' : 'chevD', 'arrow') + '</span></div>';
  };
  const sub = (label, ic, route, on) => '<div class="ms-nav-item sub' + (on ? ' on' : '') + '"' + (route ? ' data-action="go" data-route="' + route + '"' : ' data-action="mi-demo"') + '>' + icon(ic) + '<span>' + esc(label) + '</span></div>';
  const plain = (label, ic) => '<div class="ms-nav-item" data-action="mi-demo">' + icon(ic) + '<span>' + esc(label) + '</span><span style="margin-left:auto">' + icon('chevD', 'arrow') + '</span></div>';
  let h = '<aside class="ms-side">' +
    '<div class="ms-brand">商家管理系统</div>' +
    '<div class="ms-sec"><span>商家端</span>' + icon('chevU') + '</div>' +
    top('商家', 'users', 'merchant', 'd-merchant');
  if (active === 'merchant') h += sub('商家信息', 'shop', 'd-merchant', true) + sub('校区管理', 'pin', '', false);
  h += plain('账户', 'card');
  h += top('商品', 'bag', 'products', 'd-products');
  if (active === 'products') h += sub('商品列表', 'bag', 'd-products', true) + sub('兑换码', 'code', '', false);
  h += top('订单', 'order', 'orders', 'd-orders');
  if (active === 'orders') h += sub('订单列表', 'order', 'd-orders', true) + sub('退费记录', 'ticket', '', false);
  h += top('活动线索', 'target', 'leads', 'd-leads');
  if (active === 'leads') h += sub('活动线索列表', 'clipboard', 'd-leads', true);
  h += plain('集中播放', 'play') + plain('买断', 'ticket') + plain('下载中心', 'download') + plain('教务系统', 'users') + plain('技能模拟', 'box');
  return h + '</aside>';
}
/* 统一页面外壳：侧栏 + 顶栏「商家端 / 页面」+ 页签 + 内容 + 弹层 */
function mcShell(active, inner, extra) {
  const titles = { merchant: '商家信息', products: '商品列表', orders: '订单列表', leads: '活动线索' };
  const cur = titles[active] || '商家信息';
  return '<div class="ms">' + mcSidebar(active) +
    '<div class="ms-main">' +
      '<div class="ms-top">' + icon('menu') + '<span>商家端 / <b>' + cur + '</b></span><span class="user">bianbic</span></div>' +
      '<div class="ms-tabs"><span class="ms-tab">个人中心 <i>×</i></span><span class="ms-tab active">● ' + cur + ' <i>×</i></span></div>' +
      '<div class="ms-content">' + inner + '</div>' +
    '</div>' + (extra || '') +
  '</div>';
}
function opts(list, selected, placeholder) {
  return '<option value="">' + esc(placeholder) + '</option>' + list.map(o => '<option value="' + esc(o) + '"' + (o === selected ? ' selected' : '') + '>' + esc(o) + '</option>').join('');
}
function dateInput(model, value, placeholder) {
  return '<input class="f-inp" style="width:158px" type="' + (value ? 'date' : 'text') + '" data-model="' + model + '" data-date="1" value="' + esc(value || '') + '" placeholder="' + esc(placeholder) + '">';
}

/* ==========================================================================
   1. 商家端 · 订单列表（补充设计）
   ========================================================================== */
const MO_TABS = [['all', '全部'], ['pending', '待支付'], ['done', '已完成'], ['cancelled', '已取消']];
SCREENS['d-orders'] = function () {
  const q = state.mOrderQ || { kw: '' };
  const tab = state.mOrderTab || 'all';
  const kw = (q.kw || '').trim();
  const counts = { all: DB.orders.length, pending: 0, done: 0, cancelled: 0 };
  DB.orders.forEach(o => { counts[o.status] += 1; });
  const list = DB.orders.filter(o => (tab === 'all' || o.status === tab) &&
    (!kw || o.id.indexOf(kw) >= 0 || o.phone.indexOf(kw) >= 0 || o.title.indexOf(kw) >= 0));
  const tabs = MO_TABS.map(t => '<button class="' + (t[0] === tab ? 'on' : '') + '" data-action="mo-tab" data-tab="' + t[0] + '">' + t[1] + '<em>' + counts[t[0]] + '</em></button>').join('');
  const rows = list.length ? list.map(o => {
    let ops = '';
    if (o.status === 'pending') {
      ops = '<button class="btn pri sm" data-action="mo-pay" data-id="' + o.id + '">支付</button>' +
            '<button class="btn sm" style="margin-left:6px" data-action="mo-cancel" data-id="' + o.id + '">取消订单</button>';
    } else if (o.status === 'done') {
      ops = '<button class="btn sm" data-action="mo-view" data-id="' + o.id + '">查看</button>';
    } else {
      ops = '<button class="btn sm" data-action="mo-view" data-id="' + o.id + '">查看</button>' +
            '<button class="btn sm danger" style="margin-left:6px" data-action="mo-delete" data-id="' + o.id + '">删除</button>';
    }
    return '<tr>' +
      '<td class="mono" style="font-size:12px">' + esc(o.id) + '</td>' +
      '<td><div class="oprod"><img src="' + o.poster + '" alt=""><div><div class="t">' + esc(o.title) + '</div><div class="tags"><span class="mini-tag">临床·临床执业医师</span><span class="mini-tag gray">ID:3033</span></div></div></div></td>' +
      '<td>' + esc(o.phone) + '</td>' +
      '<td>' + esc(o.campus) + '</td>' +
      '<td>￥' + o.amount + '</td>' +
      '<td>￥' + o.coin + '</td>' +
      '<td class="nowrap">' + esc(o.createdAt) + '</td>' +
      '<td class="nowrap">' + esc(o.paidAt || '-') + '</td>' +
      '<td><span class="state-pill ' + o.status + '">' + ORDER_STATUS[o.status] + '</span></td>' +
      '<td class="nowrap">' + esc(o.source) + '</td>' +
      '<td class="nowrap">' + ops + '</td>' +
    '</tr>';
  }).join('') : '<tr><td colspan="11"><div class="adm-empty">暂无符合条件的订单</div></td></tr>';

  return mcShell('orders',
    '<div class="tabs-line">' + tabs + '</div>' +
    '<div class="f-row">' +
      '<input class="f-inp wide" data-model="mOrderQ.kw" value="' + esc(q.kw) + '" placeholder="订单编号 / 手机号 / 商品名称" data-enter="mo-search">' +
      '<button class="btn pri" data-action="mo-search">查询</button>' +
      '<button class="btn ghost" data-action="mo-reset">重置</button>' +
      '<span style="margin-left:auto;font-size:12.5px;color:#8a94a6">说明：本页与商家通小程序订单页共用同一份订单数据（表格可横向滚动），任一端支付 / 取消后状态同步。</span>' +
    '</div>' +
    '<div class="adm-table-wrap"><table class="adm-table ord-admin-table">' +
      '<thead><tr><th>订单编号</th><th>商品信息</th><th>购买手机号</th><th>归属校区</th><th>订单金额（元）</th><th>昭币应付（元）</th><th>下单时间</th><th>支付时间</th><th>订单状态</th><th>来源</th><th>操作</th></tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table></div>' +
    '<div class="pager"><span class="total">共 ' + list.length + ' 条</span><button class="pg" disabled>‹</button><button class="pg active">1</button><button class="pg" disabled>›</button></div>',
    adminOrderModalHtml()
  );
};

function adminOrderModalHtml() {
  const m = state.adminModal;
  if (!m) return '';
  const o = DB.orders.find(x => x.id === m.orderId);
  if (!o) return '';
  let head = '', body = '', foot = '';
  if (m.type === 'pay') {
    head = '支付订单';
    body = '<div class="pay-sum">' +
        '<div class="kv"><span class="k">商品</span><span class="v">' + esc(o.title) + '（ID:3033）</span></div>' +
        '<div class="kv"><span class="k">订单编号</span><span class="v mono" style="font-weight:500;font-size:12.5px">' + esc(o.id) + '</span></div>' +
        '<div class="kv"><span class="k">购买手机号</span><span class="v">' + esc(o.phone) + '</span></div>' +
        '<div class="kv"><span class="k">归属校区</span><span class="v">' + esc(o.campus) + '</span></div>' +
      '</div>' +
      '<div class="pay-method"><div class="pm-l"><span class="pm-ic">昭</span><span>昭币支付<span style="font-weight:400;font-size:12px;color:#6b7280;margin-left:8px">可用余额 ￥12,860.00</span></span></div><span class="pm-radio"></span></div>' +
      '<div class="pay-amt"><span>应付金额</span><b>￥' + o.coin + '.00</b></div>' +
      '<div class="pay-bal">支付成功后从商家昭币账户扣除，订单状态自动变更为「已完成」</div>';
    foot = '<button class="gbtn" data-action="admin-modal-close">取消</button><button class="gbtn primary" data-action="mo-pay-confirm" data-id="' + o.id + '">确认支付 ￥' + o.coin + '</button>';
  } else if (m.type === 'cancel') {
    head = '取消订单';
    body = '<p style="font-size:14px;line-height:1.8">确定取消订单 <b class="mono" style="font-size:12.5px">' + esc(o.id) + '</b> 吗？</p><p style="color:#6b7280">取消后订单不可恢复，用户端（小程序）订单状态同步变为「已取消」。</p>';
    foot = '<button class="gbtn" data-action="admin-modal-close">再想想</button><button class="gbtn primary" data-action="mo-cancel-confirm" data-id="' + o.id + '">确定取消</button>';
  } else if (m.type === 'delete') {
    head = '删除订单';
    body = '<p style="font-size:14px;line-height:1.8">确定删除订单 <b class="mono" style="font-size:12.5px">' + esc(o.id) + '</b> 吗？</p><p style="color:#6b7280">删除后订单记录不可恢复。</p>';
    foot = '<button class="gbtn" data-action="admin-modal-close">取消</button><button class="gbtn danger" data-action="mo-delete-confirm" data-id="' + o.id + '">确定删除</button>';
  } else {
    head = '订单详情';
    body = '<div class="pay-sum" style="margin-bottom:0">' +
        '<div class="kv"><span class="k">订单编号</span><span class="v mono" style="font-weight:500;font-size:12.5px">' + esc(o.id) + '</span></div>' +
        '<div class="kv"><span class="k">商品</span><span class="v">' + esc(o.title) + '（ID:3033）</span></div>' +
        '<div class="kv"><span class="k">订单金额</span><span class="v">￥' + o.amount + '</span></div>' +
        '<div class="kv"><span class="k">昭币应付 / 实付</span><span class="v">￥' + o.coin + (o.paidAt ? '（已支付）' : '（未支付）') + '</span></div>' +
        '<div class="kv"><span class="k">购买手机号</span><span class="v">' + esc(o.phone) + '</span></div>' +
        '<div class="kv"><span class="k">归属校区</span><span class="v">' + esc(o.campus) + '</span></div>' +
        '<div class="kv"><span class="k">下单时间</span><span class="v">' + esc(o.createdAt) + '</span></div>' +
        '<div class="kv"><span class="k">支付时间</span><span class="v">' + esc(o.paidAt || '-') + '</span></div>' +
        '<div class="kv"><span class="k">订单状态</span><span class="v">' + ORDER_STATUS[o.status] + '</span></div>' +
        '<div class="kv"><span class="k">来源</span><span class="v">' + esc(o.source) + '</span></div>' +
      '</div>';
    foot = '<button class="gbtn primary" data-action="admin-modal-close">关闭</button>';
  }
  return '<div class="scr-mask center" data-action="admin-mask"><div class="scr-dialog" style="width:470px"><div class="sd-head"><h3>' + head + '</h3><button class="sd-x" data-action="admin-modal-close">' + icon('close') + '</button></div><div class="sd-body">' + body + '</div><div class="sd-foot">' + foot + '</div></div></div>';
}

/* ==========================================================================
   2. 活动线索（商家端） / 3. 分校活动线索（平台端）
   ========================================================================== */
const LEAD_APPS = ['商家通小程序', '昭昭医考APP', '昭昭医考小程序', '昭昭云课堂小程序'];
const LEAD_PLATFORMS = ['Wechat-MP', 'IOS', 'Android'];
const LEAD_CAMPUSES = ['天津A', '天津B', '主校区'];
function leadTimeOk(timeStr, start, end) {
  const t = new Date(timeStr.replace(/-/g, '/')).getTime();
  if (start) { const s = new Date(start + ' 00:00:00').getTime(); if (!isNaN(s) && t < s) return false; }
  if (end) { const e = new Date(end + ' 23:59:59').getTime(); if (!isNaN(e) && t > e) return false; }
  return true;
}
function filterLeadRows(q, isBranch) {
  return DB.leads.filter(r =>
    (!q.uid || r.uid.indexOf(q.uid.trim()) >= 0) &&
    (!q.phone || r.phone.indexOf(q.phone.trim()) >= 0) &&
    (!q.app || r.app === q.app) &&
    (!q.platform || r.platform === q.platform) &&
    (!q.activity || r.activity.indexOf(q.activity.trim()) >= 0) &&
    (!q.campus || r.campusName === q.campus) &&
    (!isBranch || !q.merchant || (r.merchant + r.merchantName).indexOf(q.merchant.trim()) >= 0) &&
    leadTimeOk(r.time, q.start, q.end)
  );
}
function leadPageHtml(isBranch) {
  const st = isBranch ? state.branchLead : state.lead;
  const f = st.f;
  const list = filterLeadRows(st.q, isBranch);
  const title = isBranch ? '昭昭医考商家中心-平台端' : '昭昭医考商家中心';
  const rows = list.length ? list.map(r => '<tr>' +
      '<td>' + esc(r.uid) + '</td>' +
      '<td>' + esc(r.phone) + '</td>' +
      '<td>' + esc(r.nick) + '</td>' +
      '<td>' + esc(r.app) + '</td>' +
      '<td>' + esc(r.platform) + '</td>' +
      '<td>' + esc(r.activity) + '</td>' +
      '<td><span class="cell2">' + esc(r.merchant) + '<span class="sub-txt">' + esc(r.merchantName) + '</span></span></td>' +
      '<td><span class="cell2">' + esc(r.campusCode) + '<span class="sub-txt">' + esc(r.campusName) + '</span></span></td>' +
      '<td>' + esc(r.time) + '</td>' +
    '</tr>').join('') : '<tr><td colspan="9"><div class="adm-empty">暂无符合条件的线索数据，请调整筛选条件后重新查询</div></td></tr>';

  const modelPrefix = isBranch ? 'branchLead' : 'lead';
  const filters =
    '<input class="f-inp sm" data-model="' + modelPrefix + '.f.uid" value="' + esc(f.uid) + '" placeholder="用户ID" data-enter="lead-search" data-branch="' + (isBranch ? 1 : '') + '">' +
    '<input class="f-inp sm" data-model="' + modelPrefix + '.f.phone" value="' + esc(f.phone) + '" placeholder="手机号" data-enter="lead-search" data-branch="' + (isBranch ? 1 : '') + '">' +
    '<select class="f-sel sm" data-change="' + modelPrefix + '.f.app">' + opts(LEAD_APPS, f.app, '注册应用') + '</select>' +
    '<select class="f-sel sm" data-change="' + modelPrefix + '.f.platform">' + opts(LEAD_PLATFORMS, f.platform, '注册平台') + '</select>' +
    '<input class="f-inp sm" data-model="' + modelPrefix + '.f.activity" value="' + esc(f.activity) + '" placeholder="营销活动" data-enter="lead-search" data-branch="' + (isBranch ? 1 : '') + '">' +
    (isBranch ? '<input class="f-inp" data-model="branchLead.f.merchant" value="' + esc(f.merchant) + '" placeholder="请输入商家编号/名称" data-enter="lead-search" data-branch="1">' : '') +
    '<select class="f-sel sm" data-change="' + modelPrefix + '.f.campus">' + opts(LEAD_CAMPUSES, f.campus, '校区') + '</select>' +
    dateInput(modelPrefix + '.f.start', f.start, '请选择注册开始时间') +
    dateInput(modelPrefix + '.f.end', f.end, '请选择注册结束时间') +
    '<button class="btn pri" data-action="lead-search" data-branch="' + (isBranch ? 1 : '') + '">查询</button>' +
    '<button class="btn pri" data-action="lead-export" data-branch="' + (isBranch ? 1 : '') + '">导出</button>' +
    '<button class="btn ghost" data-action="lead-reset" data-branch="' + (isBranch ? 1 : '') + '">重置</button>';

  /* 本轮反馈：活动线索列表操作列「重置密码」暂时隐藏（不展示操作列） */
  const inner = '<div class="f-row">' + filters + '</div>' +
    '<div class="adm-table-wrap"><table class="adm-table lead-table">' +
      '<thead><tr><th>用户ID</th><th>手机号</th><th>昵称</th><th>注册应用</th><th>注册平台</th><th>营销活动</th><th>注册商家</th><th>注册校区</th><th>注册时间</th></tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table></div>' +
    '<div class="lead-foot">' +
      '<div class="tip">交互说明：前两列锁定，横向滚动查看其余列；' + (isBranch ? '平台端显示全部商家。' : '仅显示当前商家数据；校区下拉读取当前商家下校区。') + '</div>' +
      '<div class="pager" style="margin-top:10px"><span class="total">共 ' + list.length + ' 条</span><button class="pg" disabled>‹</button><button class="pg active">1</button><button class="pg" disabled>›</button></div>' +
    '</div>';

  /* 平台端 · 分校活动线索：独立页面（不属于商家端菜单），保留旧版 .adm 外壳 */
  if (isBranch) {
    return '<div class="adm">' +
      admTop(title, '平台端', 'gray') +
      '<div class="adm-body"><div class="adm-side">' +
        '<div class="adm-menu">' + icon('home') + '<span>线索管理</span>' + icon('chevU', 'chev') + '</div>' +
        '<div class="adm-sub active">分校活动线索</div>' +
      '</div>' +
        '<div class="adm-main"><div class="adm-crumb">线索管理/分校活动线索</div>' +
          '<div class="adm-content">' + inner + '</div>' +
        '</div>' +
      '</div></div>';
  }
  return mcShell('leads', inner);
}
SCREENS['d-leads'] = function () { return leadPageHtml(false); };
SCREENS['d-branch-leads'] = function () { return leadPageHtml(true); };

/* ==========================================================================
   4. 商品列表（商家管理系统 · 统一外壳） + 推广二维码弹层
   ========================================================================== */
function productPoster(p) {
  if (p.type === '图书') return 'assets/img/poster-book.jpg';
  if (p.project === '中医/中西医') return 'assets/img/poster-zhongyi.jpg';
  if (p.name.indexOf('2027全程') >= 0) return 'assets/img/poster-2027-quancheng.jpg';
  if (p.name.indexOf('加强班') >= 0) return 'assets/img/poster-2026-jiaqiang.jpg';
  if (p.name.indexOf('体验班') >= 0) return 'assets/img/poster-ershi.jpg';
  if (p.name.indexOf('二试精讲班') >= 0) return 'assets/img/poster-2026-jingjiang.jpg';
  return 'assets/img/poster-2027-quancheng.jpg';
}
function filteredProducts() {
  const q = state.productQ;
  return DB.products.filter(p =>
    (!q.kw || p.id.indexOf(q.kw.trim()) >= 0 || p.name.indexOf(q.kw.trim()) >= 0) &&
    (!q.project || p.project === q.project) &&
    (!q.major || p.major === q.major) &&
    (!q.type || p.type === q.type));
}
SCREENS['d-products'] = function () {
  const f = state.productF;
  const list = filteredProducts();
  const rows = list.length ? list.map(p => '<tr>' +
      '<td><img class="pcover" src="' + productPoster(p) + '" alt="封面"></td>' +
      '<td>' + esc(p.id) + '</td>' +
      '<td class="l" style="font-weight:500">' + esc(p.name) + '</td>' +
      '<td>' + esc(p.type) + '</td>' +
      '<td>' + esc(p.project) + '</td>' +
      '<td>' + esc(p.major) + '</td>' +
      '<td>' + esc(p.price) + '</td>' +
      '<td><button class="link-btn" data-action="product-demo">查看</button></td>' +
      '<td>' + (p.validity === '---' ? '---' : '<span class="nowrap">' + esc(p.validity) + '</span>') + '</td>' +
      '<td class="nowrap">' +
        '<button class="link-btn" data-action="product-demo">查看</button>' +
        '<button class="link-btn" data-action="product-demo">购买</button>' +
        (p.batch ? '<button class="link-btn" data-action="product-demo">批量购买</button>' : '') +
        '<button class="link-btn new-link" data-action="pqr-open" data-id="' + p.id + '">推广二维码</button>' +
      '</td>' +
    '</tr>').join('') : '<tr><td colspan="10"><div class="adm-empty">没有找到符合条件的商品</div></td></tr>';

  return mcShell('products',
    '<div class="f-row tight">' +
      '<input class="f-inp wide" data-model="productF.kw" value="' + esc(f.kw) + '" placeholder="请输入商品ID/名称" data-enter="product-search">' +
      '<select class="f-sel" data-change="productF.project">' + opts(['临床', '中医/中西医', '考研'], f.project, '请选择项目') + '</select>' +
      '<select class="f-sel" data-change="productF.major">' + opts(['临床执业医师', '临床助理医师', '中医执业/助理医师', '西医考研'], f.major, '请选择专业') + '</select>' +
      '<select class="f-sel" data-change="productF.type">' + opts(['课程', '图书'], f.type, '请选择商品类型') + '</select>' +
      '<button class="ms-search" data-action="product-search">' + icon('search') + '搜索</button>' +
      '<div class="ms-tools"><button class="btn" data-action="product-reset">' + icon('refresh') + '重置</button></div>' +
    '</div>' +
    '<div class="adm-table-wrap"><table class="adm-table qr-table">' +
      '<thead><tr><th>封面</th><th>商品ID</th><th>商品名称</th><th>商品类型</th><th>项目</th><th>专业</th><th>官网价格¥</th><th>商家校区价格</th><th>商品有效期</th><th>操作</th></tr></thead>' +
      '<tbody>' + rows + '</tbody>' +
    '</table></div>' +
    '<div class="pager"><span class="total">共 422 条</span><span style="font-size:12.5px;color:#6b7280">10条/页</span><button class="pg" disabled>‹</button><button class="pg active">1</button><button class="pg">2</button><button class="pg">3</button><button class="pg">4</button><button class="pg">5</button><button class="pg">6</button><span style="color:#9aa4b5">…</span><button class="pg">43</button><button class="pg">›</button><span style="margin-left:6px">前往</span><input class="f-inp" style="width:48px;height:30px;padding:0 6px;text-align:center" value="1"><span>页</span></div>',
    qrModalHtml()
  );
};

function qrModalHtml() {
  if (!state.qrProductId) return '';
  const p = DB.products.find(x => x.id === state.qrProductId);
  if (!p) return '';
  const items = DB.qrCampuses.map(c => {
    const short = c.replace('校区', '');
    const cap = short + '-' + p.major + '-' + p.name;
    return '<div class="qr-item">' +
      '<img src="assets/img/qr-plain.png" alt="' + esc(cap) + '">' +
      '<div class="cap"><span>' + esc(cap) + '<small>' + esc(c) + ' · 扫码购买 / 分享商品</small></span></div>' +
      '<button class="btn pri" data-action="pqr-dl" data-id="' + p.id + '" data-campus="' + esc(short) + '">下载</button>' +
    '</div>';
  }).join('');
  return '<div class="scr-mask center" data-action="pqr-mask"><div class="scr-dialog qr-dialog">' +
    '<div class="sd-head"><h3>推广二维码</h3><div style="display:flex;align-items:center;gap:12px">' +
      '<button class="btn pri sm" data-action="pqr-dl-all" data-id="' + p.id + '" style="height:30px;padding:0 14px">下载全部</button>' +
      '<button class="sd-x" data-action="pqr-close">' + icon('close') + '</button></div></div>' +
    '<div class="qr-info">' +
      '<div class="qi"><label>商品ID</label><b>' + esc(p.id) + '</b></div>' +
      '<div class="qi"><label>商品名称</label><b>' + esc(p.name) + '</b></div>' +
      '<div class="qi"><label>项目 / 专业</label><b>' + esc(p.project + ' / ' + p.major) + '</b></div>' +
    '</div>' +
    '<div class="qr-grid">' + items + '</div>' +
    '<div class="qr-foot">' +
      '<div class="rule">二维码显示规则：按校区显示商品推广二维码，底部标识「校区-专业-商品名称」；<br>「下载全部」将当前商品全部校区二维码打包为压缩包，文件名按二维码底部名称命名。</div>' +
      '<button class="btn gray-close" data-action="pqr-close">关闭</button>' +
    '</div>' +
  '</div></div>';
}
