/* ==========================================================================
   网校后台（分享裂变管理 ×3）
   ========================================================================== */

function admSide(menuName, subName, activeFlag) {
  return '<div class="adm-side">' +
    '<div class="adm-menu">' + icon('layers') + '<span>' + esc(menuName) + '</span>' + icon('chevU', 'chev') + '</div>' +
    '<div class="adm-sub active">' + esc(subName) + (activeFlag ? '<span class="sub-new">' + activeFlag + '</span>' : '') + '</div>' +
  '</div>';
}

/* ==========================================================================
   网校后台 · 分享裂变管理（列表）
   ========================================================================== */
function flListHtml(showAdd) {
  const q = state.flQ;
  const kw = (q.name || '').trim();
  const list = DB.activities.filter(a => (!kw || a.name.indexOf(kw) >= 0) && (!q.status || a.status === q.status));
  const rows = list.length ? list.map(a => {
    const ops = (a.type === '营销活动' ? '<button class="link-btn" data-action="fl-users" data-name="' + esc(a.name) + '" style="font-weight:600">活动用户</button><span class="sep-dot">|</span>' : '') +
      '<button class="link-btn" data-action="fl-edit" data-id="' + a.id + '">编辑</button><span class="sep-dot">|</span>' +
      '<button class="link-btn" data-action="fl-toggle" data-id="' + a.id + '">' + (a.status === '启用' ? '禁用' : '启用') + '</button>';
    return '<tr>' +
      '<td>' + esc(a.id) + '</td>' +
      '<td>' + esc(a.name) + '</td>' +
      '<td>' + esc(a.type) + (a.type === '营销活动' ? ' <span class="badge amber" style="height:18px;padding:0 5px;font-size:10px;vertical-align:1px">新增</span>' : '') + '</td>' +
      '<td class="nowrap">' + esc(a.period) + '</td>' +
      '<td><span class="state-pill ' + (a.status === '启用' ? 'done' : 'cancel') + '">' + esc(a.status) + '</span></td>' +
      '<td><span class="cell2">' + esc(a.creator) + '<span class="sub-txt">' + esc(a.created) + '</span></span></td>' +
      '<td><span class="cell2">' + esc(a.editor) + '<span class="sub-txt">' + esc(a.modified) + '</span></span></td>' +
      '<td class="nowrap">' + ops + '</td>' +
    '</tr>';
  }).join('') : '<tr><td colspan="8"><div class="adm-empty">暂无符合条件的活动</div></td></tr>';

  return '<div class="adm">' +
    admTop('昭昭医考后台管理系统', '网校后台') +
    '<div class="adm-body">' + admSide('活动管理', '分享裂变管理', '新增营销活动') +
      '<div class="adm-main">' +
        '<div class="adm-crumb">活动管理/分享裂变管理</div>' +
        '<div class="adm-content">' +
          '<div class="f-row">' +
            '<input class="f-inp" data-model="flF.name" value="' + esc(state.flF.name) + '" placeholder="名称" data-enter="fl-search">' +
            '<select class="f-sel" data-change="flF.status">' + opts(['启用', '禁用'], state.flF.status, '状态') + '</select>' +
            '<button class="btn pri" data-action="fl-search">查询</button>' +
            '<button class="btn pri" data-action="fl-open-add">新增</button>' +
            '<span style="margin-left:auto;font-size:12.5px;color:#8a94a6">活动类型为「营销活动」的行，可点击「活动用户」查看各校区用户参与明细</span>' +
          '</div>' +
          '<div class="adm-table-wrap"><table class="adm-table fl-table">' +
            '<thead><tr><th>ID</th><th>活动名称</th><th>活动类型</th><th>活动有效期</th><th>状态</th><th>创建</th><th>修改</th><th>操作</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table></div>' +
          '<div class="pager"><span class="total">共 ' + list.length + ' 条</span><button class="pg" disabled>‹</button><button class="pg active">1</button><button class="pg" disabled>›</button></div>' +
        '</div>' +
      '</div>' +
    '</div>' + (showAdd ? flAddModalHtml() : '') +
  '</div>';
}
SCREENS['w-fenlie'] = function () { return flListHtml(false); };
SCREENS['w-fenlie-add'] = function () { return flListHtml(true); };

function flAddModalHtml() {
  const types = DB.activityTypes.map(t =>
    '<label class="radio-item"><input type="radio" name="fl-type" value="' + esc(t) + '" data-change="flAdd.type"' + (state.flAdd.type === t ? ' checked' : '') + '><span class="rd"></span><span>' + esc(t) + '</span>' + (t === '营销活动' ? '<span class="new-flag">新增</span>' : '') + '</label>').join('');
  return '<div class="scr-mask" data-action="fl-add-mask"><div class="scr-dialog fl-add-dialog">' +
    '<div class="sd-head"><h3 style="font-size:16px;font-weight:600">新增分享裂变</h3></div>' +
    '<div class="sd-body">' +
      '<div class="fl-sec">基础设置：</div>' +
      '<div class="fl-form-row"><label><i>*</i>活动类型</label><div class="fl-form-ctl"><div class="radio-group">' + types + '</div>' +
        '<div style="font-size:12px;color:#8a94a6;margin-top:8px;line-height:1.7">「营销活动」为本次新增类型，用于各类营销活动（读取原有老数据），主要目的是同步老数据对应的参与明细。</div></div></div>' +
      '<div class="fl-form-row"><label><i>*</i>活动名称</label><div class="fl-form-ctl"><div class="fl-name-wrap">' +
        '<input id="fl-name-input" data-model="flAdd.name" data-counter="fl-name-count" maxlength="20" placeholder="请输入活动名称" value="' + esc(state.flAdd.name) + '" autocomplete="off">' +
        '<span id="fl-name-count">' + (state.flAdd.name || '').length + '/20</span></div></div></div>' +
    '</div>' +
    '<div class="sd-foot"><button class="btn pri" data-action="fl-add-ok">确定</button><button class="btn" data-action="fl-add-cancel" style="background:#F5F6F8;border-color:#F5F6F8;color:#4B4B52">取消</button></div>' +
  '</div></div>';
}

/* ==========================================================================
   网校后台 · 活动用户明细
   ========================================================================== */
const AU_STATS = [
  ['exposure', '活动曝光量', '当前活动授权的全部用户访问的数量（不去重，示例：用户A进入该活动3次，记3次）'],
  ['participants', '参与人数', '当前活动授权的全部用户数量（去重，示例：用户A进入该活动3次，记1次）'],
  ['newUsers', '新用户数', '当前活动授权的新注册用户数量（即当前活动开始后通过该活动注册的用户数）'],
  ['oldUsers', '老用户数', '当前活动授权的老注册用户数量（即当前活动开始后参与该活动的老用户数）']
];
function flUsersList() {
  const q = state.flUsersQ;
  return DB.activityUsers.rows.filter(r =>
    (!q.uid || r.uid.indexOf(q.uid.trim()) >= 0) &&
    (!q.phone || r.phone.indexOf(q.phone.trim()) >= 0) &&
    (!q.campus || (r.campus + r.merchantName).indexOf(q.campus.trim()) >= 0) &&
    (!q.merchant || (r.merchant + r.merchantName).indexOf(q.merchant.trim()) >= 0) &&
    leadTimeOk(r.regTime.replace(/-/g, '/'), q.regStart, q.regEnd) &&
    leadTimeOk(r.joinTime.replace(/-/g, '/'), q.joinStart, q.joinEnd)
  );
}
SCREENS['w-fenlie-users'] = function () {
  const f = state.flUsersF;
  const list = flUsersList();
  const stats = AU_STATS.map(s => '<div class="au-stat"><label>' + s[1] + '<i>?</i><span class="def">' + esc(s[2]) + '</span></label><b>' + DB.activityUsers[s[0]] + '</b></div>').join('');
  const rows = list.length ? list.map(r => '<tr>' +
      '<td>' + esc(r.uid) + '</td><td>' + esc(r.nick) + '</td><td>' + esc(r.phone) + '</td>' +
      '<td><span class="cell2">' + esc(r.merchant) + '<span class="sub-txt">' + esc(r.merchantName) + '</span></span></td>' +
      '<td><span class="cell2">' + esc(r.campus).replace(/\n/g, '<br>') + '</span></td>' +
      '<td>' + esc(r.app) + '</td><td>' + esc(r.platform) + '</td><td class="nowrap">' + esc(r.regTime) + '</td><td class="nowrap">' + esc(r.joinTime) + '</td>' +
    '</tr>').join('') : '<tr><td colspan="9"><div class="adm-empty">暂无符合条件的活动用户数据</div></td></tr>';

  const mp = 'flUsersF';
  return '<div class="adm">' +
    admTop('昭昭医考后台管理系统', '网校后台') +
    '<div class="adm-body">' + admSide('活动列表', '分享裂变管理', '') +
      '<div class="adm-main">' +
        '<div class="adm-crumb"><button class="back-link" data-action="fl-back">' + icon('chevL') + '返回分享裂变管理</button>活动列表/分享裂变管理</div>' +
        '<div class="adm-content">' +
          '<div class="au-head"><h2 class="au-title">' + esc(state.flUsersActivity) + '</h2><span class="au-sub">活动类型：营销活动 · 各校区用户参与明细（新老用户统计）</span></div>' +
          '<div class="au-stats">' + stats + '</div>' +
          '<div class="f-row tight">' +
            '<input class="f-inp" data-model="' + mp + '.uid" value="' + esc(f.uid) + '" placeholder="用户ID" data-enter="fl-users-search">' +
            '<input class="f-inp" data-model="' + mp + '.phone" value="' + esc(f.phone) + '" placeholder="手机号" data-enter="fl-users-search">' +
            '<input class="f-inp wide" data-model="' + mp + '.campus" value="' + esc(f.campus) + '" placeholder="注册校区编号/名称" data-enter="fl-users-search">' +
            '<input class="f-inp wide" data-model="' + mp + '.merchant" value="' + esc(f.merchant) + '" placeholder="请输入商家编号/名称" data-enter="fl-users-search">' +
          '</div>' +
          '<div class="f-row tight">' +
            '<span class="date-pair"><span style="font-size:12.5px;color:#6b7280">注册时间</span>' + dateInput(mp + '.regStart', f.regStart, '请选择注册开始时间') + dateInput(mp + '.regEnd', f.regEnd, '请选择注册结束时间') + '</span>' +
            '<span class="date-pair"><span style="font-size:12.5px;color:#6b7280">参与时间</span>' + dateInput(mp + '.joinStart', f.joinStart, '请选择参与开始时间') + dateInput(mp + '.joinEnd', f.joinEnd, '请选择参与结束时间') + '</span>' +
            '<button class="btn pri" data-action="fl-users-search">查询</button>' +
            '<button class="btn pri" data-action="fl-users-export">导出</button>' +
            '<button class="btn ghost" data-action="fl-users-reset">重置</button>' +
          '</div>' +
          '<div class="adm-table-wrap"><table class="adm-table lead-table" style="min-width:1180px">' +
            '<thead><tr><th>用户ID</th><th>昵称</th><th>手机号</th><th>注册商家</th><th>注册校区</th><th>注册应用</th><th>注册平台</th><th>注册时间</th><th>参与时间</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table></div>' +
          '<div class="pager"><span class="total">共 ' + list.length + ' 条</span><button class="pg" disabled>‹</button><button class="pg active">1</button><button class="pg" disabled>›</button></div>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
};
