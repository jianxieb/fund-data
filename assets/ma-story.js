(function () {
  'use strict';
  const M = window.Changheng, D = window.ChanghengMAStoryModel, R = window.ChanghengResearchHistory;
  const markets = {ndx:['纳斯达克100','^NDX'],spx:['标普500','^GSPC']};
  const terms = {5:'1周',21:'1个月',63:'3个月',252:'1年'};
  const zones = {above:'两线上方',below:'两线下方',under200:'MA250 上方、MA200 下方',under250:'MA200 上方、MA250 下方',unknown:'均线不足'};
  const statusName = {complete:'已到期',pending:'未到期',gap:'缺连续行情'};
  const defaults = {market:'ndx',line:D.storylines[0].id,node:''};
  const esc = M.escapeHtml;
  const pct = value => value == null ? '—' : (value < 0 ? '−' : value > 0 ? '+' : '') + Math.abs(value).toFixed(2) + '%';
  const share = value => value == null ? '—' : Math.round(value) + '%';
  const price = value => value == null ? '—' : value.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const signed = value => '<span class="'+(value < 0 ? 'negative' : value > 0 ? 'positive' : '')+'">'+pct(value)+'</span>';
  const closes = new Map(), highs = new Map(), results = new Map();
  const pageSize = 12;
  let H, st, study, line, F, page = 1, pageKey = '';

  function readState() {
    const q = new URLSearchParams(location.hash.split('?')[1]);
    const market = Object.hasOwn(markets,q.get('market')) ? q.get('market') : defaults.market;
    const known = D.storylines.find(s => s.id === q.get('line'));
    const node = /^[a-z0-9.]{0,80}$/i.test(q.get('node') || '') ? q.get('node') || '' : '';
    return {market,line:known ? known.id : defaults.line,node};
  }
  function update(next) {
    const q = new URLSearchParams();
    for (const key of Object.keys(defaults)) if (next[key] !== defaults[key] && next[key]) q.set(key,next[key]);
    history.replaceState(null,'','#ma-story'+(q.size ? '?'+q : ''));
    H.render();
  }
  function choose(key,value) {
    if (key === 'market' && Object.hasOwn(markets,value)) update({...readState(),market:value});
  }
  function redraw() { if (location.hash.split('?')[0] === '#ma-story') H.render(); }

  async function loadCloses(market) {
    const slot = {}; closes.set(market,slot);
    try {
      const code = markets[market][1];
      const row = (await R.indexCatalog()).find(r => r.id === 'index:'+code);
      if (row?.kind !== 'index' || row.code !== code || row.currency !== 'USD' || row.basis !== 'price_index')
        throw new Error('缺少 '+code+' 的美元价格指数日线');
      const history = await R.history(row);
      if (history.dividends !== 'excluded') throw new Error(code+' 缺少不含分红的价格指数口径');
      slot.series = history.series;
    } catch (e) { slot.error = e.message || '无法读取指数日线'; }
    redraw();
  }
  // Intraday highs decide touches of the 200-day line. They are checked against the published closes; a day whose
  // high is missing or disagrees counts its close as the high.
  async function loadHighs(market) {
    const slot = {}; highs.set(market,slot);
    try {
      const code = markets[market][1];
      const response = await fetch(document.querySelector('#drop-high-source')?.dataset.src || 'data/drop-study/catalog.json',{cache:'no-cache'});
      if (!response.ok) throw new Error('最高价目录加载失败');
      const catalog = await response.json();
      const row = catalog.schemaVersion === 1 && catalog.assets?.find(item => item.id === 'index:'+code);
      if (!row || row.status !== 'available' || row.code !== code || row.basis !== 'price_index_high' ||
          !/^data\/drop-study\/(?:[a-f0-9]{16}-[A-Z]+|[A-Z]+-[a-f0-9]{16})\.json$/.test(row.historyUrl || '')) throw new Error(code+' 缺历史最高价');
      const fetched = await fetch(row.historyUrl);
      if (!fetched.ok) throw new Error(code+' 最高价文件加载失败');
      const text = await fetched.text();
      if (globalThis.crypto?.subtle) {
        const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))].map(n => n.toString(16).padStart(2,'0')).join('');
        if (hash !== row.sha256) throw new Error(code+' 最高价文件版本不一致，请刷新页面');
      }
      const history = JSON.parse(text);
      if (history.id !== row.id || history.basis !== 'price_index_high' || !Array.isArray(history.series) || !Array.isArray(history.closes) ||
          history.closes.length !== history.series.length) throw new Error(code+' 最高价历史身份或口径不一致');
      slot.series = history.series;
      slot.closes = new Map(history.closes);
    } catch (e) { slot.error = e.message || '无法读取历史最高价'; }
    redraw();
  }
  function highSeries(market,series) {
    const slot = highs.get(market);
    if (!slot?.series) return null;
    const own = new Map(series);
    return slot.series.filter(([date]) => own.has(date) && Math.abs(slot.closes.get(date) - own.get(date)) <= .005);
  }

  // ---------- Helpers over the study ----------
  const visible = node => node.stats.n > 0;
  const nodeShare = node => node.parent && node.parent.stats.moved ? node.stats.n / node.parent.stats.moved * 100 : null;
  const pathOf = node => { const out = []; for (let n = node; n; n = n.parent) out.unshift(n); return out; };
  const dateAt = i => F.dates[i];
  const latestSteps = () => new Map((line.latest?.steps || []).map((step,i) => [step.node,{...step,last:i === line.latest.steps.length-1}]));
  // How far the latest close is from what an event needs.
  function distance(event) {
    const c = study.current;
    if (!c || c.ma200 == null || c.ma250 == null) return null;
    if (['up200','dn200','touch200','reject200'].includes(event)) return (c.ma200/c.close-1)*100;
    if (['up250Below200','dn250'].includes(event)) return (c.ma250/c.close-1)*100;
    if (event === 'aboveBoth') return (Math.max(c.ma200,c.ma250)/c.close-1)*100;
    if (event === 'up200Below250') return (c.ma200/c.close-1)*100;
    return null;
  }
  const childList = node => node.children.filter(child => visible(child) || !child.isElse);
  const pathLine = story => '<p class="ms-path">'+story.steps.map(s => '<span><time>'+dateAt(s.at)+'</time><b>'+esc(s.node.label)+'</b></span>').join('<i aria-hidden="true">→</i>')+'</p>';

  // ---------- Chart: index close against both averages ----------
  function chart(from,to,marks,caption) {
    const width = 900,height = 292,left = 64,right = 812,top = 14,bottom = 240;
    const idx = []; for (let i = from; i <= to; i++) idx.push(i);
    const values = idx.flatMap(i => [F.closes[i],F.ma[200][i],F.ma[250][i]]).filter(v => v != null);
    let lo = Math.min(...values),hi = Math.max(...values);
    const pad = Math.max(hi*.002,(hi-lo)*.08); lo -= pad; hi += pad;
    const x = i => left+(i-from)/Math.max(1,to-from)*(right-left), y = v => bottom-(v-lo)/(hi-lo)*(bottom-top);
    const line = (key,get) => { let d = '',open = false;
      for (const i of idx) { const v = get(i); if (v == null) { open = false; continue; } d += (open ? 'L' : 'M')+x(i).toFixed(1)+','+y(v).toFixed(1); open = true; }
      return '<path d="'+d+'" class="ms-chart-'+key+'"/>'; };
    const grid = Array.from({length:5},(_,k) => lo+(hi-lo)*k/4).map(v => '<line x1="'+left+'" x2="'+right+'" y1="'+y(v).toFixed(1)+'" y2="'+y(v).toFixed(1)+'" class="ms-chart-grid"/><text x="'+(left-8)+'" y="'+(y(v)+4).toFixed(1)+'" text-anchor="end">'+Math.round(v).toLocaleString('en-US')+'</text>').join('');
    const ticks = [0,1,2,3].map(k => from+Math.round((to-from)*k/3)).filter((v,k,a) => a.indexOf(v) === k);
    const xLabels = ticks.map((i,k) => '<text x="'+x(i).toFixed(1)+'" y="258" text-anchor="'+(k === 0 ? 'start' : k === ticks.length-1 ? 'end' : 'middle')+'">'+dateAt(i)+'</text>').join('');
    // Name each line at its right end, kept apart so the three labels never overlap.
    const ends = [['close','收盘',F.closes[to]],['ma200','MA200',F.ma[200][to]],['ma250','MA250',F.ma[250][to]]].filter(e => e[2] != null).map(e => ({key:e[0],label:e[1],y:y(e[2])})).sort((a,b) => a.y-b.y);
    for (let k = 1; k < ends.length; k++) ends[k].y = Math.max(ends[k].y,ends[k-1].y+14);
    const endLabels = ends.map(e => '<line x1="'+(right+6)+'" x2="'+(right+18)+'" y1="'+e.y.toFixed(1)+'" y2="'+e.y.toFixed(1)+'" class="ms-chart-'+e.key+'"/><text x="'+(right+22)+'" y="'+(e.y+4).toFixed(1)+'" class="ms-chart-end">'+e.label+'</text>').join('');
    const band = marks.band ? '<rect x="'+x(marks.band[0]).toFixed(1)+'" y="'+top+'" width="'+Math.max(2,x(marks.band[1])-x(marks.band[0])).toFixed(1)+'" height="'+(bottom-top)+'" class="ms-chart-band"/>' : '';
    const crossings = (marks.crossings || []).map(([i,period,dir]) => {
      const cx = x(i),cy = y(F.closes[i])+(dir === 'up' ? 11 : -11),s = 5;
      const pts = dir === 'up' ? [[cx,cy-s],[cx-s,cy+s],[cx+s,cy+s]] : [[cx,cy+s],[cx-s,cy-s],[cx+s,cy-s]];
      return '<polygon points="'+pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')+'" class="ms-chart-cross ms-cross-'+period+'"><title>'+dateAt(i)+' '+(dir === 'up' ? '上穿' : '跌破')+' MA'+period+'</title></polygon>';
    }).join('');
    const steps = (marks.steps || []).map((s,k) => '<g class="ms-chart-step"><circle cx="'+x(s.at).toFixed(1)+'" cy="'+y(F.closes[s.at]).toFixed(1)+'" r="9"/><text x="'+x(s.at).toFixed(1)+'" y="'+(y(F.closes[s.at])+4).toFixed(1)+'" text-anchor="middle">'+(k+1)+'</text><title>'+esc(s.node.label)+'</title></g>').join('');
    const hits = idx.map(i => '<rect x="'+(x(i)-(right-left)/Math.max(1,to-from)/2).toFixed(1)+'" y="'+top+'" width="'+((right-left)/Math.max(1,to-from)).toFixed(2)+'" height="'+(bottom-top)+'" class="ms-chart-hit"><title>'+dateAt(i)+' · 收盘 '+price(F.closes[i])+' · MA200 '+price(F.ma[200][i])+' · MA250 '+price(F.ma[250][i])+'</title></rect>').join('');
    return '<figure class="ms-chart"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+esc(caption)+'"><title>'+esc(caption)+'</title>'+grid+band+
      line('ma250',i => F.ma[250][i])+line('ma200',i => F.ma[200][i])+line('close',i => F.closes[i])+crossings+steps+hits+endLabels+xLabels+'</svg>'+
      '<figcaption><span class="ms-key ms-key-close">收盘</span><span class="ms-key ms-key-ma200">200 日均线</span><span class="ms-key ms-key-ma250">250 日均线</span>'+
      (marks.crossings ? '<span class="ms-key ms-key-cross">▲▼ 收盘穿越</span>' : '')+(marks.steps ? '<span class="ms-key ms-key-step">编号为剧情步骤</span>' : '')+'</figcaption></figure>';
  }

  // ---------- Where the index is now ----------
  function nextItems(node,at) {
    const elapsed = F.n-1-at;
    return childList(node).map(child => {
      const p = node.stats.moved ? child.stats.n/node.stats.moved*100 : null;
      if (child.isElse) return '<li><span>'+esc(child.label)+'</span><small>还剩 '+Math.max(0,node.within-elapsed)+' 个交易日 · 历史 '+share(p)+'</small></li>';
      const need = distance(child.event);
      return '<li><span>'+esc(child.label)+'</span><small>'+(need == null ? '历史 '+share(p) : '收盘距触发 '+pct(need)+' · 历史 '+share(p))+'</small></li>';
    }).join('');
  }
  // The first-branch shares among past starts whose reading fell in the same group.
  function groupHint(L,value,bucket,prefix) {
    const [first] = L.features, row = bucket == null || bucket < 0 ? null : first.rows[bucket];
    if (!row || !row.n) return '';
    const reading = first.unit === 'days' ? value+' 个交易日' : prefix+pct(value).replace('+','');
    return '<p class="ms-hint"><span>'+esc(first.label)+'</span><b>'+reading+'</b></p><p class="ms-hint">历史上同一档（'+esc(row.label)+'）共 '+row.n+' 次，接下来：</p><ul class="ms-next">'+
      L.root.children.filter(visible).map(b => '<li><span>'+esc(b.label)+'</span><small>'+share(row.shares[b.id])+'</small></li>').join('')+'</ul>';
  }
  function lineStatus(L) {
    const latest = L.latest, watch = L.watch;
    if (latest?.open) {
      const {node,at} = latest.open, first = L.features[0];
      return {kind:'open',tag:'进行中',text:pathLine(latest)+
        '<p class="ms-wait">'+(F.n-1 === at ? '今天刚进入这一步。接下来先发生哪个：' : '停在这一步已 '+(F.n-1-at)+' 个交易日。接下来先发生哪个：')+'</p><ul class="ms-next">'+nextItems(node,at)+'</ul>'+
        (node === L.root && latest.readings ? groupHint(L,latest.readings[first.id],latest.buckets[first.id],'') : '')};
    }
    if (watch.eligible) {
      const [first] = L.features;
      return {kind:'watch',tag:'待触发',text:'<p class="ms-wait">收盘'+(watch.needPct > 0 ? '站上' : '跌破')+' MA'+watch.line+' 即进入，还差 '+pct(watch.needPct)+'。</p>'+
        groupHint(L,watch.features[first.id],watch.buckets[first.id],'约 ')};
    }
    return {kind:'ended',tag:'最近一次',text:latest ? pathLine(latest)+'<p class="ms-wait">'+esc(watch.reason)+'</p>' : '<p class="ms-wait">没有历史事件</p>'};
  }
  function nowPanel() {
    const c = study.current, from = Math.max(0,F.n-126);
    const crossings = [];
    for (let i = from; i < F.n; i++) for (const period of [200,250]) if (F.cross[period][i]) crossings.push([i,period,F.cross[period][i]]);
    const cell = (label,value,sub) => '<div><span>'+label+'</span><strong>'+value+'</strong><small>'+sub+'</small></div>';
    const position = c.gap == null ? '' : c.gap >= 0 ? 'MA200 高于 MA250 '+pct(c.gap).replace('+','') : 'MA200 低于 MA250 '+pct(-c.gap).replace('+','');
    return '<section class="ms-now" aria-label="当前位置"><div class="ms-now-head"><h2>'+markets[st.market][0]+' · 现在走到哪一步</h2><span>'+c.date+' 收盘</span></div>'+
      '<div class="ms-now-values">'+cell('指数收盘',price(c.close),'美元价格指数')+cell('200 日均线',price(c.ma200),'收盘距 MA200 '+pct(c.dist200))+
      cell('250 日均线',price(c.ma250),'收盘距 MA250 '+pct(c.dist250))+cell('所在位置',zones[c.zone],position)+'</div>'+
      chart(from,F.n-1,{crossings},'近半年收盘与 200、250 日均线')+
      '<div class="ms-now-lines">'+study.storylines.map(L => { const s = lineStatus(L);
        return '<button type="button" class="ms-now-line is-'+s.kind+(L.id === st.line ? ' is-selected' : '')+'" data-ms-line="'+L.id+'" aria-pressed="'+(L.id === st.line)+'"><span class="ms-tag">'+s.tag+'</span><strong>'+esc(L.question)+'</strong>'+s.text+'</button>'; }).join('')+'</div></section>';
  }

  // ---------- Storyline tree ----------
  function nodeCard(node,steps) {
    const s = node.stats, p = nodeShare(node), step = steps.get(node), selected = node.id === st.node;
    const open = line.latest?.open?.node === node;
    const badge = open ? '<span class="ms-badge is-open">现在 · 第 '+(F.n-1-line.latest.open.at)+' 天</span>' :
      step?.last ? '<span class="ms-badge">最近一次 '+dateAt(step.at)+'</span>' :
      !node.parent && !line.latest?.open && line.watch.eligible ? '<span class="ms-badge is-watch">待触发 · 距离 '+pct(line.watch.needPct)+'</span>' : '';
    const ret = s.summary[63];
    return '<button type="button" class="ms-node'+(selected ? ' is-selected' : '')+(node.isElse ? ' is-else' : '')+'" data-ms-node="'+node.id+'" aria-pressed="'+selected+'">'+
      '<span class="ms-node-title">'+esc(node.label)+'</span>'+(node.note ? '<small class="ms-node-note">'+esc(node.note)+'</small>' : '')+
      '<span class="ms-node-count">'+(p == null ? '' : '<strong>'+share(p)+'</strong>')+'<span>'+s.n+' 次</span>'+(s.open ? '<span>进行中 '+s.open+'</span>' : '')+'</span>'+
      (p == null ? '' : '<span class="ms-node-bar" aria-hidden="true"><i style="width:'+Math.max(2,p).toFixed(1)+'%"></i></span>')+
      (s.days.n ? '<span class="ms-node-meta">距上一步中位 '+s.days.median+' 个交易日</span>' : '')+
      '<span class="ms-node-ret">3个月后 '+(ret.n ? signed(ret.median) : '—')+'</span>'+badge+'</button>';
  }
  function branch(node,steps) {
    const kids = node.children.filter(visible);
    const p = nodeShare(node);
    return '<li class="ms-branch'+(steps.has(node) ? ' is-path' : '')+'"'+(p == null ? '' : ' style="--w:'+(1.5+p/100*7).toFixed(1)+'px"')+'>'+nodeCard(node,steps)+
      (kids.length ? '<ul>'+kids.map(k => branch(k,steps)).join('')+'</ul>' : '')+'</li>';
  }
  function tabs() {
    return '<div class="ms-lines" role="tablist" aria-label="剧情">'+study.storylines.map(L => {
      const s = L.latest?.open ? '进行中' : L.watch.eligible ? '待触发' : '';
      return '<button type="button" role="tab" data-ms-line="'+L.id+'" aria-selected="'+(L.id === st.line)+'"'+(L.id === st.line ? ' class="active"' : '')+'>'+esc(L.tab)+(s ? '<small>'+s+'</small>' : '')+'</button>';
    }).join('')+'</div>';
  }
  function treePanel() {
    const root = line.root;
    return '<section class="ds-panel ms-panel"><div class="ds-panel-head"><div><h2>'+esc(line.question)+'</h2><p>百分比是上一步之后先走到这一步的比例 · 线越粗比例越高 · 金色是最近一次的路径</p></div><span class="ds-coverage">'+study.first+' — '+study.asOf+'</span></div>'+
      '<div class="ds-scroll ms-tree-wrap"><div class="ms-tree"><ul>'+branch(root,latestSteps())+'</ul></div></div>'+
      (study.highMissing ? '<p class="ds-foot">'+study.highMissing+' 个交易日缺盘中最高价，这些天按收盘判断是否触及 MA200。</p>' : '')+'</section>';
  }

  // ---------- Selected step ----------
  function forwardTable(node) {
    const s = node.stats.summary;
    return '<div class="ds-scroll"><table class="ma-table"><thead><tr><th>后续期限</th><th>有效样本</th><th>中位数</th><th>平均数</th><th>上涨占比</th><th>期间最大回撤中位数</th><th>全部交易日中位数</th></tr></thead><tbody>'+
      D.horizons.map(h => { const v = s[h], b = study.baseline[h];
        return '<tr><th scope="row">'+terms[h]+'<small>'+h+' 个交易日</small></th><td><span>'+v.n+'</span>'+(v.pending ? '<small>'+v.pending+' 次未到期</small>' : '')+'</td><td>'+signed(v.median)+'</td><td>'+signed(v.mean)+'</td><td>'+share(v.upPct)+'</td><td>'+signed(v.drawdown.median)+'</td><td>'+signed(b.median)+'</td></tr>'; }).join('')+
      '</tbody></table></div>';
  }
  function breakdown() {
    const branches = line.root.children.filter(visible);
    const latest = line.latest?.open?.node === line.root ? line.latest.buckets : null;
    const mark = latest || (line.watch.eligible ? line.watch.buckets : null);
    return '<div class="ms-breakdown">'+line.features.map(feature => {
      const at = mark?.[feature.id];
      return '<div class="ds-scroll"><table class="ma-table ms-feature"><caption>'+esc(feature.label)+'</caption><thead><tr><th>分组</th><th>样本</th>'+branches.map(b => '<th>'+esc(b.label)+'</th>').join('')+'</tr></thead><tbody>'+
        feature.rows.map((row,k) => '<tr'+(k === at ? ' class="is-current"' : '')+'><th scope="row">'+esc(row.label)+(k === at ? '<small>'+(latest ? '这一次' : '按今日读数')+'</small>' : '')+'</th><td>'+row.n+(row.open ? '<small>进行中 '+row.open+'</small>' : '')+'</td>'+
          branches.map(b => '<td>'+share(row.shares[b.id])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    }).join('')+'</div>';
  }
  function storyRows(node) {
    const rows = node.records.slice().reverse(), total = Math.max(1,Math.ceil(rows.length/pageSize));
    const key = st.market+'|'+st.line+'|'+st.node;
    if (pageKey !== key) { pageKey = key; page = 1; }
    page = Math.min(page,total);
    const isRoot = !node.parent;
    return '<div class="ds-scroll"><table class="ma-table ms-stories"><thead><tr><th>剧情起点</th>'+(isRoot ? '' : '<th>到达这一步</th><th>距上一步</th>')+'<th>接下来</th>'+[21,63,252].map(h => '<th>'+terms[h]+'后</th>').join('')+'</tr></thead><tbody>'+
      rows.slice((page-1)*pageSize,page*pageSize).map(r => {
        const steps = r.story.steps, k = steps.findIndex(s => s.node === node && s.at === r.at), next = steps[k+1];
        const after = r.status === 'open' ? '进行中' : r.status === 'gap' ? '缺连续行情' : next ? esc(next.node.label)+'<small>'+dateAt(next.at)+'</small>' : '—';
        return '<tr><th scope="row"><button type="button" class="text-link" data-ms-story="'+r.story.start+'">'+dateAt(r.story.start)+'</button></th>'+(isRoot ? '' : '<td>'+dateAt(r.at)+'</td><td>'+(r.at-r.from)+' 个交易日</td>')+'<td>'+after+'</td>'+
          [21,63,252].map(h => { const o = r.outcomes[h]; return '<td>'+(o.status === 'complete' ? signed(o.pct)+'<small>回撤 '+pct(o.maxDrawdownPct)+'</small>' : statusName[o.status])+'</td>'; }).join('')+'</tr>';
      }).join('')+'</tbody></table></div>'+
      (total > 1 ? '<div class="ds-pagination"><span>共 '+rows.length+' 段剧情 · 第 '+page+' / '+total+' 页</span><button type="button" class="btn sm" data-ms-action="previous"'+(page === 1 ? ' disabled' : '')+'>上一页</button><button type="button" class="btn sm" data-ms-action="next"'+(page === total ? ' disabled' : '')+'>下一页</button></div>' : '');
  }
  function detailPanel(node) {
    const s = node.stats, p = nodeShare(node);
    const facts = [s.n+' 次'];
    if (p != null) facts.push('占上一步 '+share(p));
    if (s.days.n) facts.push('距上一步中位 '+s.days.median+' 个交易日（'+s.days.min+'–'+s.days.max+'）');
    if (s.open) facts.push(s.open+' 次进行中');
    if (s.gap) facts.push(s.gap+' 次缺连续行情');
    facts.push('从这一步当天收盘起算，价格指数不含分红');
    return '<section class="ds-panel ms-panel ms-detail"><div class="ds-panel-head"><div><p class="ms-crumbs">'+pathOf(node).map(n => esc(n.label)).join('<i aria-hidden="true">→</i>')+'</p><h2>走到这一步之后，指数涨跌多少？</h2><p class="ms-facts">'+facts.map(f => '<span>'+f+'</span>').join('')+'</p></div></div>'+
      forwardTable(node)+
      (node.parent ? '' : '<div class="ms-sub"><h3>什么情况下更容易走哪条路？</h3><p>按起点当天的读数分组，看下一步先走到哪里。</p>'+breakdown()+'</div>')+
      '<div class="ms-sub"><h3>每一次的经过</h3><p>点起点日期查看那一次的走势与各步日期。</p></div>'+storyRows(node)+'</section>';
  }
  function storyModal(start) {
    const story = line.stories.find(s => s.start === start);
    if (!story) return;
    const lastStep = story.steps.at(-1).at, from = Math.max(0,story.start-42), to = Math.min(F.n-1,Math.max(lastStep,story.start)+63);
    const caption = dateAt(story.start)+' 起的'+line.tab+'剧情';
    H.openModal(H.modalTitle(caption,'<span>'+markets[st.market][0]+'</span> · <span>'+esc(line.question)+'</span>')+'<div class="ma-detail ms-story">'+
      chart(from,to,{steps:story.steps,band:[story.start,lastStep]},caption)+
      '<div class="ds-scroll"><table class="ma-table"><thead><tr><th>步骤</th><th>日期</th><th>这一步</th><th>收盘</th><th>MA200</th><th>MA250</th><th>3个月后</th></tr></thead><tbody>'+
      story.steps.map((s,k) => { const o = s.node.records.find(r => r.story === story)?.outcomes[63];
        return '<tr><th scope="row">'+(k+1)+'</th><td>'+dateAt(s.at)+'</td><td>'+esc(s.node.label)+'</td><td>'+price(F.closes[s.at])+'</td><td>'+price(F.ma[200][s.at])+'</td><td>'+price(F.ma[250][s.at])+'</td><td>'+(o?.status === 'complete' ? signed(o.pct) : statusName[o?.status || 'pending'])+'</td></tr>'; }).join('')+
      '</tbody></table></div>'+(story.open ? '<p>这次剧情还在进行，停在「'+esc(story.open.node.label)+'」。</p>' : '')+'</div>');
  }

  function method() {
    return '<details class="ds-method"><summary>剧情怎样判定</summary>'+
      '<p>均线是截至当天最近 200 或 250 个交易日收盘的算术平均。收盘从均线一侧换到另一侧才算跌破或站上，恰好收在线上不算。触及 MA200 看当天盘中最高价是否碰到当天的 MA200；受阻指新一次触及当天收盘仍在 MA200 下方。</p>'+
      '<p>每一步只看接下来先发生哪件事，默认等一年（252 个交易日），注明 21 日、3 个月的分支按对应交易日数等待；期限内都没发生就走「没有发生」或「站稳」分支。所有判断只用当天及以前的价格。</p>'+
      '<p>每次穿越都单独起一段剧情，相邻剧情可能重叠；比例是历史频数，不是下一次的概率。后续涨跌从到达这一步当天的收盘起算，不含分红，也不是可按收盘成交的交易策略。</p>'+
      '<p><a href="https://github.com/jianxieb/fund-data/blob/main/docs/ma-story-method.md" target="_blank" rel="noopener noreferrer">完整方法与核对记录 ↗</a></p></details>';
  }

  function view(helpers) {
    H = helpers; st = readState();
    const head = H.head('MOVING AVERAGE STORYLINES','均线剧情','看纳斯达克100、标普500在 200 日与 250 日均线之间的跌破、反抽与收复，历史上每一步之后先发生什么。');
    if (!closes.has(st.market)) loadCloses(st.market);
    if (!highs.has(st.market)) loadHighs(st.market);
    const slot = closes.get(st.market), highSlot = highs.get(st.market);
    if (slot.error) return head+'<div class="ds-panel ds-loading" role="status">'+esc(slot.error)+' <button type="button" class="text-link" data-ms-action="retry">重新加载</button></div>';
    if (!slot.series || (!highSlot.series && !highSlot.error)) return head+'<div class="ds-panel ds-loading" role="status">正在读取'+markets[st.market][0]+'历史收盘与盘中最高价…</div>';
    const key = st.market+'|'+(highSlot.series ? 'high' : 'close');
    try { if (!results.has(key)) results.set(key,D.study(slot.series,highSeries(st.market,slot.series))); study = results.get(key); }
    catch (e) { return head+'<div class="ds-panel ds-loading" role="status">'+esc(e.message)+'</div>'; }
    F = study.frame;
    line = study.storylines.find(L => L.id === st.line);
    const node = line.nodes.get(st.node) && visible(line.nodes.get(st.node)) ? line.nodes.get(st.node) : line.root;
    st.node = node.id;
    return head+'<div class="ms-controls">'+H.menu('ms-market','研究指数',Object.entries(markets).map(([k,v]) => [k,v[0]]),st.market)+'</div>'+
      (highSlot.error ? '<p class="ds-note" role="status">盘中最高价未载入（'+esc(highSlot.error)+'），触及 MA200 暂按收盘判断。</p>' : '')+
      nowPanel()+tabs()+treePanel()+detailPanel(node)+method();
  }

  document.addEventListener('click',event => {
    const lineButton = event.target.closest('[data-ms-line]');
    if (lineButton) { update({...readState(),line:lineButton.dataset.msLine,node:''}); return; }
    const nodeButton = event.target.closest('[data-ms-node]');
    if (nodeButton) { update({...readState(),node:nodeButton.dataset.msNode}); return; }
    const story = event.target.closest('[data-ms-story]');
    if (story && line) { storyModal(Number(story.dataset.msStory)); return; }
    const button = event.target.closest('[data-ms-action]');
    if (!button || button.disabled) return;
    const action = button.dataset.msAction;
    if (action === 'retry') { const m = readState().market; closes.delete(m); highs.delete(m); results.clear(); H.render(); }
    else if (action === 'previous' && page > 1) { page--; H.render(); }
    else if (action === 'next') { page++; H.render(); }
  });
  window.ChanghengMAStory = {view,choose};
})();
