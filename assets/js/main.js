/* ==========================================================================
   方案总览页（PM 视角）+ 全局事件代理 + 启动
   ========================================================================== */

/* ---------------- 方案总览（PM 视角：目标 / 链路 / 需求 / 规则 / 待确认 / 页面地图） ---------------- */
SCREENS['plan'] = function () {
  const totalReqs = REQ_GROUPS.reduce((a, g) => a + g.rows.length, 0);
  let replicated = 0, supplement = 0;
  REQ_GROUPS.forEach(g => g.rows.forEach(r => { if (r.status === '已复刻') replicated += 1; else supplement += 1; }));

  const linkOf = (id) => {
    const m = SCREEN_META[id];
    return m ? '<a class="req-link" data-action="go" data-route="' + id + '">' + icon('arrowR') + esc(m.short || m.label) + '</a>' : '';
  };
  const secHead = (no, title, sub) =>
    '<div class="psec-head"><div class="psec-left"><div class="psec-no">' + no + '</div><div><div class="psec-title">' + title + '</div><div class="psec-sub">' + sub + '</div></div></div></div>';

  /* ---- 待确认事项（本轮反馈：方案总览中该模块已隐藏，数据保留备用，不再渲染） ---- */
  const questions = [
    { t: '商家端订单列表（R4）的字段与规则', d: '墨刀原型未绘制该画布，已按需求 + v1.1.6 订单列表样式补充设计：后台支付方式是否同为昭币？取消 / 删除规则是否与小程序一致？列表需要哪些字段与筛选？', r: ['d-orders'] },
    { t: '「引导注册APP页面」（R1）是否需要独立页面', d: '墨刀中体现为「商品详情 → 提交订单 → 授权手机号 → 提交成功弹层回显校区 APP 二维码（可保存）」。是否需要单独设计一屏引导注册页？授权弹层是否按微信官方样式？', r: ['m-goods', 'm-success'] },
    { t: '活动线索「营销活动」列口径', d: '批注原文：「商家通小程序 = 通过商家通小程序注册授权新用户数据（营销活动显示 - 还是提交订单？）」。示例数据暂按「-」处理，口径确认后改演示数据即可。', r: ['d-leads'] },
    { t: '确认订单是否保留「收货地址」', d: '确认订单已按本轮反馈去掉「优惠信息」：用户端没有优惠券相关信息，按商品原价支付（合计 ¥1599）。是否还需要保留旧版截图的「收货地址」区块（课程商品是否需要收货地址）？', r: ['m-confirm'] },
    { t: '扫码下载APP（R8）的授权与下载方式', d: '引导页已参考线上 shareApp 页重做（红色主视觉 + 四大卖点 + 版权 + 底部「下载昭昭医考APP」）。线上点击下载会把链接中的校区参数（campus）复制到剪贴板 → 微信内提示右上角浏览器打开 → iOS 跳 App Store、安卓优先跳品牌应用市场；原型沿用「点击下载 → 授权手机号（静默注册）→ 下载APP弹窗」来演示线索归属。需确认：是否改为按线上逻辑（复制校区参数并跳转应用商店、不再弹授权）？已授权用户是否仍需再次授权？线索归属按扫码来源校区还是商家？', r: ['m-download', 'm-download-app'] },
  ];

  /* ---- Hero ---- */
  const hero = '<section class="plan-hero">' +
    '<div class="plan-hero-main">' +
      '<div class="plan-eyebrow">' + icon('spark') + '商家中心 v1.1.7 · 一月迭代产品方案</div>' +
      '<h1>分享获客 · 订单闭环 · <em>数据沉淀</em></h1>' +
      '<p>围绕商家通小程序（1.0.1）、商家中心后台（1.1.7）、网校后台（2.2.6）三个端共 ' + totalReqs + ' 条需求（含本轮新增的「扫码下载APP」引导页）：把「分享 / 扫码获客 → 用户提交订单（原价）→ 商家支付开课（校区价）→ 用户生成课程订单学习 → 线索归属」跑通，并补齐营销活动参与明细能力。</p>' +
      '<div class="plan-cta">' +
        '<button class="pbtn light" data-action="go" data-route="m-mall">' + icon('play') + '从「分享获客」开始走查</button>' +
        '<button class="pbtn ghost" data-action="go" data-route="flow">' + icon('map') + '查看业务流程图</button>' +
        '<button class="pbtn ghost" data-action="plan-scroll" data-target="plan-reqs">' + icon('book') + '需求清单（' + totalReqs + ' 条）</button>' +
      '</div>' +
    '</div>' +
    '<div class="plan-hero-stats">' +
      '<div class="pstat"><b>' + totalReqs + '</b><span>需求条目</span></div>' +
      '<div class="pstat"><b>3</b><span>涉及产品端</span></div>' +
      '<div class="pstat"><b>' + SCREEN_ORDER.length + '</b><span>可交互页面</span></div>' +
      '<div class="pstat"><b>' + replicated + '<span class="plus">+' + supplement + '</span></b><span>墨刀复刻 + 补充 / 新增</span></div>' +
    '</div>' +
  '</section>';

  /* ---- 01 方案目标 ---- */
  const goals = [
    { ic: 'target', c1: '#FF4B3E', c2: '#FF7A6E', title: '获客可归因', chips: ['R1', 'R2', 'R5', 'R8'],
      desc: '分校分享商品时先选校区，生成对应校区的订单；用户授权手机号即静默注册并归属该校区，线索沉淀到商家端「活动线索」。本轮新增「扫码下载APP」引导页：用户点击下载先授权手机号，授权成功弹出下载弹窗，把扫码访问用户沉淀为授权手机号线索。' },
    { ic: 'refresh', c1: '#4C7CF3', c2: '#7BA2FF', title: '转化可闭环', chips: ['R3', 'R4'],
      desc: '用户通过商家分享的小程序卡片按原价提交订单，小程序与商家后台同时生成待支付订单；商家在小程序「购买商品」或后台「订单列表」按校区价用昭币支付开课，支付成功后完成开课，用户生成课程订单进行学习，并可分享给用户查看学习信息。' },
    { ic: 'chart', c1: '#13B981', c2: '#4FD6A8', title: '运营有数据', chips: ['R6'],
      desc: '营销活动新增「营销活动」类型与「活动用户」明细：曝光量、参与人数、新老用户数按活动与校区下钻，可按用户、手机号、校区、时间筛选并导出明细。' }
  ];
  const goalsHtml = '<div class="psec" id="plan-goals">' + secHead('01', '这次迭代解决什么问题', '从业务痛点 → 产品方案 → 预期价值') +
    '<div class="goal-grid">' + goals.map(g =>
      '<div class="goal-card" style="--gc1:' + g.c1 + ';--gc2:' + g.c2 + '">' +
        '<div class="goal-ic">' + icon(g.ic) + '</div>' +
        '<h3>' + g.title + '</h3><p>' + esc(g.desc) + '</p>' +
        '<div class="chips">' + g.chips.map(c => '<span class="badge blue">' + c + '</span>').join('') + '</div>' +
      '</div>').join('') + '</div></div>';

  /* ---- 02 业务链路 ---- */
  const ar = '<span class="farrow">' + icon('chevR') + '</span>';
  const chain = (arr, alt) => arr.map((s, i) => (i ? ar : '') +
    '<button class="fstep' + (alt ? ' alt' : '') + '" data-action="go" data-route="' + s[0] + '"><i>' + (i + 1) + '</i><span>' + esc(s[1]) + '</span></button>').join('');
  const subrow = (label, arr) => '<div class="flow-subrow"><span class="sub-lbl">' + label + '</span>' + chain(arr, true) + '</div>';
  const flowCard = (fc1, fc2, tag, title, chips, bodyHtml) =>
    '<div class="flow-card" style="--fc1:' + fc1 + ';--fc2:' + fc2 + '">' +
      '<div class="flow-head"><div class="flow-title"><span class="flow-tag">' + tag + '</span><h3>' + title + '</h3></div><div class="chips">' + chips.map(c => '<span class="badge gray">' + c + '</span>').join('') + '</div></div>' +
      bodyHtml +
    '</div>';

  const f1 = flowCard('#FF4B3E', '#FF7A6E', '链路 01', '分享获客 → 用户下单 → 线索归属',
    ['商家通 1.0.1', '商家端 1.1.7', 'R1 · R2 · R8'],
    '<div class="flow-steps">' + chain([
      ['m-mall', '商城 · 选品'], ['m-mall-share', '分享 · 选校区'], ['m-share-friend', '选择分享好友'], ['m-wechat-share', '发送给好友'], ['m-goods', '商品详情 · 授权登录'], ['m-success', '提交成功 · APP 二维码'], ['m-orders', '待支付订单']
    ]) + '</div>' +
    subrow('用户端 · 扫码 / 商城', [['m-scan', '扫码示例（扫一扫）'], ['m-goods', '商品详情（分享落地页）'], ['m-shop', '商家商城（课程 / 题库 / 图书）']]) +
    subrow('分享物料', [['d-products', '商品列表 · 推广二维码（后台）']]) +
    subrow('扫码获客（新增 R8）', [['m-download', '下载APP引导页（扫码）'], ['m-download-app', '下载APP弹窗（授权后）']]) +
    '<div class="flow-note"><b>分享：</b>商城点「分享」→ 选择校区 → 选择分享好友（好友列表中的某个用户）→ 发送小程序商品卡片给该好友；好友点击卡片打开商品详情并授权下单。<br><b>用户端入口：</b>用户也可扫描商家 / 商品推广二维码（扫码示例）直接打开商品详情；商品详情点击左上角「返回」进入当前商家的商城，商城按商品类型区分 课程 / 题库 / 图书，展示该商家在售商品，点击商品可再次进入详情。商城「购买」及点击商品卡片按线上原有逻辑执行（原型内仅提示，不跳转）。<br><b>关键规则：</b>提交订单先判登录，未登录弹出授权手机号；授权即静默注册，按当前商品归属校区注册并同步商家后台（8 个参数，有哪个回显哪个）；课程商品无需地址，直接弹出提交成功弹层；用户按原价提交订单后生成待支付订单，并短信通知分校负责人，等待商家按校区价支付开课。<br><b>新增 R8：</b>用户扫码打开「下载APP引导页」→ 点击「下载APP」先授权手机号（未注册自动静默注册）→ 授权成功弹出「下载APP弹窗」（保存 APP 二维码 / 复制下载链接）；线索归属扫码来源校区，用于引导用户在小程序授权手机号获取线索。</div>');

  const f2 = flowCard('#FF4B3E', '#FF7A6E', '链路 02', '待支付订单 → 商家支付开课 → 完成 / 分享',
    ['商家通 1.0.1', '商家端 1.1.7', 'R3 · R4'],
    '<div class="flow-steps">' + chain([
      ['m-orders', '订单列表 · 待支付'], ['m-pay', '购买商品 · 校区价支付开课'], ['m-order-detail', '订单详情（已完成）'], ['m-share-detail', '分享订单详情']
    ]) + '</div>' +
    subrow('商家后台', [['d-orders', '商家端订单列表（补充设计）']]) +
    subrow('消息通知', [['m-sms', '待支付短信']]) +
    '<div class="flow-note"><b>业务流程：</b>商家分享商品给用户 → 用户按商品原价提交订单（生成待支付订单，短信通知分校负责人）→ 商家在小程序或后台按校区价用昭币支付开课 → 开课成功后订单完成，用户生成课程订单进行学习。<b>关键规则：</b>小程序与后台共用同一笔订单，任一端支付 / 取消后状态同步；待支付可「支付 / 取消订单」（二次确认），已取消可「删除订单」，已完成可「分享订单」；后台订单列表为补充设计，支付方式默认昭币。</div>');

  const f3 = flowCard('#FF4B3E', '#FF7A6E', '链路 03', '线索沉淀与营销活动明细',
    ['商家端 1.1.7', '网校后台 2.2.6', 'R5 · R6'],
    subrow('线索管理', [['d-leads', '活动线索（商家端）'], ['d-branch-leads', '分校活动线索（平台端）']]) +
    subrow('营销裂变', [['w-fenlie', '分享裂变管理'], ['w-fenlie-add', '新增「营销活动」'], ['w-fenlie-users', '活动用户明细']]) +
    '<div class="flow-note"><b>关键规则：</b>活动线索仅显示当前商家数据并回显老数据，校区下拉读取当前商家下校区，前两列锁定；「营销活动」类型的活动可下钻查看各校区参与用户与新老用户统计，导出按列表表头。</div>');

  const flowsHtml = '<div class="psec" id="plan-flows">' + secHead('02', '核心业务链路', '三条链路串起 ' + totalReqs + ' 条需求，点击任意节点直接进入对应原型页') +
    '<div class="flow-list">' + f1 + f2 + f3 + '</div></div>';

  /* ---- 03 需求清单（新） ---- */
  const reqCards = REQ_GROUPS.map(g => {
    const rows = g.rows.map(r => {
      const p = REQ_PRIORITY[r.key] || 'P1';
      const pcls = p === 'P0' ? 'p0' : p === 'P1' ? 'p1' : 'p2';
      const stCls = r.status === '已复刻' ? 'green' : r.status === '新增需求' ? 'red' : 'amber';
      const stIcon = r.status === '已复刻' ? icon('check') : icon('spark');
      return '<tr>' +
        '<td class="mod"><div class="req-key"><span class="mono" style="color:#8A8A90;font-weight:700">' + r.key + '</span><span class="prio ' + pcls + '">' + p + '</span></div><div class="req-mod">' + esc(r.module) + '</div></td>' +
        '<td class="desc">' + esc(r.desc) + (r.note ? '<div class="req-sub">' + esc(r.note) + '</div>' : '') + '</td>' +
        '<td class="st"><span class="badge ' + stCls + '">' + stIcon + r.status + '</span></td>' +
        '<td class="links"><div class="req-links">' + r.screens.map(linkOf).join('') + '</div></td>' +
      '</tr>';
    }).join('');
    return '<div class="req-card">' +
      '<div class="req-card-head"><h3>' + icon('book') + esc(g.title) + '</h3><span class="badge blue">' + g.rows.length + ' 条需求</span></div>' +
      '<table class="req-table"><thead><tr><th>功能模块 / 优先级</th><th>需求描述与方案要点</th><th>状态</th><th>对应原型页面（点击进入）</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '</div>';
  }).join('');
  const reqsHtml = '<div class="psec" id="plan-reqs">' + secHead('03', '需求清单（新）· ' + totalReqs + ' 条', '前 6 条出自墨刀「需求清单-新」画布（1 月迭代）；R8 为本轮新增需求；优先级为 PM 建议，可按实际排期调整') +
    reqCards +
    '<p class="plan-note">相对 9 月旧清单：保留以上 ' + totalReqs + ' 条并更新迭代版本号；移除「商家端-集中播放-结算记录」「订单管理-推送渠道异常列表」「教务后台-班级列表学习记录导出（R7）」三项（已移除的需求不再保留相关页面）。</p></div>';

  /* ---- 04 关键规则与口径 ---- */
  const ruleCard = (ic, title, rs, body) =>
    '<div class="rule-card"><div class="rule-head"><span class="rule-ic">' + icon(ic) + '</span><h4>' + title + '</h4><span class="rs">' + rs + '</span></div><div class="rule-body">' + body + '</div></div>';
  const stflow = '<div class="stflow">' +
      '<span class="stpill pending">待支付</span><span class="op">' + icon('arrowR') + '支付 / 后台支付</span><span class="stpill done">已完成</span><span class="op">' + icon('arrowR') + '分享订单</span><span class="stpill done">分享订单详情</span>' +
      '<span class="br"></span>' +
      '<span class="stpill pending">待支付</span><span class="op">' + icon('arrowR') + '取消订单（二次确认）</span><span class="stpill cancel">已取消</span><span class="op">' + icon('arrowR') + '删除订单（二次确认）</span><span class="stpill gone">已删除</span>' +
      '<span class="br"></span>' +
      '<span style="font-size:11.5px;color:#8A8A90">说明：用户按原价提交订单后，商家按校区价在小程序或后台支付开课；支付成功后订单变为已完成，用户生成课程订单用于学习（订单状态 / 支付状态口径不变）。</span>' +
    '</div>';
  const attrFlow = '<div class="stflow" style="margin-bottom:9px;">' +
      '<span class="stpill cancel">选择校区分享</span><span class="op">' + icon('arrowR') + '</span><span class="stpill pending">用户授权手机号</span><span class="op">' + icon('arrowR') + '</span><span class="stpill done">静默注册 · 归属当前校区</span><span class="op">' + icon('arrowR') + '</span><span class="stpill done" style="background:#FFF1EF;color:#F04134">同步商家后台（8 个参数）</span>' +
    '</div>' +
    '<div class="chips"><span style="font-size:11.5px;color:#8A8A90;margin-right:2px">注册应用：</span>' +
      ['商家通小程序', '昭昭医考APP', '昭昭医考小程序', '昭昭云课堂小程序'].map(x => '<span class="badge gray">' + x + '</span>').join('') + '</div>' +
    '<p style="margin-top:8px;font-size:12px;color:#8A8A90;line-height:1.7">活动线索仅展示当前商家数据并回显老数据；注册应用、平台取网校线上数据；其余应用按用户实际注册行为回显。<br><b style="color:#F04134">新增 R8（扫码下载APP）：</b>用户扫码 → 下载APP引导页 → 点击「下载APP」→ 授权手机号（未注册即静默注册，线索归属扫码来源校区）→ 下载APP弹窗；目的是把扫码访问用户沉淀为授权手机号线索。</p>';
  const metrics = '<div class="metric-grid">' +
      '<div class="metric"><b>8</b><span>活动曝光量</span><small>活动授权用户访问次数，不去重（进入 3 次记 3 次）</small></div>' +
      '<div class="metric"><b>3</b><span>参与人数</span><small>活动授权用户数，去重（进入 3 次记 1 次）</small></div>' +
      '<div class="metric"><b>2</b><span>新用户数</span><small>活动开始后通过该活动注册的新用户</small></div>' +
      '<div class="metric"><b>1</b><span>老用户数</span><small>活动开始后参与该活动的老用户</small></div>' +
    '</div>' +
    '<p style="margin-top:8px;font-size:12px;color:#8A8A90;line-height:1.7">活动用户明细支持按用户、手机号、注册校区、商家、注册时间、参与时间筛选；导出字段与列表表头一致。</p>';
  const rulesHtml = '<div class="psec" id="plan-rules">' + secHead('04', '关键规则与口径', '走查时重点核对的状态流转、归因逻辑与指标口径') +
    '<div class="rule-grid">' +
      ruleCard('refresh', '订单状态流转', '小程序 · 商家后台通用', stflow) +
      ruleCard('target', '分享 / 扫码归因与线索归属', 'R1 · R2 · R5 · R8', attrFlow) +
      ruleCard('chart', '活动用户指标口径', 'R6 · 营销活动', metrics) +
    '</div></div>';

  /* ---- 05 页面地图（原「待确认事项」模块已按本轮反馈隐藏，如需恢复可重新启用 questions 渲染） ---- */
  const mapCards = [
    { name: '商家通小程序 · 商家端', ver: '1.0.1', color: '#FF4B3E', routes: ['m-mall', 'm-mall-share', 'm-share-friend', 'm-wechat-share', 'm-sms', 'm-orders', 'm-pay', 'm-order-detail'] },
    { name: '商家通小程序 · 用户端', ver: '1.0.1', color: '#4C7CF3', routes: ['m-scan', 'm-goods', 'm-shop', 'm-confirm', 'm-success', 'm-share-detail', 'm-download', 'm-download-app'] },
    { name: '后台 · 商家中心后台', ver: '1.1.7', color: '#FF4B3E', routes: ['d-merchant', 'd-products', 'd-orders', 'd-leads'] },
    { name: '后台 · 网校后台', ver: '2.2.6', color: '#F5A524', routes: ['w-fenlie', 'w-fenlie-add', 'w-fenlie-users'] },
    { name: '平台端 · 分校活动线索', ver: '1.1.7', color: '#0EA5E9', routes: ['d-branch-leads'] }
  ];
  const mapHtml = '<div class="psec" id="plan-map">' + secHead('05', '页面地图', '按目录结构查看全部 ' + SCREEN_ORDER.length + ' 个原型页面（商家通小程序：商家端 → 用户端；后台：商家中心后台 / 网校后台；平台端：分校活动线索），点击直达') +
    '<div class="map-grid">' + mapCards.map(c =>
      '<div class="map-card"><div class="map-head"><span class="map-dot" style="background:' + c.color + '"></span><b>' + c.name + '</b><span class="map-ver">' + c.ver + ' · ' + c.routes.length + ' 页</span></div><div class="map-list">' +
        c.routes.map(id => '<button class="map-link" data-action="go" data-route="' + id + '"><span class="mn">' + pad(SCREEN_ORDER.indexOf(id) + 1) + '</span><span>' + esc(SCREEN_META[id].label) + '</span>' + (SCREEN_META[id].badge === 'add' ? '<span class="tag">补充</span>' : SCREEN_META[id].badge === 'newreq' ? '<span class="tag" style="background:#FFF1EF;color:#F04134">新增</span>' : '') + '</button>').join('') +
      '</div></div>').join('') + '</div>' +
    '</div>';

  return hero + goalsHtml + flowsHtml + reqsHtml + rulesHtml + mapHtml;
};

/* ---------------- 事件：点击 ---------------- */
function emptyLeadF() { return { uid: '', phone: '', app: '', platform: '', activity: '', campus: '', merchant: '', start: '', end: '' }; }
function emptyFlUsersF() { return { uid: '', phone: '', campus: '', merchant: '', regStart: '', regEnd: '', joinStart: '', joinEnd: '' }; }

function onClick(e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const act = el.dataset.action;
  const id = el.dataset.id;
  const isBranch = el.dataset.branch === '1';
  const st = isBranch ? state.branchLead : state.lead;
  switch (act) {
    /* ---- 外壳 ---- */
    case 'go': go(el.dataset.route); break;
    case 'toggle-notes': state.showNotes = !state.showNotes; render(); break;
    case 'reset-demo':
      sessionStorage.setItem('proto_toast', '演示数据已重置');
      location.reload();
      break;
    case 'prev-screen': { const i = SCREEN_ORDER.indexOf(state.route); if (i > 0) go(SCREEN_ORDER[i - 1]); break; }
    case 'next-screen': { const i = SCREEN_ORDER.indexOf(state.route); if (i >= 0 && i < SCREEN_ORDER.length - 1) go(SCREEN_ORDER[i + 1]); break; }
    case 'gmodal-ok': { const fn = _gmodalOk; closeGModal(); if (fn) fn(); break; }
    case 'gmodal-close': closeGModal(); break;
    case 'gmodal-mask': if (e.target === el) closeGModal(); break;

    /* ---- 商城 ---- */
    case 'mall-search': state.mall.query = state.mall.q || ''; render(); break;
    case 'mall-filter': toast('演示原型：更多筛选项（项目等）沿用线上商城筛选面板'); break;
    case 'mall-cat': state.mall.cat = el.dataset.cat || SHOP_TYPES[0]; render(); break;
    case 'mall-major-open': state.mall.majorOpen = true; render(); break;
    case 'mall-major-close': state.mall.majorOpen = false; render(); break;
    case 'mall-major-mask': if (e.target === el) { state.mall.majorOpen = false; render(); } break;
    case 'mall-major-pick': {
      const mj = el.dataset.name || SHOP_MAJORS[0];
      state.mall.major = mj; state.mall.majorOpen = false;
      toast('已切换专业：' + mj, 'ok');
      render(); break;
    }
    case 'mall-share': state.mall.shareOpen = true; state.mall.sharePid = id; render(); break;
    case 'mall-share-mask': if (e.target === el) { state.mall.shareOpen = false; if (state.route === 'm-mall-share') go('m-mall'); else render(); } break;
    case 'mall-share-close': state.mall.shareOpen = false; if (state.route === 'm-mall-share') go('m-mall'); else render(); break;
    case 'mall-share-confirm': state.mall.shareOpen = false; go('m-share-friend'); break;
    case 'mall-buy': toast('按照线上原有逻辑执行'); break;
    case 'fp-pick': state.mall.shareFriend = el.dataset.name; render(); break;
    case 'fp-send':
      if (!state.mall.shareFriend) { toast('请选择要分享的好友', 'warn'); break; }
      go('m-wechat-share');
      break;

    /* ---- 商品详情 / 授权 / 二维码弹层 ---- */
    case 'gd-phone':
      showGModal({
        title: '咨询电话（被分享分校）', hideCancel: true, okText: '知道了', width: 430,
        body: '<div class="kv"><span class="k">当前校区</span><span class="v">天津A校区</span></div>' +
              '<div class="kv"><span class="k">校区联系人电话</span><span class="v">张老师 138-0000-1234</span></div>' +
              '<p style="color:#6b7280;font-size:12.5px;line-height:1.85;margin-top:8px">取值规则（墨刀批注）：查询当前校区联系人电话 → 如没有则显示商家联系人电话 → 如都没有，则隐藏此按钮。原有「在线客服」按钮已去掉。</p>'
      });
      break;
    case 'gd-submit':
      if (!DB.loggedIn) { state.auth.loginSheet = true; render(); }
      else { ensureGoodsOrder(); state.auth.qrOpen = true; render(); }
      break;
    case 'auth-refuse': state.auth.loginSheet = false; toast('已拒绝授权：未登录，无法提交订单', 'warn'); render(); break;
    case 'auth-allow':
      DB.loggedIn = true; state.auth.loginSheet = false; ensureGoodsOrder(); state.auth.qrOpen = true;
      toast('授权成功：已静默注册，线索归属「天津A校区」', 'ok'); render();
      break;
    case 'qr-close':
      state.auth.qrOpen = false;
      if (state.route === 'm-success') go('m-confirm'); else render();
      break;
    case 'qr-save':
      downloadUrl('assets/img/qr-plain.png', '昭昭医考APP二维码-线上测试校区-边边.png');
      toast('二维码已保存：昭昭医考APP二维码-线上测试校区-边边.png', 'ok');
      break;
    case 'confirm-submit': ensureConfirmOrder(); state.auth.qrOpen = true; render(); break;
    case 'share-qr-save':
      downloadUrl('assets/img/qr-plain.png', '昭昭医考APP二维码-线上测试校区-边边.png');
      toast('分校APP二维码已保存', 'ok');
      break;

    /* ---- 新增需求 R8：扫码下载 APP 引导页 ---- */
    case 'dl-btn': {
      const authed = DB.loggedIn || state.dl.authorized;
      if (!authed) { state.dl.sheet = true; state.dl.pop = false; render(); }
      else { state.dl.pop = true; state.dl.sheet = false; render(); }
      break;
    }
    case 'dl-auth-refuse':
      state.dl.sheet = false;
      toast('已拒绝授权：授权手机号后才能下载APP', 'warn');
      render();
      break;
    case 'dl-auth-allow':
      DB.loggedIn = true; state.dl.authorized = true; state.dl.sheet = false; state.dl.pop = true;
      toast('授权成功：已静默注册，线索归属「线上测试校区-边边」', 'ok');
      render();
      break;
    case 'dl-pop-close':
      state.dl.pop = false;
      if (state.route === 'm-download-app') go('m-download'); else render();
      break;
    case 'dl-save-qr':
      downloadUrl('assets/img/qr-plain.png', '昭昭医考APP下载二维码-线上测试校区-边边.png');
      toast('下载二维码已保存，可扫码下载昭昭医考APP', 'ok');
      break;
    case 'dl-copy-link':
      toast('下载链接已复制（含校区参数）：https://study-h5.yikao88.com/shareApp?campus=' + DL_COPY.param, 'ok');
      break;

    /* ---- 商家信息（线上页面复刻） ---- */
    case 'mi-demo': toast('按线上原有逻辑执行', 'ok'); break;
    case 'mi-flow': toast('跳转「交易流水」页（线上页面，原型未展开）', 'ok'); break;
    case 'mi-more': toast('跳转「更多消息」页（线上页面，原型未展开）', 'ok'); break;
    case 'mi-modal-close': state.miModal = null; render(); break;
    case 'mi-mask': if (e.target === el) { state.miModal = null; render(); } break;
    case 'mi-recharge-open':
      state.miRec = { amount: '', upper: '', account: '', voucher: false, remark: '' };
      state.miModal = { type: 'recharge' }; render(); break;
    case 'mi-voucher': state.miRec.voucher = true; render(); break;
    case 'mi-voucher-del': state.miRec.voucher = false; render(); break;
    case 'mi-recharge-save': {
      const r = state.miRec;
      const amt = Number(r.amount);
      if (!(r.amount || '').trim() || !isFinite(amt) || amt <= 0) { toast('请输入正确的充值金额', 'warn'); break; }
      if (!r.account) { toast('请选择收款账户', 'warn'); break; }
      if (!r.voucher) { toast('请上传充值凭证', 'warn'); break; }
      state.miModal = null;
      toast('充值单已提交（￥' + amt.toFixed(2) + '），等待审核（演示）', 'ok');
      render(); break;
    }
    case 'mi-alert-open':
      state.miAlert = clone(DB.merchantInfo.alert);
      state.miModal = { type: 'alert' }; render(); break;
    case 'mi-alert-th': state.miAlert.threshold = el.dataset.val; render(); break;
    case 'mi-alert-sw': state.miAlert.enabled = el.dataset.val; render(); break;
    case 'mi-alert-save': {
      const phone = (state.miAlert.phone || '').trim();
      if (!/^1\d{10}$/.test(phone)) { toast('请输入正确的预警电话（11 位手机号）', 'warn'); break; }
      state.miAlert.phone = phone;
      DB.merchantInfo.alert = clone(state.miAlert);
      state.miModal = null;
      toast('余额提醒设置已保存：阈值 ' + state.miAlert.threshold + '.00 昭币 · ' + (state.miAlert.enabled === '1' ? '已开启' : '已关闭'), 'ok');
      render(); break;
    }
    case 'mi-acc-open':
      state.miAcc = clone(DB.merchantInfo.account);
      state.miModal = { type: 'account' }; render(); break;
    case 'mi-acc-save': {
      const a = state.miAcc;
      if (!(a.name || '').trim() || !(a.bank || '').trim() || !(a.card || '').trim()) { toast('请完整填写户名、开户行、银行账户', 'warn'); break; }
      DB.merchantInfo.account = { name: a.name.trim(), bank: a.bank.trim(), card: a.card.trim() };
      state.miModal = null;
      toast('账户信息已保存', 'ok');
      render(); break;
    }
    case 'mi-notice': state.miModal = { type: 'notice' }; render(); break;
    case 'mi-qr-dl': {
      const campus = state.mi.qrCampus || DB.merchantInfo.campuses[0];
      downloadUrl('assets/img/mp-code.png', campus + '小程序码.png');
      toast('已下载：' + campus + '小程序码.png', 'ok'); break;
    }

    /* ---- 用户端：商家商城 · 专业切换 ---- */
    case 'shop-major-open': state.shop.majorOpen = true; render(); break;
    case 'shop-major-close': state.shop.majorOpen = false; render(); break;
    case 'shop-major-mask': if (e.target === el) { state.shop.majorOpen = false; render(); } break;
    case 'shop-major-pick': {
      const mj = el.dataset.name || SHOP_MAJORS[0];
      state.shop.major = mj; state.shop.majorOpen = false;
      toast('已切换专业：' + mj, 'ok');
      render(); break;
    }

    /* ---- 用户端：扫码示例 / 商家商城 ---- */
    case 'scan-ok': toast('扫码成功：正在打开商品详情（分享落地页）', 'ok'); go('m-goods'); break;
    case 'scan-album': toast('从相册选择二维码识别（演示）', 'ok'); break;
    case 'shop-cat': state.shop.cat = el.dataset.cat || '全部'; render(); break;
    case 'shop-search': state.shop.query = (state.shop.q || '').trim(); render(); break;
    case 'shop-open': go('m-goods'); break;

    /* ---- 小程序订单 ---- */
    case 'order-tab': state.orderTab = el.dataset.tab; render(); break;
    case 'order-cancel': state.phoneModal = { type: 'cancel', id: id }; render(); break;
    case 'order-delete': state.phoneModal = { type: 'delete', id: id }; render(); break;
    case 'order-pay': { const o = DB.orders.find(x => x.id === id); state.payOrderId = id; state.payForm = { name: '', remark: '' }; if (o) state.payForm.name = o.buyerName || ''; go('m-pay'); break; }
    case 'order-share': go('m-share-detail'); break;
    case 'order-detail': state.detailOrderId = id; go('m-order-detail'); break;
    case 'order-cancel-confirm': {
      const o = DB.orders.find(x => x.id === id);
      if (o && o.status === 'pending') { o.status = 'cancelled'; toast('订单已取消', 'ok'); }
      state.phoneModal = null; render(); break;
    }
    case 'order-delete-confirm': {
      const i = DB.orders.findIndex(x => x.id === id);
      if (i >= 0) { DB.orders.splice(i, 1); toast('订单已删除', 'ok'); }
      state.phoneModal = null; render(); break;
    }
    case 'phone-modal-close': state.phoneModal = null; render(); break;
    case 'pay-campus-info': toast('归属校区回显自用户提交订单时所选校区，不可修改'); break;
    case 'pay-click': {
      const o = DB.orders.find(x => x.id === state.payOrderId) || DB.orders.find(x => x.status === 'pending');
      if (!o) { toast('暂无可支付的订单', 'warn'); break; }
      if (o.status !== 'pending') { toast('该订单当前不是待支付状态', 'warn'); break; }
      state.phoneModal = { type: 'payConfirm', id: o.id }; render(); break;
    }
    case 'pay-confirm': {
      const o = DB.orders.find(x => x.id === id);
      if (!o) break;
      o.status = 'done'; o.paidAt = nowStr();
      if ((state.payForm.name || '').trim()) o.buyerName = state.payForm.name.trim();
      state.phoneModal = null; state.detailOrderId = o.id;
      toast('支付成功：已按校区价使用昭币支付 ￥' + o.campusPrice + ' 完成开课，用户已生成课程订单', 'ok');
      go('m-order-detail');
      break;
    }

    /* ---- 商家端订单列表（补充设计） ---- */
    case 'mo-tab': state.mOrderTab = el.dataset.tab; render(); break;
    case 'mo-search': state.mOrderQ = { kw: (state.mOrderQ.kw || '').trim() }; render(); break;
    case 'mo-reset': state.mOrderQ = { kw: '' }; state.mOrderTab = 'all'; render(); break;
    case 'mo-pay': state.adminModal = { type: 'pay', orderId: id }; render(); break;
    case 'mo-cancel': state.adminModal = { type: 'cancel', orderId: id }; render(); break;
    case 'mo-delete': state.adminModal = { type: 'delete', orderId: id }; render(); break;
    case 'mo-view': state.adminModal = { type: 'view', orderId: id }; render(); break;
    case 'admin-modal-close': state.adminModal = null; render(); break;
    case 'admin-mask': if (e.target === el) { state.adminModal = null; render(); } break;
    case 'mo-pay-confirm': {
      const o = DB.orders.find(x => x.id === id);
      if (o) { o.status = 'done'; o.paidAt = nowStr(); toast('支付成功：已按校区价使用昭币支付 ￥' + o.coin + ' 完成开课，用户已生成课程订单', 'ok'); }
      state.adminModal = null; render(); break;
    }
    case 'mo-cancel-confirm': {
      const o = DB.orders.find(x => x.id === id);
      if (o) { o.status = 'cancelled'; toast('订单已取消，小程序端状态同步为「已取消」', 'ok'); }
      state.adminModal = null; render(); break;
    }
    case 'mo-delete-confirm': {
      const i = DB.orders.findIndex(x => x.id === id);
      if (i >= 0) { DB.orders.splice(i, 1); toast('订单已删除', 'ok'); }
      state.adminModal = null; render(); break;
    }

    /* ---- 活动线索 ---- */
    case 'lead-search': st.q = clone(st.f); render(); break;
    case 'lead-reset': st.f = emptyLeadF(); st.q = emptyLeadF(); render(); break;
    case 'lead-export': {
      const list = filterLeadRows(st.q, isBranch);
      toast('已导出 ' + list.length + ' 条' + (isBranch ? '分校活动线索' : '活动线索') + '（按当前筛选条件）', 'ok');
      break;
    }
    /* ---- 商品列表 / 推广二维码 ---- */
    case 'product-demo': toast('按照线上原有逻辑执行'); break;
    case 'product-search': state.productQ = clone(state.productF); render(); break;
    case 'product-reset': state.productF = { kw: '', project: '', major: '', type: '' }; state.productQ = clone(state.productF); render(); break;
    case 'pqr-open': state.qrProductId = id; render(); break;
    case 'pqr-close': state.qrProductId = null; render(); break;
    case 'pqr-mask': if (e.target === el) { state.qrProductId = null; render(); } break;
    case 'pqr-dl': {
      const p = DB.products.find(x => x.id === id); if (!p) break;
      const cap = el.dataset.campus + '-' + p.major + '-' + p.name;
      downloadUrl('assets/img/qr-plain.png', cap + '.png');
      toast('已下载：' + cap + '.png', 'ok');
      break;
    }
    case 'pqr-dl-all': {
      const p = DB.products.find(x => x.id === id); if (!p) break;
      toast('正在打包 ' + DB.qrCampuses.length + ' 个校区的二维码…');
      setTimeout(() => toast('已下载压缩包：' + p.name + '-推广二维码.zip（' + DB.qrCampuses.length + ' 个文件，文件名按二维码底部名称）', 'ok'), 800);
      break;
    }

    /* ---- 分享裂变 ---- */
    case 'fl-search': state.flQ = { name: (state.flF.name || '').trim(), status: state.flF.status }; render(); break;
    case 'fl-open-add': state.flAdd = { type: '', name: '' }; go('w-fenlie-add'); break;
    case 'fl-users':
      state.flUsersActivity = el.dataset.name || '2026年主治医师节活动';
      state.flUsersF = emptyFlUsersF(); state.flUsersQ = emptyFlUsersF();
      go('w-fenlie-users'); break;
    case 'fl-edit': toast('沿用现有「编辑分享裂变」功能（演示原型未展开）'); break;
    case 'fl-toggle': {
      const a = DB.activities.find(x => x.id === id); if (!a) break;
      a.status = a.status === '启用' ? '禁用' : '启用';
      toast('已' + a.status + '活动：' + a.name, 'ok'); render(); break;
    }
    case 'fl-add-mask': if (e.target === el) { state.flAdd = { type: '', name: '' }; go('w-fenlie'); } break;
    case 'fl-add-cancel': state.flAdd = { type: '', name: '' }; go('w-fenlie'); break;
    case 'fl-add-ok': {
      const t = state.flAdd.type, n = (state.flAdd.name || '').trim();
      if (!t) { toast('请选择活动类型', 'warn'); break; }
      if (!n) { toast('请输入活动名称', 'warn'); break; }
      const newId = String(Math.max.apply(null, DB.activities.map(a => parseInt(a.id, 10))) + 1);
      DB.activities.unshift({ id: newId, name: n, type: t, period: nowStr() + '-2027-12-31 23:59:59', status: '启用', creator: '当前用户', created: nowStr(), editor: '当前用户', modified: nowStr() });
      state.flAdd = { type: '', name: '' };
      go('w-fenlie');
      setTimeout(() => toast('新增成功：' + n + '（' + t + '）', 'ok'), 60);
      break;
    }
    case 'fl-back': go('w-fenlie'); break;
    case 'fl-users-search': state.flUsersQ = clone(state.flUsersF); render(); break;
    case 'fl-users-reset': state.flUsersF = emptyFlUsersF(); state.flUsersQ = emptyFlUsersF(); render(); break;
    case 'fl-users-export': toast('已按列表表头导出活动用户明细（' + flUsersList().length + ' 条）', 'ok'); break;

    case 'plan-scroll': { const t = document.getElementById(el.dataset.target); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); break; }
    default: break;
  }
}

/* ---------------- 事件：输入 / 选择 / 日期 ---------------- */
function onInput(e) {
  const el = e.target.closest('[data-model]');
  if (!el) return;
  setPath(state, el.dataset.model, el.value);
  if (el.dataset.counter) {
    const c = document.getElementById(el.dataset.counter);
    if (c) c.textContent = el.value.length + '/20';
  }
  /* 商家信息 · 充值单：金额自动换算大写 / 备注字数 */
  if (el.dataset.model === 'miRec.amount') {
    const up = rmbUpper(el.value);
    state.miRec.upper = up;
    const u = document.querySelector('[data-model="miRec.upper"]');
    if (u) u.value = up;
  }
  if (el.dataset.model === 'miRec.remark') {
    const c = document.getElementById('mi-rec-count');
    if (c) c.textContent = el.value.length + ' / 100';
  }
}
function onChange(e) {
  const el = e.target.closest('[data-change]');
  if (!el) return;
  const key = el.dataset.change;
  if (key === 'flAdd.type') { state.flAdd.type = el.value; return; }
  if (key === 'mi.qrCampus') { state.mi.qrCampus = el.value; render(); return; }
  setPath(state, key, el.value);
}
function onFocusIn(e) {
  const el = e.target.closest('[data-date]');
  if (el && el.type === 'text') { el.type = 'date'; }
}
function onFocusOut(e) {
  const el = e.target.closest('[data-date]');
  if (el && el.type === 'date' && !el.value) { el.type = 'text'; }
}
function onKeyDown(e) {
  if (e.key !== 'Enter') return;
  const el = e.target.closest('[data-enter]');
  if (el) {
    e.preventDefault();
    const btn = document.querySelector('[data-action="' + el.dataset.enter + '"]' + (el.dataset.branch !== undefined && el.dataset.branch !== '' ? '[data-branch="' + el.dataset.branch + '"]' : ''));
    if (btn) btn.click();
  }
}
function onMouseDown(e) {
  // 点击 details.more-dd 外部时自动收起
  document.querySelectorAll('details.more-dd[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); });
}
function onMoreClick(e) {
  const sum = e.target.closest('details.more-dd > summary');
  if (!sum) return;
  const d = sum.parentElement;
  document.querySelectorAll('details.more-dd[open]').forEach(x => { if (x !== d) x.removeAttribute('open'); });
}

/* ---------------- 启动 ---------------- */
function boot() {
  NAV_GROUPS.forEach(g => g.items.forEach(id => { if (SCREEN_META[id] && SCREEN_META[id].kind !== 'overview') SCREEN_ORDER.push(id); }));
  state.route = parseHash();
  if (location.hash.replace(/^#\/?/, '') !== state.route) history.replaceState(null, '', '#/' + state.route);
  onRouteChange();
  render();
  const t = sessionStorage.getItem('proto_toast');
  if (t) { sessionStorage.removeItem('proto_toast'); setTimeout(() => toast(t, 'ok'), 200); }
}
document.addEventListener('click', onClick);
document.addEventListener('input', onInput);
document.addEventListener('change', onChange);
document.addEventListener('focusin', onFocusIn);
document.addEventListener('focusout', onFocusOut);
document.addEventListener('keydown', onKeyDown);
document.addEventListener('mousedown', onMouseDown);
document.addEventListener('click', onMoreClick, true);
window.addEventListener('hashchange', function () { onRouteChange(); render(); window.scrollTo(0, 0); });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
