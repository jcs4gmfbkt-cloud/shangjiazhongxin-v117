/* ==========================================================================
   商家通小程序（移动端 390×844）· Aurora Mini 设计系统
   11 屏：商城 / 商城·分享选校区 / 分享到微信 / 商品详情 / 确认订单 / 提交成功 /
          订单 / 立即支付（购买商品）/ 订单详情 / 分享订单详情 / 待支付短信
   仅调整布局与视觉；所有字段与交互（data-action / data-model / data-change）保持不变。
   ========================================================================== */

const SVG_SIG = '<svg viewBox="0 0 18 12" width="18" height="12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>';
const SVG_WIFI = '<svg viewBox="0 0 16 12" width="16" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0"/><path d="M4.2 7a6 6 0 0 1 7.6 0"/><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg>';
const SVG_BATT = '<svg viewBox="0 0 27 12" width="26" height="12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" opacity=".38"/><rect x="2" y="2" width="17" height="8" rx="1.8" fill="currentColor"/><path d="M24.2 4v4c1.2-.3 1.8-1 1.8-2s-.6-1.7-1.8-2z" fill="currentColor" opacity=".45"/></svg>';

function mStatus(time, opt) {
  opt = opt || {};
  const right = opt.charge
    ? '<span class="sic">' + SVG_SIG + '<span class="batt green">' + esc(opt.charge) + '</span></span>'
    : '<span class="sic">' + SVG_SIG + SVG_WIFI + SVG_BATT + '</span>';
  return '<div class="m-status' + (opt.light ? ' light' : '') + '"' + (opt.style ? ' style="' + opt.style + '"' : '') + '><span>' + esc(time) + '</span>' + right + '</div>';
}
function mCapsule() {
  return '<span class="m-capsule" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="vline"></span><span class="ring"></span></span>';
}
function mNav(title, backRoute, opt) {
  opt = opt || {};
  return '<div class="m-nav' + (opt.bordered ? ' bordered' : '') + '"' + (opt.style ? ' style="' + opt.style + '"' : '') + '>' +
    (backRoute ? '<button class="m-back" data-action="go" data-route="' + backRoute + '" aria-label="返回">' + icon('chevL') + '</button>' : '') +
    '<span>' + esc(title) + '</span>' + mCapsule() + '</div>';
}
function mTabbar(active) {
  return '<div class="m-tabbar">' +
    '<button class="' + (active === 'mall' ? 'on' : '') + '" data-action="go" data-route="m-mall">' + icon('bag') + '<span>商城</span></button>' +
    '<button class="' + (active === 'orders' ? 'on' : '') + '" data-action="go" data-route="m-orders">' + icon('order') + '<span>订单</span></button>' +
    '</div>';
}

/* ==========================================================================
   商家端 · 商城（商品列表）—— 与用户端商城共用同一份商品数据（按 专业 × 商品类型 筛选）
   ========================================================================== */
function mallCardHtml(p) {
  /* 购买 / 点击商品卡片：不跳转本原型页面，仅提示「按照线上原有逻辑执行」；分享走新流程 */
  const tcls = p.type === '课程' ? 'c' : p.type === '题库' ? 'q' : 'b';
  return '<div class="mp-card">' +
    '<div class="mp-card-img" data-action="mall-buy"><img src="' + p.img + '" alt="' + esc(p.name) + '"></div>' +
    '<div class="mp-card-body">' +
      '<div class="mp-tags"><span class="ptag mall-type t-' + tcls + '">' + esc(p.type) + '</span><span class="ptag gray">' + esc(p.tag) + '</span><span class="ptag gray">ID:' + p.id + '</span></div>' +
      '<div class="mp-title" data-action="mall-buy">' + esc(p.name) + '</div>' +
      '<div class="mp-bottom">' +
        '<div class="mp-price"><small>￥</small><b>' + p.price + '</b></div>' +
        '<div class="mp-btns">' +
          '<button class="mp-btn ghost" data-action="mall-share" data-id="' + p.id + '">' + icon('share') + '分享</button>' +
          '<button class="mp-btn pri" data-action="mall-buy">购买</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
}
function mallShareModalHtml() {
  const opts = DB.shareCampuses.map(c => '<option' + (c === state.mall.shareCampus ? ' selected' : '') + '>' + c + '</option>').join('');
  return '<div class="m-mask" data-action="mall-share-mask">' +
    '<div class="m-dialog ss-sheet">' +
      '<div class="ss-head">' +
        '<span class="ss-ic">' + icon('share') + '</span>' +
        '<div class="ss-tt"><b>分享</b><span>根据选择校区生成对应的校区订单</span></div>' +
        '<button class="sd-x2" data-action="mall-share-close" aria-label="关闭">' + icon('close') + '</button>' +
      '</div>' +
      '<div class="ss-field"><label>选择校区</label>' +
        '<div class="ss-select"><span class="pin">' + icon('pin') + '</span><select data-change="mall.shareCampus">' + opts + '</select></div>' +
      '</div>' +
      '<div class="ss-acts"><button class="m-btn light" data-action="mall-share-close">取消</button><button class="m-btn blue" data-action="mall-share-confirm">确认</button></div>' +
    '</div>' +
  '</div>';
}
SCREENS['m-mall'] = function () { return mallHtml(); };
SCREENS['m-mall-share'] = function () { return mallHtml(); };
function mallHtml() {
  const q = (state.mall.query || '').trim();
  const major = SHOP_MAJORS.indexOf(state.mall.major) >= 0 ? state.mall.major : SHOP_MAJORS[0];
  const cat = SHOP_TYPES.indexOf(state.mall.cat) >= 0 ? state.mall.cat : SHOP_TYPES[0];
  const inMajor = SHOP_PRODUCTS.filter(p => p.majors.indexOf(major) >= 0);
  const list = inMajor.filter(p => p.type === cat && (!q || p.name.indexOf(q) >= 0 || String(p.id).indexOf(q) >= 0 || p.tag.indexOf(q) >= 0 || p.type.indexOf(q) >= 0));
  const counts = {};
  SHOP_TYPES.forEach(t => { counts[t] = inMajor.filter(p => p.type === t).length; });
  const tabs = SHOP_TYPES.map(t => '<button class="sh-tab' + (t === cat ? ' on' : '') + '" data-action="mall-cat" data-cat="' + t + '"><span>' + t + '</span><em>' + counts[t] + '</em></button>').join('');
  const cards = list.length
    ? '<div class="mall2-sec"><h3>精选商品 · ' + esc(cat) + '</h3><span>共 ' + list.length + ' 件在售</span></div>' + list.map(mallCardHtml).join('')
    : '<div class="mall-empty"><b>该专业下暂无' + esc(cat) + '商品</b>换个关键词，或切换专业 / 商品类型看看</div>';
  return '<div class="m-screen mall2">' +
    mStatus('12:00') +
    '<div class="mall2-head">' +
      '<div class="mall2-nav"><button class="m-back" data-action="go" data-route="m-mall" aria-label="返回">' + icon('chevL') + '</button><span>商品列表</span>' + mCapsule() + '</div>' +
      '<div class="mall2-shop"><span class="shic">' + icon('bag') + '</span><span>CN0133-线上测试商家-边丹丹</span></div>' +
      '<div class="mall2-search">' +
        '<div class="mall2-search-box"><span class="sic">' + icon('search') + '</span><input id="mall-q" data-model="mall.q" value="' + esc(state.mall.q) + '" placeholder="搜索商品名称 / ID / 类型" data-enter="mall-search"><button class="mall2-search-btn" data-action="mall-search">搜索</button></div>' +
        '<button class="mall2-filter" data-action="mall-filter">' + icon('filter') + '筛选</button>' +
      '</div>' +
      '<div class="mall2-majorbar"><button class="sh-major-btn" data-action="mall-major-open" aria-label="切换专业"><b>' + esc(major) + '</b>' + icon('chevD') + '</button></div>' +
    '</div>' +
    '<div class="sh-tabs" role="tablist">' + tabs + '</div>' +
    '<div class="m-scroll mall2-list">' + cards + '</div>' +
    mTabbar('mall') +
    (state.mall.shareOpen ? mallShareModalHtml() : '') +
    (state.mall.majorOpen ? majorSheetHtml('mall', major) : '') +
  '</div>';
}

/* ==========================================================================
   选择分享好友（微信「选择聊天」）→ 分享到好友会话
   选校区后先选择好友（代表把该商品分享给好友列表里的某个用户），发送后进入与该好友的会话
   ========================================================================== */
const WX_FRIENDS = [
  { name: '张医生', color: '#4C7CF3' },
  { name: '李娜', color: '#F5A524' },
  { name: '王老师', color: '#13B981' },
  { name: '陈晨', color: '#7B61FF' },
  { name: '昭昭-刘老师', color: '#FF4B3E' }
];
SCREENS['m-share-friend'] = function () {
  const sel = state.mall.shareFriend || '';
  const campus = state.mall.shareCampus || '保定';
  const rows = WX_FRIENDS.map(f => {
    const on = sel === f.name;
    return '<button class="fp-row' + (on ? ' on' : '') + '" data-action="fp-pick" data-name="' + esc(f.name) + '">' +
      '<span class="ava" style="background:' + f.color + '">' + esc(f.name.slice(0, 1)) + '</span>' +
      '<span class="fp-name">' + esc(f.name) + '</span>' +
      '<span class="fp-chk">' + (on ? icon('check') : '<i></i>') + '<em>' + (on ? '已选' : '选择') + '</em></span>' +
    '</button>';
  }).join('');
  return '<div class="m-screen fp2">' +
    mStatus('14:07', { charge: '30⚡' }) +
    '<div class="fp-top"><button class="fp-cancel" data-action="go" data-route="m-mall-share">取消</button><b>选择聊天</b><span class="fp-bal"></span></div>' +
    '<div class="fp-tipbar">' + icon('pin') + '<span class="t">已选校区：</span><b>' + esc(campus) + '</b><span class="d">·</span><span class="t">选择要分享的好友，发送商品卡片</span></div>' +
    '<div class="fp-search"><span class="sic">' + icon('search') + '</span><span>搜索</span></div>' +
    '<div class="m-scroll fp-list">' +
      '<div class="fp-sec">最近聊天</div>' + rows +
    '</div>' +
    '<div class="fp-bar">' +
      '<div class="fp-sel">' + (sel ? '已选择：<b>' + esc(sel) + '</b>' : '请选择要分享给哪位好友') + '</div>' +
      '<button class="fp-send' + (sel ? '' : ' off') + '" data-action="fp-send">发送</button>' +
    '</div>' +
  '</div>';
};
SCREENS['m-wechat-share'] = function () {
  const friend = state.mall.shareFriend || '张医生';
  const campus = state.mall.shareCampus || '保定';
  const fav = WX_FRIENDS.filter(f => f.name === friend)[0] || WX_FRIENDS[0];
  return '<div class="m-screen wx-screen">' +
    mStatus('14:07', { charge: '30⚡' }) +
    '<div class="m-nav wx-nav" style="background:#ededed;border-bottom:1px solid #e0e0e0">' +
      '<button class="m-back" data-action="go" data-route="m-share-friend" aria-label="返回">' + icon('chevL') + '</button>' +
      '<span>' + esc(friend) + '</span><span class="wx-more">···</span>' +
    '</div>' +
    '<div class="m-scroll wx-body">' +
      '<div class="wx-time">14:07</div>' +
      '<div class="wx-me"><span class="ava">我</span></div>' +
      '<div style="display:flex;align-items:flex-start">' +
        '<div class="wx-card" data-action="go" data-route="m-goods" title="点击打开商品详情">' +
          '<div class="wx-card-top"><span class="wx-logo">昭</span>昭昭医考</div>' +
          '<div class="wx-card-title">2026年全程精讲班</div>' +
          '<img class="wx-card-poster" src="assets/img/poster-2027-quancheng.jpg" alt="">' +
          '<div class="wx-card-foot">' + icon('spark') + '小程序</div>' +
        '</div>' +
        '<span class="ava" style="width:34px;height:34px;border-radius:5px;background:' + fav.color + ';display:grid;place-items:center;color:#fff;font-size:13px;font-weight:700;flex-shrink:0">' + esc(friend.slice(0, 1)) + '</span>' +
      '</div>' +
      '<div class="wx-tip">已分享给好友「' + esc(friend) + '」 · 已选择校区：' + esc(campus) + '<br>点击卡片可预览好友打开后的商品详情</div>' +
    '</div>' +
    '<div class="wx-inputbar"><span class="icbtn">' + icon('voice') + '</span><div class="box"><span></span>' + icon('mic') + '</div><span class="icbtn">' + icon('smile') + '</span><span class="icbtn">' + icon('plus') + '</span></div>' +
    '<div class="wx-home"><i></i></div>' +
  '</div>';
};

/* ==========================================================================
   商品详情（分享落地页）+ 授权弹层 + 提交成功二维码弹层
   ========================================================================== */
function qrTipModalHtml() {
  return '<div class="m-mask">' +
    '<div class="qr2">' +
      '<button class="qr2-x" data-action="qr-close" aria-label="关闭">' + icon('close') + '</button>' +
      '<div class="qr2-badge">' + icon('check') + '</div>' +
      '<h4>订单已提交成功</h4>' +
      '<p class="qr2-msg">您好，订单已提交成功，请联系开课老师！</p>' +
      '<div class="qr2-box"><img src="assets/img/qr-plain.png" alt="昭昭医考APP二维码"><div class="qr2-cap">线上测试校区-边边</div></div>' +
      '<p class="qr2-tip">保存二维码下载[昭昭医考]APP学习</p>' +
      '<button class="qr2-save" data-action="qr-save">保存</button>' +
    '</div>' +
  '</div>';
}
function authSheetHtml() {
  return '<div class="m-mask bottom">' +
    '<div class="auth2">' +
      '<span class="grab"></span>' +
      '<div class="auth2-ic">' + icon('phone') + '</div>' +
      '<h4>授权手机号登录</h4>' +
      '<p>昭昭医考 申请获取你的微信绑定手机号，用于登录、注册及订单 / 学习服务通知</p>' +
      '<div class="auth2-phone"><span class="ic">' + icon('phone') + '</span><b>131 3164 2031</b><em>微信绑定号码</em></div>' +
      '<div class="auth2-acts"><button class="m-btn light" data-action="auth-refuse">拒绝</button><button class="m-btn blue" data-action="auth-allow">允许</button></div>' +
    '</div>' +
  '</div>';
}
function newOrderId(prefix) {
  const d = new Date();
  return 'B' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) + (prefix || '');
}
/* 商品详情提交订单 → 生成待支付订单（只生成一次） */
function ensureGoodsOrder() {
  if (state.auth.goodsOrderId && DB.orders.some(o => o.id === state.auth.goodsOrderId)) return state.auth.goodsOrderId;
  const id = newOrderId('01');
  DB.orders.unshift({
    id: id, status: 'pending', title: '2026昭师进阶班（技能免考）', poster: 'assets/img/poster-jinjie.jpg', phone: '13131642031',
    amount: 8330, coin: 2666, campusPrice: 2666, discount: 5664, discountLabel: '5664.00', createdAt: nowStr(), paidAt: '',
    campus: '线上测试校区-边边', source: '小程序分享 · 商品详情', productId: 3033
  });
  state.auth.goodsOrderId = id;
  return id;
}
/* 确认订单提交订单 → 生成待支付订单（只生成一次） */
function ensureConfirmOrder() {
  if (state.auth.confirmOrderId && DB.orders.some(o => o.id === state.auth.confirmOrderId)) return state.auth.confirmOrderId;
  const id = newOrderId('02');
  DB.orders.unshift({
    id: id, status: 'pending', title: '2026二试精讲班', poster: 'assets/img/poster-2026-jingjiang.jpg', phone: '13131642031',
    amount: 1599, coin: 1180, campusPrice: 1180, discount: 419, discountLabel: '419.00', createdAt: nowStr(), paidAt: '',
    campus: '线上测试校区-边边', source: '小程序分享 · 确认订单', productId: 3033
  });
  state.auth.confirmOrderId = id;
  return id;
}
SCREENS['m-goods'] = function () {
  return '<div class="m-screen gd2">' +
    '<div class="m-scroll">' +
      '<div class="gd2-hero" style="background-image:url(assets/img/goods-hero.jpg)">' +
        '<button class="m-back gd2-back" data-action="go" data-route="m-shop" aria-label="返回（进入当前商家商城）">' + icon('chevL') + '</button>' +
      '</div>' +
      '<div class="gd2-sheet">' +
        '<div class="gd2-price-row"><div class="gd2-price"><span>¥</span><b>8330</b></div><div class="gd2-sold">2755名同学已报名</div></div>' +
        '<h2 class="gd2-title">2026昭师进阶班（技能免考）</h2>' +
        '<p class="gd2-sub">线上线下精准辅导，激发学习潜能！</p>' +
        '<div class="gd2-card">' +
          '<div class="gd2-row"><label>有效期</label><span>2026年11月30日</span></div>' +
          '<div class="gd2-row"><label>课时</label><span>约700课时<i>|</i>已更新846课时</span></div>' +
          '<div class="gd2-row"><label>讲师</label><span>昭昭讲师团队</span></div>' +
          '<div class="gd2-row"><label>资料</label><span><i class="gd2-dz">电子</i>2026密卷带刷课<br><i class="gd2-dz">电子</i>金题带刷小灶课</span></div>' +
        '</div>' +
        '<div class="gd2-tabs"><span class="on">详情</span><span>目录</span><span>题库</span><span>讲师</span><span>评论(0)</span></div>' +
        '<img class="gd2-banner" src="assets/img/detail-banner.png" alt="详情">' +
      '</div>' +
    '</div>' +
    '<div class="gd2-bar">' +
      '<button class="gd2-phone" data-action="gd-phone"><span class="ic">' + icon('phone') + '</span><span>咨询电话</span></button>' +
      '<button class="gd2-submit" data-action="gd-submit">提交订单</button>' +
    '</div>' +
    (state.auth.loginSheet ? authSheetHtml() : '') +
    (state.auth.qrOpen ? qrTipModalHtml() : '') +
  '</div>';
};

/* ==========================================================================
   用户端 · 扫码示例（模拟微信扫一扫 → 打开商品详情）
   ========================================================================== */
SCREENS['m-scan'] = function () {
  return '<div class="m-screen scan2">' +
    mStatus('14:05', { charge: '32⚡' }) +
    '<div class="scan2-nav"><button class="m-back" data-action="go" data-route="m-shop" aria-label="返回">' + icon('chevL') + '</button><span>扫一扫</span>' + mCapsule() + '</div>' +
    '<div class="m-scroll scan2-body">' +
      '<div class="scan2-view">' +
        '<div class="scan2-frame">' +
          '<span class="c c1"></span><span class="c c2"></span><span class="c c3"></span><span class="c c4"></span>' +
          '<button class="scan2-qr" data-action="scan-ok" aria-label="扫描二维码"><img src="assets/img/qr-plain.png" alt="商家推广二维码"></button>' +
          '<span class="scan2-line"></span>' +
        '</div>' +
        '<div class="scan2-cap">' + icon('qr') + '线上测试商家 · 边边线上测试校区 推广二维码</div>' +
      '</div>' +
      '<div class="scan2-hint">将二维码放入框内，即可自动扫描</div>' +
      '<div class="scan2-acts">' +
        '<button class="scan2-act ghost" data-action="scan-album">相册</button>' +
        '<button class="scan2-act pri" data-action="scan-ok">' + icon('qr') + '模拟扫码</button>' +
      '</div>' +
      '<div class="scan2-tip">' + icon('info') + '<div><b>扫码示例</b>：用户扫描商家 / 商品推广二维码 → 打开<b>商品详情页（分享落地页）</b>；在商品详情点击左上角「返回」→ 进入<b>当前商家的商城</b>，可按 课程 / 题库 / 图书 查看该商家在售商品。</div></div>' +
    '</div>' +
  '</div>';
};

/* ==========================================================================
   用户端 · 商家商城（从商品详情「返回」进入；顶部可切换专业，商品类型按 tab 分类）
   ========================================================================== */
const SHOP_TYPES = ['课程', '题库', '图书'];
const SHOP_MAJORS = ['临床执业医师', '临床助理医师', '中医执业/助理医师', '西医考研'];
const SHOP_PRODUCTS = [
  { id: 3033, type: '课程', name: '2026昭师进阶班（技能免考）', price: '8330', img: 'assets/img/poster-jinjie.jpg', tag: '临床执业医师', sold: '2755人已报名', hot: true, majors: ['临床执业医师', '临床助理医师'] },
  { id: 4721, type: '课程', name: '2026二试精讲班', price: '1599', img: 'assets/img/poster-2026-jingjiang.jpg', tag: '临床执业医师', sold: '1862人已报名', majors: ['临床执业医师', '临床助理医师'] },
  { id: 4723, type: '课程', name: '2026二试加强班', price: '3680', img: 'assets/img/poster-2026-jiaqiang.jpg', tag: '临床执业医师', sold: '1206人已报名', majors: ['临床执业医师', '临床助理医师'] },
  { id: 4435, type: '课程', name: '2027全程精讲班', price: '2350', img: 'assets/img/poster-2027-quancheng.jpg', tag: '临床执业医师', sold: '3140人已报名', majors: ['临床执业医师', '临床助理医师'] },
  { id: 4430, type: '课程', name: '2027中医全程精讲班', price: '2350', img: 'assets/img/poster-zhongyi.jpg', tag: '中医执业/助理医师', sold: '1260人已报名', majors: ['中医执业/助理医师'] },
  { id: 6011, type: '课程', name: '2027西医考研全程班', price: '2980', img: 'assets/img/poster-kaoyan.jpg', tag: '西医考研', sold: '980人已报名', majors: ['西医考研'] },
  { id: 5001, type: '题库', name: '2026二试刷题题库（临床执业医师）', price: '199', img: 'assets/img/poster-tiku.jpg', tag: '在线题库', sold: '5320人在刷', majors: ['临床执业医师', '临床助理医师'] },
  { id: 5002, type: '题库', name: '昭昭医考 · 机考模拟题库', price: '99', img: 'assets/img/poster-tiku.jpg', tag: '仿真模考', sold: '2140人在刷', majors: ['临床执业医师', '临床助理医师', '中医执业/助理医师', '西医考研'] },
  { id: 5011, type: '题库', name: '中医执业及助理 · 刷题题库', price: '169', img: 'assets/img/poster-tiku-zy.jpg', tag: '在线题库', sold: '760人在刷', majors: ['中医执业/助理医师'] },
  { id: 5021, type: '题库', name: '西医考研 · 西综刷题题库', price: '169', img: 'assets/img/poster-tiku-ky.jpg', tag: '在线题库', sold: '640人在刷', majors: ['西医考研'] },
  { id: 4719, type: '图书', name: '中医执业及助理《笔试高频考点》', price: '29.9', img: 'assets/img/poster-book.jpg', tag: '纸质图书', sold: '860人已购', majors: ['中医执业/助理医师'] },
  { id: 4720, type: '图书', name: '临床执业医师《笔试高频考点》', price: '39.9', img: 'assets/img/poster-book2.jpg', tag: '纸质图书', sold: '1203人已购', majors: ['临床执业医师', '临床助理医师'] },
  { id: 4722, type: '图书', name: '西医考研《西综高频考点》', price: '49.9', img: 'assets/img/poster-book3.jpg', tag: '纸质图书', sold: '520人已购', majors: ['西医考研'] }
];
/* 切换专业弹层（prefix = shop 用户端商城 / mall 商家端商城；默认临床执业医师） */
function majorSheetHtml(prefix, cur) {
  cur = cur || SHOP_MAJORS[0];
  return '<div class="m-mask bottom" data-action="' + prefix + '-major-mask">' +
    '<div class="mj-sheet">' +
      '<span class="grab"></span>' +
      '<div class="mj-head"><div><b>切换专业</b><span>选择专业后查看对应的在售商品，默认临床执业医师</span></div><button class="sd-x2" data-action="' + prefix + '-major-close" aria-label="关闭">' + icon('close') + '</button></div>' +
      '<div class="mj-list">' + SHOP_MAJORS.map(m => '<button class="mj-row' + (m === cur ? ' on' : '') + '" data-action="' + prefix + '-major-pick" data-name="' + esc(m) + '"><span class="mj-name">' + esc(m) + '</span>' + (m === cur ? icon('check') : '') + '</button>').join('') + '</div>' +
      '<div class="mj-foot">点击即可切换专业 · 当前：' + esc(cur) + '</div>' +
    '</div>' +
  '</div>';
}
SCREENS['m-shop'] = function () {
  const st = state.shop || { cat: '课程', major: SHOP_MAJORS[0], majorOpen: false, q: '', query: '' };
  const major = SHOP_MAJORS.indexOf(st.major) >= 0 ? st.major : SHOP_MAJORS[0];
  const cat = SHOP_TYPES.indexOf(st.cat) >= 0 ? st.cat : '课程';
  const kw = (st.query || '').trim();
  const inMajor = SHOP_PRODUCTS.filter(p => p.majors.indexOf(major) >= 0);
  const inCat = inMajor.filter(p => p.type === cat);
  const list = inCat.filter(p => !kw || p.name.indexOf(kw) >= 0 || p.tag.indexOf(kw) >= 0 || p.type.indexOf(kw) >= 0);
  const counts = {};
  SHOP_TYPES.forEach(t => { counts[t] = inMajor.filter(p => p.type === t).length; });
  /* 商品类型使用 tab 切换样式：不显示「全部」，直接按 课程 / 题库 / 图书 分 tab */
  const cats = SHOP_TYPES.map(t => '<button class="sh-tab' + (t === cat ? ' on' : '') + '" data-action="shop-cat" data-cat="' + t + '"><span>' + t + '</span><em>' + counts[t] + '</em></button>').join('');
  const cards = list.map(p => {
    const tcls = p.type === '课程' ? 'c' : p.type === '题库' ? 'q' : 'b';
    return '<button class="sh-card" data-action="shop-open" data-id="' + p.id + '">' +
      '<span class="sh-cover"><img src="' + p.img + '" alt="' + esc(p.name) + '"><i class="sh-type t-' + tcls + '">' + esc(p.type) + '</i>' + (p.hot ? '<i class="sh-hot">热销</i>' : '') + '</span>' +
      '<span class="sh-body">' +
        '<b class="sh-name">' + esc(p.name) + '</b>' +
        '<span class="sh-tagline">' + esc(p.tag) + ' · ' + esc(p.sold) + '</span>' +
        '<span class="sh-foot"><span class="sh-price"><small>￥</small>' + p.price + '</span><span class="sh-go">查看</span></span>' +
      '</span>' +
    '</button>';
  }).join('');
  const listHtml = list.length
    ? '<div class="sh-grid">' + cards + '</div>'
    : '<div class="mall-empty"><b>该专业下暂无' + esc(cat) + '商品</b>换个关键词，或切换其他商品类型看看</div>';
  return '<div class="m-screen sh2">' +
    mStatus('14:06', { charge: '31⚡' }) +
    '<div class="sh-head">' +
      '<div class="sh-nav"><button class="m-back" data-action="go" data-route="m-goods" aria-label="返回商品详情">' + icon('chevL') + '</button><span>昭昭医考商城</span>' + mCapsule() + '</div>' +
      '<div class="sh-shop">' +
        '<span class="sh-logo">昭</span>' +
        '<div class="sh-shop-txt"><b>昭昭医考 · 官方自营</b><span>医护备考一站式：课程 · 题库 · 图书</span></div>' +
        '<span class="sh-trust">' + icon('check') + '正品保障</span>' +
      '</div>' +
      '<div class="sh-majorbar"><button class="sh-major-btn" data-action="shop-major-open" aria-label="切换专业"><b>' + esc(major) + '</b>' + icon('chevD') + '</button></div>' +
      '<div class="sh-search"><div class="sh-search-box"><span class="sic">' + icon('search') + '</span><input data-model="shop.q" value="' + esc(st.q || '') + '" placeholder="搜索商品名称 / 类型" data-enter="shop-search"><button class="sh-search-btn" data-action="shop-search">搜索</button></div></div>' +
    '</div>' +
    '<div class="sh-tabs" role="tablist">' + cats + '</div>' +
    '<div class="m-scroll sh-list">' +
      '<div class="sh-sec"><h3>' + esc(major) + ' · ' + esc(cat) + '</h3><span>共 ' + list.length + ' 件在售</span></div>' +
      listHtml +
      '<div class="sh-note">' + icon('info') + '商品价格与活动以页面展示为准 · 点击商品查看详情</div>' +
    '</div>' +
    (st.majorOpen ? majorSheetHtml('shop', major) : '') +
  '</div>';
};

/* ==========================================================================
   确认订单（等待付款）
   ========================================================================== */
function confirmOrderHtml() {
  return '<div class="m-screen cf2">' +
    '<div class="cf2-head">' +
      mStatus('15:10', { charge: '52⚡' }) +
      '<div class="cf2-nav"><button class="m-back" data-action="go" data-route="m-goods" aria-label="返回">' + icon('chevL') + '</button>' +
        '<div class="cf2-title">' + icon('clock') + '等待付款</div>' + mCapsule() + '</div>' +
      '<div class="cf2-timer"><span>29</span><i>:</i><span>55</span></div>' +
      '<div class="cf2-tip">请在30分钟内支付，否则取消订单</div>' +
    '</div>' +
    '<div class="m-scroll cf2-body">' +
      '<div class="cf2-card">' +
        '<div class="cf2-card-h"><span class="cf2-ic blue">' + icon('pin') + '</span><h4>收货地址</h4></div>' +
        '<div class="cf2-addr"><b>流</b><span>18819215181</span></div>' +
        '<p class="addr">新疆 克拉玛依市 独山子区 不是说个话撒</p>' +
      '</div>' +
      '<div class="cf2-card">' +
        '<div class="cf2-card-h"><span class="cf2-ic orange">' + icon('bag') + '</span><h4>课程信息</h4></div>' +
        '<div class="cf2-course"><img src="assets/img/poster-2026-jingjiang.jpg" alt=""><b>2026二试精讲班</b></div>' +
        '<div class="cf2-row"><span>数量</span><b>x1</b></div>' +
        '<div class="cf2-row"><span>商品金额</span><b class="red">¥1599</b></div>' +
      '</div>' +
    '</div>' +
    '<div class="cf2-bar">' +
      '<div class="cf2-total"><span>合计</span><small>¥</small><b>1599</b></div>' +
      '<button class="cf2-submit" data-action="confirm-submit">提交订单</button>' +
    '</div>' +
    (state.auth.qrOpen ? qrTipModalHtml() : '') +
  '</div>';
}
SCREENS['m-confirm'] = function () { return confirmOrderHtml(); };
SCREENS['m-success'] = function () {
  if (!state.auth.confirmOrderId) ensureConfirmOrder();
  return confirmOrderHtml();
};

/* ==========================================================================
   订单列表
   ========================================================================== */
const ORDER_STATUS = { pending: '待支付', done: '已完成', cancelled: '已取消' };
const ORDER_TABS = [['all', '全部'], ['pending', '待支付'], ['done', '已完成'], ['cancelled', '已取消']];
function orderCardHtml(o) {
  let btns = '';
  if (o.status === 'pending') {
    btns = '<button class="obtn gray" data-action="order-cancel" data-id="' + o.id + '">取消订单</button>' +
           '<button class="obtn pri" data-action="order-pay" data-id="' + o.id + '">立即支付</button>';
  } else if (o.status === 'cancelled') {
    btns = '<button class="obtn gray" data-action="order-delete" data-id="' + o.id + '">删除订单</button>';
  } else {
    btns = '<button class="obtn gold" data-action="order-share" data-id="' + o.id + '">分享订单</button>';
  }
  return '<div class="oc">' +
    '<div class="oc-top"><span class="oc-no">订单编号 ' + esc(o.id) + '</span><span class="oc-st ' + o.status + '">' + ORDER_STATUS[o.status] + '</span></div>' +
    '<div class="oc-main">' +
      '<div class="oc-media">' +
        '<img src="' + o.poster + '" alt="" data-action="order-detail" data-id="' + o.id + '" style="cursor:pointer">' +
        '<div class="oc-tags"><span class="ptag">临床·临床执业医师</span><span class="ptag gray">ID:3033</span></div>' +
      '</div>' +
      '<div class="oc-info">' +
        '<div class="oc-title" data-action="order-detail" data-id="' + o.id + '" style="cursor:pointer">' + (o.status === 'pending' ? icon('flame', 'fire') : '') + esc(o.title) + '</div>' +
        '<div class="oc-meta"><span>购买手机号</span><b>' + esc(o.phone) + '</b></div>' +
        '<div class="oc-meta"><span>订单金额</span><b>￥' + o.amount + '</b></div>' +
        '<div class="oc-meta"><span>下单时间</span><b>' + esc(o.createdAt) + '</b></div>' +
        '<div class="oc-meta"><span>支付时间</span><b>' + esc(o.paidAt || '-') + '</b></div>' +
      '</div>' +
    '</div>' +
    '<div class="oc-foot"><div class="oc-coin"><span>昭币总计</span><b>￥' + o.coin + '</b></div><div class="oc-acts">' + btns + '</div></div>' +
  '</div>';
}
function phoneConfirmHtml(m) {
  const cancel = m.type === 'cancel', del = m.type === 'delete', pay = m.type === 'payConfirm';
  let title = cancel ? '取消订单' : del ? '删除订单' : '确认支付';
  let text = cancel ? '确定取消该订单吗？取消后订单将无法恢复。' : del ? '确定删除该订单吗？删除后不可恢复。' : '确认使用昭币支付该订单吗？';
  let ok = cancel ? '确定取消' : del ? '确定删除' : '确认支付';
  let action = cancel ? 'order-cancel-confirm' : del ? 'order-delete-confirm' : 'pay-confirm';
  let extra = '';
  if (pay) {
    const o = DB.orders.find(x => x.id === m.id);
    if (o) extra = '<div class="pm-sum">' +
      '<div class="kv"><span class="k">商品</span><span class="v">' + esc(o.title) + '</span></div>' +
      '<div class="kv"><span class="k">订单编号</span><span class="v mono" style="font-weight:500;font-size:11.5px">' + esc(o.id) + '</span></div>' +
      '<div class="kv"><span class="k">支付方式</span><span class="v">昭币支付</span></div>' +
      '<div class="kv"><span class="k">支付金额</span><span class="v red">￥' + o.campusPrice + '</span></div>' +
    '</div>';
  }
  const ic = pay ? '<div class="pm-ic pay">' + icon('wallet') + '</div>' : '<div class="pm-ic cancel">' + icon('warn') + '</div>';
  return '<div class="m-mask"><div class="pm">' + ic +
    '<b class="pm-title">' + title + '</b>' + extra +
    '<p class="pm-text">' + text + '</p>' +
    '<div class="pm-acts"><button class="m-btn light" data-action="phone-modal-close">' + (pay ? '取消' : '再想想') + '</button>' +
    '<button class="m-btn ' + (del ? 'danger' : 'blue') + '" data-action="' + action + '" data-id="' + m.id + '">' + ok + '</button></div>' +
  '</div></div>';
}
function phoneModalHtml() {
  return state.phoneModal ? phoneConfirmHtml(state.phoneModal) : '';
}
SCREENS['m-orders'] = function () {
  const tab = state.orderTab || 'all';
  const list = DB.orders.filter(o => tab === 'all' || o.status === tab);
  const tabs = ORDER_TABS.map(t => '<button class="' + (t[0] === tab ? 'on' : '') + '" data-action="order-tab" data-tab="' + t[0] + '">' + t[1] + '</button>').join('');
  const body = list.length ? list.map(orderCardHtml).join('') : '<div class="ord-empty">' + icon('order') + '暂无相关订单</div>';
  return '<div class="m-screen orders2">' +
    mStatus('12:00') +
    mNav('所有订单', 'm-mall') +
    '<div class="otabs"><div class="otabs-in">' + tabs + '</div></div>' +
    '<div class="m-scroll orders2-body">' + body + '</div>' +
    mTabbar('orders') +
    phoneModalHtml() +
  '</div>';
};

/* ==========================================================================
   立即支付（购买商品）
   ========================================================================== */
SCREENS['m-pay'] = function () {
  const o = DB.orders.find(x => x.id === state.payOrderId) || DB.orders.find(x => x.status === 'pending') || DB.orders[0];
  if (!o) return '<div class="m-screen pay2"><div class="ord-empty">暂无可支付订单</div></div>';
  return '<div class="m-screen pay2">' +
    '<div class="pay2-top">' + mStatus('14:01', { charge: '28' }) + mNav('购买商品', 'm-orders') + '</div>' +
    '<div class="m-scroll pay2-body">' +
      '<div class="pay2-prod">' +
        '<img src="' + o.poster + '" alt="">' +
        '<div class="pay2-prod-info">' +
          '<div class="mp-tags"><span class="ptag">临床·临床执业医师</span><span class="ptag gray">ID:3033</span></div>' +
          '<b>' + esc(o.title) + '</b>' +
          '<div class="pay2-prod-price"><small>¥</small><strong>' + o.amount + '</strong></div>' +
        '</div>' +
      '</div>' +
      '<div class="pay2-card">' +
        '<h4>订购信息</h4>' +
        '<div class="pf"><label><i>*</i>手机号</label><span class="val">' + esc(o.phone) + '</span></div>' +
        '<div class="pf"><label><i>*</i>归属校区</label><button class="pick" data-action="pay-campus-info"><span>' + esc(o.campus) + '</span>' + icon('chevR') + '</button></div>' +
        '<div class="pf"><label>姓名</label><input data-model="payForm.name" value="' + esc(state.payForm.name) + '" placeholder="请输入姓名（选填）" maxlength="20"></div>' +
        '<div class="pf"><label>备注</label><input data-model="payForm.remark" value="' + esc(state.payForm.remark) + '" placeholder="请输入备注" maxlength="50"></div>' +
      '</div>' +
      '<div class="pay2-card">' +
        '<h4>价格信息</h4>' +
        '<div class="pr"><label>校区价格</label><b>' + o.campusPrice + '</b></div>' +
        '<div class="pr"><label>数量</label><b>1</b></div>' +
        '<div class="pr"><label>运费</label><b>-</b></div>' +
        '<div class="pr"><label>优惠</label><b>' + esc(o.discountLabel || '0.00') + '</b></div>' +
        '<div class="pr total"><label>支付</label><b>' + o.campusPrice + '</b></div>' +
      '</div>' +
      '<p class="pay2-tip">数据来源：按用户提交订单时所填信息回显（手机号、归属校区只读）；姓名非必填。用户端按原价下单，商家按校区价支付开课，支付成功后用户生成课程订单进行学习。</p>' +
    '</div>' +
    '<div class="pay2-bar">' +
      '<div class="pay2-coin"><span>昭币</span><small>¥</small><b>' + o.campusPrice + '</b></div>' +
      '<button class="pay2-buy" data-action="pay-click">购买</button>' +
    '</div>' +
    phoneModalHtml() +
  '</div>';
};

/* ==========================================================================
   订单详情 / 分享订单详情
   ========================================================================== */
const ORDER_ADDRESS = { name: '梅三娘', phone: '18208878888', addr: '云南省昆明市五华区东风东路36号蚂蚁雄兵有限公司' };
function odHeroHtml(o) {
  const cls = o.status === 'pending' ? 'pending' : o.status === 'cancelled' ? 'cancelled' : '';
  const stIcon = o.status === 'pending' ? icon('clock') : o.status === 'cancelled' ? icon('close') : icon('check');
  return '<div class="od2-hero ' + cls + '">' +
    '<span class="stic">' + stIcon + '</span>' +
    '<div class="htxt"><b>' + ORDER_STATUS[o.status] + '</b><span>订单编号：' + esc(o.id) + '</span></div>' +
  '</div>';
}
function odCourseCardHtml(o) {
  return '<div class="od2-card"><h3>课程信息</h3>' +
    '<div class="od2-course">' +
      '<img src="' + o.poster + '" alt="">' +
      '<div class="od2-course-info">' +
        '<div class="mp-tags"><span class="ptag">临床·临床执业医师</span><span class="ptag gray">ID:3033</span></div>' +
        '<b class="t">' + esc(o.title) + '</b>' +
        '<div class="od2-kv"><span>商品金额</span><b>￥4990</b></div>' +
        '<div class="od2-kv"><span>课程有效期</span><b>2026-8-30 23:59:59</b></div>' +
      '</div>' +
    '</div>' +
  '</div>';
}
function odAddrCardHtml() {
  return '<div class="od2-card"><h3>收货信息</h3>' +
    '<div class="od2-addr"><span class="aic">' + icon('pin') + '</span>' +
      '<div><div class="who">' + ORDER_ADDRESS.name + '<span>' + ORDER_ADDRESS.phone + '</span></div><div class="addr">' + ORDER_ADDRESS.addr + '</div></div>' +
    '</div>' +
  '</div>';
}
SCREENS['m-order-detail'] = function () {
  const o = DB.orders.find(x => x.id === state.detailOrderId) || DB.orders.find(x => x.status === 'done') || DB.orders[0];
  if (!o) return '<div class="m-screen"><div class="ord-empty">暂无订单</div></div>';
  return '<div class="m-screen od2">' +
    mStatus('12:00') +
    mNav('订单详情', 'm-orders') +
    '<div class="m-scroll od2-body">' +
      odHeroHtml(o) +
      '<div class="od2-card"><h3>订单信息</h3>' +
        '<div class="od2-kv"><span>订单编号</span><b class="mono">' + esc(o.id) + '</b></div>' +
        '<div class="od2-kv"><span>购买手机号</span><b>' + esc(o.phone) + '</b></div>' +
        '<div class="od2-kv"><span>下单时间</span><b>' + esc(o.createdAt) + '</b></div>' +
        '<div class="od2-kv"><span>支付时间</span><b>' + esc(o.paidAt || '-') + '</b></div>' +
        '<div class="od2-kv"><span>支付金额</span><b class="price">' + (o.paidAt ? '￥' + o.coin : '-') + '</b></div>' +
      '</div>' +
      odCourseCardHtml(o) +
      odAddrCardHtml() +
    '</div>' +
  '</div>';
};
SCREENS['m-share-detail'] = function () {
  const o = DB.orders.find(x => x.status === 'done') || DB.orders[0] || { id: 'B2608191355190368', status: 'done', phone: '13131642031', createdAt: '2026-8-24 16:27:46', paidAt: '2026-8-24 16:27:51', title: '2027全程精讲班', poster: 'assets/img/poster-2027-quancheng.jpg' };
  return '<div class="m-screen od2">' +
    mStatus('12:00') +
    mNav('订单详情', 'm-order-detail') +
    '<div class="m-scroll od2-body">' +
      odHeroHtml(o) +
      '<div class="od2-card"><h3>订单信息</h3>' +
        '<div class="od2-kv"><span>订单编号</span><b class="mono">' + esc(o.id) + '</b></div>' +
        '<div class="od2-kv"><span>购买手机号</span><b>13131642031</b></div>' +
        '<div class="od2-kv"><span>下单时间</span><b>' + esc(o.createdAt) + '</b></div>' +
        '<div class="od2-kv"><span>支付时间</span><b>' + esc(o.paidAt || '2026-8-24 16:27:51') + '</b></div>' +
      '</div>' +
      odCourseCardHtml({ title: '2027全程精讲班', poster: 'assets/img/poster-2027-quancheng.jpg' }) +
      odAddrCardHtml() +
      '<div class="od2-card"><h3>学习信息</h3>' +
        '<div class="od2-learn">' +
          '<div class="lt">保存二维码下载[昭昭医考]APP学习</div>' +
          '<div class="qbox"><img src="assets/img/qr-plain.png" alt="昭昭医考APP二维码"><div class="cap">线上测试校区-边边</div></div>' +
          '<button class="save" data-action="share-qr-save">保存</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
};

/* ==========================================================================
   新增需求 R8 · 扫码下载 APP 引导页 + 授权手机号 + 下载APP弹窗
   ========================================================================== */
const DL_COPY = { phone: '131 3164 2031', campus: '线上测试校区-边边', param: 'zzyk-MzYzLeWumOe9keaVsOaNrg==' };
/* 页面内容参考线上「昭昭医考官方正版APP下载」H5（study-h5.yikao88.com/shareApp?campus=...）：红色主视觉 + 四大卖点 + 版权 + 底部下载按钮 */
const DL_FEATS = [
  { img: 'assets/img/dl-feat1.png', h: '详尽解析&nbsp;&nbsp;<span>高效学习</span>', p: '历年金题、模拟试题、预测密卷，全部根据考试大纲进行专业解析。快速把握做题技巧，高效通过医考！' },
  { img: 'assets/img/dl-feat2.png', h: '题型多样&nbsp;&nbsp;<span>考点覆盖</span>', p: '单选、多选、填空、名词解释、论述等多种题型全部涵盖。根据大纲命题，陪伴医考生学习周期！' },
  { img: 'assets/img/dl-feat3.png', h: '模拟测试&nbsp;&nbsp;<span>查漏补缺</span>', p: '昭昭教研团队一流老师根据大纲原创命题，直击当年重难点，专项突破，高效学习！' },
  { img: 'assets/img/dl-feat4.png', h: '<span>功能齐全</span>&nbsp;&nbsp;切合医考', p: '错题、笔记、收藏、医考圈等多种适合医考生功能，十年专注医考，提高医考生学习效率！' }
];
function downloadAuthSheetHtml() {
  return '<div class="m-mask bottom">' +
    '<div class="auth2">' +
      '<span class="grab"></span>' +
      '<div class="auth2-ic">' + icon('phone') + '</div>' +
      '<h4>授权手机号下载APP</h4>' +
      '<p>昭昭医考 申请获取你的微信绑定手机号，用于注册 / 登录并获取 APP 下载二维码；未注册的手机号将自动完成注册。</p>' +
      '<div class="auth2-phone"><span class="ic">' + icon('phone') + '</span><b>' + DL_COPY.phone + '</b><em>微信绑定号码</em></div>' +
      '<div class="auth2-acts"><button class="m-btn light" data-action="dl-auth-refuse">拒绝</button><button class="m-btn blue" data-action="dl-auth-allow">允许</button></div>' +
    '</div>' +
  '</div>';
}
function dlPopHtml() {
  return '<div class="m-mask">' +
    '<div class="dlpop">' +
      '<button class="dlpop-x" data-action="dl-pop-close" aria-label="关闭">' + icon('close') + '</button>' +
      '<div class="dlpop-logo"><span>昭</span></div>' +
      '<h4>下载昭昭医考 APP</h4>' +
      '<p class="sub">保存二维码，打开微信扫一扫或浏览器扫码下载安装</p>' +
      '<div class="dlpop-qr"><img src="assets/img/qr-plain.png" alt="昭昭医考APP下载二维码"><div class="cap">昭昭医考 APP 下载二维码</div><div class="cap2">' + DL_COPY.campus + ' · 扫码下载安装</div></div>' +
      '<button class="dlpop-save" data-action="dl-save-qr">' + icon('download') + '保存二维码</button>' +
      '<a class="dlpop-copy" data-action="dl-copy-link">复制下载链接</a>' +
    '</div>' +
  '</div>';
}
function downloadPageHtml(forcePop) {
  const authed = DB.loggedIn || state.dl.authorized || !!forcePop;
  const showPop = !!forcePop || state.dl.pop;
  const showSheet = !showPop && state.dl.sheet;
  return '<div class="m-screen dl2">' +
    '<div class="m-scroll dl2-body">' +
      '<div class="dl2-hero">' +
        mStatus('16:08', { charge: '46⚡' }) +
        '<button class="dl2-back" data-action="go" data-route="m-mall" aria-label="返回">' + icon('chevL') + '</button>' +
        '<img class="dl2-hero-img" src="assets/img/dl-hero.jpg" alt="昭昭医考APP：上百题库免费开放！数十万医考生的选择！题库涵盖医、药、护，为医生提供全生命周期服务！">' +
      '</div>' +
      '<ul class="dl2-feats">' +
        DL_FEATS.map(f => '<li class="dl2-feat"><img src="' + f.img + '" alt=""><div><h2>' + f.h + '</h2><p>' + esc(f.p) + '</p></div></li>').join('') +
      '</ul>' +
      '<div class="dl2-copy">' +
        '<div class="dl2-campus">' + icon('pin') + '邀请校区：' + DL_COPY.campus + '<em>campus 取自扫码链接参数</em></div>' +
        '<div class="legal"><p>北京昭天下教育科技有限公司 版权所有</p><p>京ICP备18051095号-1 京公安备 11010202009207</p></div>' +
      '</div>' +
    '</div>' +
    '<div class="dl2-bar">' +
      '<div class="dl2-hint">' + (authed ? '已授权 · 点击打开下载APP弹窗' : '点击下载需先授权手机号 · 线索归属扫码来源校区') + '</div>' +
      '<button class="dl2-btn" data-action="dl-btn">下载昭昭医考APP' + icon('arrowR') + '</button>' +
    '</div>' +
    (showSheet ? downloadAuthSheetHtml() : '') +
    (showPop ? dlPopHtml() : '') +
  '</div>';
}
SCREENS['m-download'] = function () { return downloadPageHtml(false); };
SCREENS['m-download-app'] = function () { return downloadPageHtml(true); };

/* ==========================================================================
   待支付短信
   ========================================================================== */
SCREENS['m-sms'] = function () {
  return '<div class="m-screen sms-screen">' +
    mStatus('15:12', { charge: '77' }) +
    '<div class="sms-top">' +
      '<button class="bk" data-action="go" data-route="m-orders">' + icon('chevL') + '<i>60</i></button>' +
      '<div class="sms-contact"><span class="ava">' + icon('user') + '</span><b>106829944700001415 ›</b></div>' +
      '<span class="sp"></span>' +
    '</div>' +
    '<div class="m-scroll">' +
      '<div class="sms-time"><span class="t1">短信</span><span class="t2">5月20日 周三 15:33</span></div>' +
      '<div class="sms-bubble">【昭昭医考】[商家姓名]您好，你有一笔待支付订单，请您及时跟进处理！订单号：B2608241217230445，回Y退订</div>' +
      '<div class="sms-note"><b>变量说明（原型批注）：</b><br>[商家姓名] = 当前商家负责人姓名；订单号 = 当前待支付订单号。<br>触发时机：当前商家下产生待支付订单时，发送给对应分校负责人。</div>' +
    '</div>' +
    '<div class="sms-inputbar"><span class="plus">＋</span><div class="bar"><span>短信</span>' + icon('mic') + '</div></div>' +
  '</div>';
};
