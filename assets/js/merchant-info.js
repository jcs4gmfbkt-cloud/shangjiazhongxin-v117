/* ==========================================================================
   5. 商家信息（商家中心后台 · 参考线上 mc.yikao88.com「商家端 / 商家信息」复刻）
   线上账号：17600312508（线上测试商家-边丹丹 / CN0143）
   ========================================================================== */
const MI_ACCOUNTS = ['昭天下测试账户', '边边线上测试校区'];

/* 金额转大写（充值金额大写自动回填） */
function rmbUpper(n) {
  n = Number(n);
  if (!isFinite(n) || n <= 0) return '';
  const digits = '零壹贰叁肆伍陆柒捌玖';
  const units = ['', '拾', '佰', '仟', '万', '拾', '佰', '仟', '亿'];
  const cents = Math.round(n * 100) + '';
  const jiao = cents.slice(-2, -1);
  const fen = cents.slice(-1);
  const yuan = cents.slice(0, -2) || '0';
  let res = '';
  let zero = false;
  for (let i = 0; i < yuan.length; i++) {
    const d = +yuan[yuan.length - 1 - i];
    if (d === 0) { if (!zero && res) zero = true; }
    else {
      if (zero) { res = '零' + res; zero = false; }
      res = digits[d] + units[i] + res;
    }
  }
  res = (res || '零') + '元';
  if (+jiao === 0 && +fen === 0) res += '整';
  else {
    if (+jiao > 0) res += digits[+jiao] + '角';
    else if (+fen > 0) res += '零';
    if (+fen > 0) res += digits[+fen] + '分';
  }
  return res;
}

/* ---------------- 弹层 ---------------- */
function miDialog(cls, title, body, foot) {
  return '<div class="scr-mask" data-action="mi-mask"><div class="scr-dialog mi-dialog ' + (cls || '') + '">' +
    '<div class="sd-head"><h3>' + title + '</h3><button class="sd-x" data-action="mi-modal-close" aria-label="关闭">' + icon('close') + '</button></div>' +
    '<div class="sd-body">' + body + '</div>' +
    '<div class="sd-foot">' + foot + '</div>' +
  '</div></div>';
}
function miRechargeHtml() {
  const f = state.miRec;
  return miDialog('',
    '新增',
    '<div class="mi-sec-title">充值单信息</div>' +
    '<div class="mi-form">' +
      '<div class="mi-frow"><label><span class="req">*</span>充值金额￥</label><div class="mi-fctl"><input class="mi-inp" data-model="miRec.amount" value="' + esc(f.amount) + '" placeholder="充值金额" inputmode="decimal"></div></div>' +
      '<div class="mi-frow"><label>充值金额大写</label><div class="mi-fctl"><input class="mi-inp" data-model="miRec.upper" value="' + esc(f.upper) + '" placeholder="充值金额大写"></div></div>' +
      '<div class="mi-frow"><label><span class="req">*</span>收款账户</label><div class="mi-fctl"><select class="mi-inp mi-sel2" data-change="miRec.account">' + opts(MI_ACCOUNTS, f.account, '请选择收款账户') + '</select></div></div>' +
      '<div class="mi-frow"><label><span class="req">*</span>充值凭证</label><div class="mi-fctl">' +
        (f.voucher
          ? '<div class="mi-upload has" data-action="mi-voucher-del" title="点击移除"><b>凭证1.png</b><em>点击移除</em></div>'
          : '<button class="mi-upload" data-action="mi-voucher" aria-label="上传充值凭证">' + icon('plus') + '</button>') +
        '<div class="mi-hint">请上传1-5张 单张不超过 <em>5MB</em> 仅支持 <em>png/jpg/jpeg</em> 格式</div>' +
      '</div></div>' +
      '<div class="mi-frow"><label>充值备注</label><div class="mi-fctl"><textarea class="mi-inp" data-model="miRec.remark" maxlength="100">' + esc(f.remark) + '</textarea><div class="mi-counter" id="mi-rec-count">' + (f.remark || '').length + ' / 100</div></div></div>' +
    '</div>',
    '<button class="gbtn primary" data-action="mi-recharge-save">保存</button><button class="gbtn" data-action="mi-modal-close">返回</button>'
  );
}
function miAlertHtml() {
  const a = state.miAlert;
  const ths = ['1000', '2000', '3000', '5000', '10000', '20000'];
  return miDialog('mi-dlg-sm',
    '余额提醒',
    '<div class="mi-alert-tip">为避免影响您的业务开展，当您的昭币余额低于下面选择的预警值时，系统会向您发送充值提醒短信</div>' +
    '<div class="mi-form">' +
      '<div class="mi-frow"><label><span class="req">*</span>余额阈值</label><div class="mi-fctl"><div class="mi-radio-grid">' +
        ths.map(v => '<button class="mi-radio-card' + (a.threshold === v ? ' on' : '') + '" data-action="mi-alert-th" data-val="' + v + '">' + v + '.00昭币</button>').join('') +
      '</div></div></div>' +
      '<div class="mi-frow"><label><span class="req">*</span>预警电话</label><div class="mi-fctl"><input class="mi-inp" data-model="miAlert.phone" value="' + esc(a.phone) + '" placeholder="请输入手机号" maxlength="11"></div></div>' +
      '<div class="mi-frow"><label>预警开关</label><div class="mi-fctl"><div class="mi-radio-inline">' +
        '<button class="mi-radio-dot' + (a.enabled === '1' ? ' on' : '') + '" data-action="mi-alert-sw" data-val="1">开启</button>' +
        '<button class="mi-radio-dot' + (a.enabled === '0' ? ' on' : '') + '" data-action="mi-alert-sw" data-val="0">关闭</button>' +
      '</div></div></div>' +
    '</div>',
    '<button class="gbtn primary" data-action="mi-alert-save">保存</button><button class="gbtn" data-action="mi-modal-close">取消</button>'
  );
}
function miAccountHtml() {
  const a = state.miAcc;
  return miDialog('mi-dlg-sm',
    '编辑',
    '<div class="mi-form">' +
      '<div class="mi-frow"><label><span class="req">*</span>户名</label><div class="mi-fctl"><input class="mi-inp" data-model="miAcc.name" value="' + esc(a.name) + '" placeholder="请输入户名"></div></div>' +
      '<div class="mi-frow"><label><span class="req">*</span>开户行</label><div class="mi-fctl"><input class="mi-inp" data-model="miAcc.bank" value="' + esc(a.bank) + '" placeholder="请输入开户行"></div></div>' +
      '<div class="mi-frow"><label><span class="req">*</span>银行账户</label><div class="mi-fctl"><input class="mi-inp" data-model="miAcc.card" value="' + esc(a.card) + '" placeholder="请输入银行账户" maxlength="32"></div></div>' +
    '</div>',
    '<button class="gbtn primary" data-action="mi-acc-save">保存</button><button class="gbtn" data-action="mi-modal-close">返回</button>'
  );
}
function miNoticeHtml() {
  const n = DB.merchantInfo.notice;
  return miDialog('mi-dlg-sm',
    esc(n.title),
    '<div class="mi-notice">' +
      '<div class="meta"><span class="tag">' + esc(n.type) + '</span><span>发布时间：' + esc(n.time) + '</span></div>' +
      n.lines.map(p => '<p>' + esc(p.label) + '<a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.url) + '</a></p>').join('') +
    '</div>',
    '<button class="gbtn" data-action="mi-modal-close">返回</button>'
  );
}
function miModalHtml() {
  const m = state.miModal;
  if (!m) return '';
  if (m.type === 'recharge') return miRechargeHtml();
  if (m.type === 'alert') return miAlertHtml();
  if (m.type === 'account') return miAccountHtml();
  if (m.type === 'notice') return miNoticeHtml();
  return '';
}

/* ---------------- 商家信息页 ---------------- */
function miKv(k, v) {
  return '<div class="mi-kv"><span class="k">' + k + '：</span><span class="v">' + v + '</span></div>';
}
SCREENS['d-merchant'] = function () {
  const mi = DB.merchantInfo;
  const campus = state.mi.qrCampus || mi.campuses[0];

  /* 01 基本信息 */
  const infoCard = '<div class="mi-card mi-info">' +
    '<div class="mi-card-h"><h4 class="mi-name">' + esc(mi.name) + '</h4></div>' +
    '<div class="mi-card-b"><div class="mi-info-grid">' +
      miKv('编号', esc(mi.code)) +
      miKv('状态', '<span class="state-pill done">' + esc(mi.status) + '</span>') +
      miKv('类型', esc(mi.type)) +
      miKv('有效期', esc(mi.valid)) +
      miKv('联系人', esc(mi.contact)) +
      miKv('联系电话', esc(mi.phone)) +
      miKv('邮箱', esc(mi.email)) +
      miKv('服务商务', esc(mi.serviceBiz)) +
      miKv('商务电话', esc(mi.bizPhone)) +
    '</div></div>' +
  '</div>';

  /* 02 昭币 */
  const priceCard = '<div class="mi-card mi-price">' +
    '<div class="mi-card-h"><h4>昭币 <small>￥</small></h4><div class="mi-hr">' +
      '<button class="mi-link" data-action="mi-recharge-open">充值</button>' +
      '<button class="mi-link" data-action="mi-flow">明细</button>' +
      '<button class="mi-link" data-action="mi-alert-open">余额提醒</button>' +
    '</div></div>' +
    '<div class="mi-card-b"><div class="mi-coin"><b>' + Number(mi.coin).toFixed(2) + '</b><small>￥</small></div></div>' +
  '</div>';

  /* 03 账户信息 */
  const accCard = '<div class="mi-card mi-acc-card">' +
    '<div class="mi-card-h"><h4>账户信息</h4><div class="mi-hr"><button class="mi-link" data-action="mi-acc-open">编辑</button></div></div>' +
    '<div class="mi-card-b"><div class="mi-acc">' +
      miKv('户名', esc(mi.account.name)) +
      miKv('开户行', esc(mi.account.bank)) +
      miKv('银行卡号', esc(mi.account.card)) +
    '</div></div>' +
  '</div>';

  /* 04 商家APP专属推广二维码（小程序码样式） */
  const qrCard = '<div class="mi-card mi-qr">' +
    '<div class="mi-card-h"><h4>商家APP专属推广二维码</h4><div class="mi-hr">' +
      '<select class="mi-sel" data-change="mi.qrCampus">' + mi.campuses.map(c => '<option value="' + esc(c) + '"' + (c === campus ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select>' +
    '</div></div>' +
    '<div class="mi-card-b mi-qr-b"><div class="mi-qr-box"><img src="assets/img/mp-code.png" alt="商家APP专属推广二维码（小程序码）"><button class="mi-link mi-dl" data-action="mi-qr-dl">下载</button></div>' +
      '<div class="mi-qr-cap">' + esc(campus) + '</div></div>' +
  '</div>';

  /* 05 消息 */
  const n = mi.notice;
  const msgCard = '<div class="mi-card mi-msg">' +
    '<div class="mi-card-h"><h4>消息</h4><div class="mi-hr"><button class="mi-link" data-action="mi-more">更多</button></div></div>' +
    '<div class="mi-card-b">' +
      '<button class="mi-msg-item" data-action="mi-notice" title="' + esc(n.title) + '"><span class="mi-date">' + esc(n.date) + '</span><span class="mi-sys">系统】</span><span class="mi-msg-txt">' + esc(n.title) + '</span><span class="mi-top">置顶</span></button>' +
    '</div>' +
  '</div>';

  /* 06 合作项目 */
  const projRows = mi.projects.map(p => '<tr>' +
      '<td><span class="cell2">' + esc(p.code) + '<span class="sub-txt">' + esc(p.name) + '</span></span></td>' +
      '<td>' + esc(p.project) + '</td>' +
      '<td>' + esc(p.level) + '</td>' +
      '<td>' + esc(p.valid) + '</td>' +
      '<td><span class="state-pill done">' + esc(p.status) + '</span></td>' +
    '</tr>').join('');
  const projCard = '<div class="mi-card mi-proj">' +
    '<div class="mi-card-h"><h4>合作项目</h4></div>' +
    '<div class="mi-card-b"><div class="adm-table-wrap" style="border:0;border-radius:0;box-shadow:none;">' +
      '<table class="mi-table"><thead><tr><th>校区</th><th>项目名称</th><th>等级</th><th>有效期</th><th>状态</th></tr></thead><tbody>' + projRows + '</tbody></table>' +
    '</div></div>' +
  '</div>';

  return mcShell('merchant',
    '<div class="mi-layout">' +
      '<div class="mi-left">' + infoCard + '<div class="mi-row">' + priceCard + accCard + qrCard + '</div></div>' +
      msgCard +
    '</div>' +
    projCard,
    miModalHtml()
  );
};
