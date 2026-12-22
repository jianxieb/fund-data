/* 投资流派: a gallery of strategies, one profile per person, the rules side by side, and one question answered nine ways.
   Tabs, people and situations are plain links, so the address, the back button and a new tab all work without extra code. */
(function () {
  'use strict';
  const D = window.INVESTING_STYLES, M = window.ChanghengInvestingStylesModel, A = window.ChanghengInvestingStylesArt;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const byId = Object.fromEntries(D.people.map(p => [p.id, p]));
  const holdName = Object.fromEntries(D.holds), dropName = Object.fromEntries(D.drops);
  const groupName = Object.fromEntries(D.groups.map(g => [g.id, g.name]));
  const ruleNames = [['look','看什么'],['buy','什么时候买'],['size','买多少'],['fall','跌了怎么办'],['sell','什么时候卖'],['keep','拿多久']];
  // Each tab reopens the person or situation last looked at.
  const last = { who:D.people[0].id, id:D.situations[0].id };

  const to = state => M.viewHash(state);
  const years = p => p.died ? p.born + '–' + p.died : '生于 ' + p.born + ' 年';
  const source = id => `<a class="is-src" href="${esc(D.sources[id][1])}" target="_blank" rel="noopener noreferrer">${esc(D.sources[id][0])}</a>`;
  const list = items => '<ul>' + items.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';

  function tabs(view) {
    const items = [['all','全部流派'],['people','人物详解'],['rules','规则对照'],['cases','同题作答']];
    return `<nav class="is-tabs" aria-label="投资流派内容">${items.map(([id, name]) => `<a id="is-tab-${id}" href="${to({ view:id, ...last })}"${view === id ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  }

  function gallery() {
    const card = p => `<a class="is-card" id="is-card-${p.id}" href="${to({ view:'people', who:p.id })}"><div class="is-card-art">${A.draw(p.id, { mini:true })}</div><h3>${esc(p.school)}</h3><div class="is-card-who">${esc(p.name)}</div><p>${esc(p.line)}</p><dl><div><dt>拿多久</dt><dd>${holdName[p.hold]}</dd></div><div><dt>跌了</dt><dd>${dropName[p.drop]}</dd></div></dl></a>`;
    return D.groups.map(g => `<section class="is-group is-${g.id}" aria-labelledby="is-group-${g.id}"><header><h2 id="is-group-${g.id}">${g.name}</h2><p>${g.claim}</p></header><div class="is-cards">${D.people.filter(p => p.group === g.id).map(card).join('')}</div></section>`).join('');
  }

  function profile(id) {
    const p = byId[id], at = D.people.indexOf(p), other = byId[p.foil[0]];
    const near = (person, word) => person ? `<a id="is-${word === '上一位' ? 'prev' : 'next'}" href="${to({ view:'people', who:person.id })}"><small>${word}</small><b>${esc(person.short)} · ${esc(person.school)}</b></a>` : '<span></span>';
    const people = D.groups.map(g => `<section class="is-${g.id}"><h3>${g.name}</h3>${D.people.filter(x => x.group === g.id).map(x => `<a id="is-who-${x.id}" href="${to({ view:'people', who:x.id })}"${x === p ? ' aria-current="true"' : ''}><b>${esc(x.short)}</b><small>${esc(x.school)}</small></a>`).join('')}</section>`).join('');
    const stat = ([value, label, note, src]) => `<div class="is-stat"><strong>${esc(value)}</strong><p>${esc(label)}</p><small>${esc(note)}</small>${source(src)}</div>`;
    const story = (title, [name, text, src], cls) => `<section class="is-story ${cls}"><h3>${title}</h3><h4>${esc(name)}</h4><p>${esc(text)}</p>${source(src)}</section>`;
    const tool = p.tool ? `<a class="is-tool" href="${esc(p.tool[0])}"${p.tool[2] ? ` data-home-tab="${p.tool[2]}"` : ''}><div>用数据看看</div><p>${esc(p.tool[1])}</p><i aria-hidden="true">→</i></a>` : '';
    return `<div class="is-layout"><aside class="is-people" aria-label="选择人物">${people}</aside><article class="is-profile is-${p.group}" aria-labelledby="is-title">
      <header class="is-intro"><div><div class="is-kind">${groupName[p.group]}</div><h2 id="is-title">${esc(p.school)}</h2><div class="is-name"><b>${esc(p.name)}</b><span class="is-original" translate="no">${esc(p.en)}</span><span>${years(p)}</span><span>${esc(p.role)}</span></div><p class="is-say">${esc(p.line)}</p><p class="is-why">${esc(p.why)}</p><div class="is-peers"><div>同一路的人</div><p>${esc(p.peers)}</p></div></div>
        <blockquote class="is-quote"><p>${esc(p.quote[0])}</p><p class="is-original" lang="en" translate="no">${esc(p.quote[1])}</p><footer>${source(p.quote[2])}${p.quoteNote ? `<small>${esc(p.quoteNote)}</small>` : ''}</footer></blockquote></header>
      <div class="is-half"><figure class="is-figure"><h3>一张图看懂</h3>${A.draw(p.id, { label:esc(p.school) + '示意图' })}<figcaption>${esc(A.basis(p.id))}</figcaption></figure>
        <section class="is-rules"><h3>买卖规则</h3><dl>${ruleNames.map(([key, name]) => `<div><dt>${name}</dt><dd>${esc(p.rules[key])}</dd></div>`).join('')}</dl>${tool}</section></div>
      <div class="is-half"><section class="is-pair"><h3>关键数字</h3>${p.stats.map(stat).join('')}</section><div class="is-half">${story('经典一幕', p.deal, 'is-deal')}${story('栽过的跟头', p.fail, 'is-fail')}</div></div>
      <div class="is-half"><section class="is-pair"><div><h3>值得学</h3>${list(p.can)}</div><div><h3>学不来</h3>${list(p.cannot)}</div></section>
        <a class="is-foil is-${other.group}" id="is-foil" href="${to({ view:'people', who:other.id })}"><div><h3>谁和他相反</h3><div class="is-foil-who"><b>${esc(other.short)}</b><small>${esc(other.school)}</small></div><p>${esc(p.foil[1])}</p></div>${A.draw(other.id, { mini:true })}</a></div>
      <details class="is-sources"><summary>这一页的来源</summary><div>${M.sourcesOf(p).map(source).join('')}</div></details>
      <nav class="is-near" aria-label="上一位和下一位">${near(D.people[at - 1], '上一位')}${near(D.people[at + 1], '下一位')}</nav></article></div>`;
  }

  function rules() {
    const chip = p => `<a class="is-chip is-${p.group}" id="is-chip-${p.id}" href="${to({ view:'people', who:p.id })}" title="${esc(p.school)}">${esc(p.short)}</a>`;
    const map = `<div class="is-map" role="table" aria-label="拿多久与跌了怎么办"><div class="is-map-row" role="row"><div class="is-map-corner" role="columnheader"><div>跌了怎么办</div><div>拿多久</div></div>${D.drops.map(([, name]) => `<div class="is-map-head" role="columnheader">${name}</div>`).join('')}</div>${D.holds.map(([hold, name]) => `<div class="is-map-row" role="row"><div class="is-map-side" role="rowheader">${name}</div>${D.drops.map(([drop]) => { const here = M.cell(D.people, hold, drop); return `<div class="is-map-cell${here.length ? ' is-full' : ''}" role="cell">${here.map(chip).join('')}</div>`; }).join('')}</div>`).join('')}</div>`;
    const row = p => `<tr><th scope="row"><a id="is-row-${p.id}" href="${to({ view:'people', who:p.id })}"><b>${esc(p.short)}</b><small>${esc(p.school)}</small></a></th>${ruleNames.map(([key]) => `<td>${esc(p.rules[key])}</td>`).join('')}</tr>`;
    return `<section class="is-panel"><header class="is-lead"><div><h2>拿得越久，越不怕跌；拿得越短，跑得越快</h2><p>位置按各人公开说过的规则定，同一个人不同时期也会变。</p></div><div class="is-legend">${D.groups.map(g => `<div class="is-${g.id}">${g.name}</div>`).join('')}</div></header>${map}<div class="is-warning"><p>最怕混着用：按趋势买进去，跌了又说自己是长期投资。</p><p>利弗莫尔写过：“绝不能让投机变成投资。”</p>${source('livermore1940')}</div></section>
      <section class="is-panel"><header class="is-lead"><div><h2>十八套规则放在一起</h2></div></header><div class="is-table-wrap" tabindex="0" role="region" aria-label="十八套规则"><table class="is-table"><thead><tr><th scope="col">人物</th>${ruleNames.map(([, name]) => `<th scope="col">${name}</th>`).join('')}</tr></thead>${D.groups.map(g => `<tbody class="is-${g.id}"><tr class="is-table-group"><th scope="rowgroup" colspan="7"><div>${g.name}</div></th></tr>${D.people.filter(p => p.group === g.id).map(row).join('')}</tbody>`).join('')}</table></div></section>`;
  }

  function cases(id) {
    const now = D.situations.find(s => s.id === id);
    const answer = ([who, text, src, guess]) => { const p = byId[who]; return `<div class="is-answer is-${p.group}"><a class="is-answer-who" id="is-answer-${who}" href="${to({ view:'people', who })}"><b>${esc(p.short)}</b><small>${esc(p.school)}</small></a><p>${esc(text)}</p><div class="is-answer-src">${source(src)}${guess ? '<b class="is-guess">推断</b>' : ''}</div></div>`; };
    return `<nav class="is-cases" aria-label="选择情形">${D.situations.map(s => `<a id="is-case-${s.id}" href="${to({ view:'cases', id:s.id })}"${s === now ? ' aria-current="true"' : ''}>${A.scene(s.id)}<div>${esc(s.name)}</div></a>`).join('')}</nav>
      <header class="is-lead"><div><h2>${esc(now.name)}，他们会怎么做？</h2><p>${esc(now.point)}</p></div></header>
      <div class="is-board">${now.columns.map(([name, answers]) => `<section><h3>${esc(name)}</h3>${answers.map(answer).join('')}</section>`).join('')}</div>
      <p class="is-foot">按他们公开说过的话和规则转述，不是原话。标“推断”的，是从规则推出来的。</p>`;
  }

  // The list of people and the row of situations scroll on small screens; bring the current one into view.
  function reveal() {
    document.querySelectorAll('.is-people,.is-cases').forEach(list => {
      const item = list.querySelector('[aria-current]'); if (!item) return;
      const box = list.getBoundingClientRect(), at = item.getBoundingClientRect();
      if (at.left < box.left || at.right > box.right) list.scrollLeft += at.left - box.left - (box.width - at.width) / 2;
      if (at.top < box.top || at.bottom > box.bottom) list.scrollTop += at.top - box.top - (box.height - at.height) / 2;
    });
  }

  function view(H) {
    const state = M.viewFromHash(location.hash, D) || { view:'all' };
    if (state.who) last.who = state.who;
    if (state.id) last.id = state.id;
    if (state.view === 'people' || state.view === 'cases') window.requestAnimationFrame?.(reveal);
    const body = state.view === 'people' ? profile(state.who) : state.view === 'rules' ? rules() : state.view === 'cases' ? cases(state.id) : gallery();
    return H.head('INVESTING STYLES', '投资流派', '每个流派请一位代表人物：他信什么、怎么买卖、赚过多少，又在哪里栽过跟头。', `<span class="is-checked">${D.people.length} 位人物 · 资料核对至 ${D.checkedAt}</span>`) + tabs(state.view) + `<div class="is-body">${body}</div>`;
  }

  window.ChanghengInvestingStyles = { view };
})();
