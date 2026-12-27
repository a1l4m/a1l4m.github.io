{
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const root = document.body.dataset.root || '';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LEVELS = ['Beginner', 'Easy', 'Medium', 'Hard', 'Insane'];
  const EVIDENCE = [['Disk', /disk/i], ['Memory', /memory/i], ['Network', /network/i], ['WSL', /wsl/i]];
  const list = v => (v || '').split(',').map(x => x.trim()).filter(Boolean);
  const caseInfo = typeof labDetails === 'undefined' ? {} : labDetails;

  // Turn the entries of labs/script.js into something easy to sort and filter.
  const labs = typeof gridData === 'undefined' ? [] : gridData.map(g => {
    const get = k => (g.details.find(d => d.startsWith(k + ':')) || '').slice(k.length + 1).trim();
    const [day, mon, year] = g.publishedDate.split(' ');
    const month = MONTHS.indexOf(mon.slice(0, 3)), on = get('Published On'), type = get('Type'), os = get('OS');
    const more = caseInfo[g.title] || {}, dfir = /^(DFIR|IR)\b/.test(type), slug = g.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const file = g.imageSrc.replace(/^\.\//, '');
    return {
      title: g.title, link: g.buttonLink, vip: g.isVIP, on, type, level: get('Difficulty'),
      cta: /lab/i.test(g.buttonText) ? 'Try the lab' : 'See the writeup',
      os: os === 'MAC' ? 'macOS' : os, year: +year, month, day: +day, date: `${+day} ${MONTHS[month]} ${year}`,
      platform: /^(HTB|HackTheBox)/i.test(on) ? 'HackTheBox' : on.split(/\s*[(\[]/)[0],
      // "DFIR - Disk" means an incident response lab worked from a disk.
      category: more.category || (dfir ? 'Incident Response' : type),
      source: dfir ? type.replace(/^\w+\s*-\s*|[()]| Analysis$/g, '').replace(/,\s*/g, ', ') : '',
      kinds: EVIDENCE.filter(t => t[1].test(type)).map(t => t[0]),
      ...Object.fromEntries(['hook', 'scenario', 'evidence', 'tools', 'skills', 'attack', 'writeup'].map(k => [k, (more[k] || '').trim()])),
      hasCase: ['scenario', 'evidence', 'tools', 'skills', 'attack'].some(k => (more[k] || '').trim()),
      slug, page: `${root}labs/lab.html?lab=${slug}`,
      img: `${root}labs/${file}`,
      thumb: `${root}labs/${file.replace(/images\/(.+)\.\w+$/, 'images/thumbs/$1.webp')}`,
    };
  }).sort((a, b) => b.year - a.year || b.month - a.month || b.day - a.day);

  // Covers without a thumbnail fall back to the original file.
  document.addEventListener('error', e => {
    const full = e.target.dataset && e.target.dataset.full;
    if (full) { e.target.removeAttribute('data-full'); e.target.src = full; }
  }, true);
  // The two HackTheBox covers are shield-shaped, so they are shown whole.
  document.addEventListener('load', e => {
    if (e.target.dataset && e.target.dataset.full && e.target.naturalWidth < e.target.naturalHeight * 1.3) e.target.closest('.lab')?.classList.add('badge');
  }, true);

  const find = v => labs.filter(l => v.toLowerCase().split(/\s+/).every(w => [l.title, l.on, l.category, l.type, l.os, l.level, l.date, l.hook, l.tools, l.attack].join(' ').toLowerCase().includes(w)));
  const pic = l => `<img src="${esc(l.thumb)}" data-full="${esc(l.img)}" alt="" loading="lazy">`;
  const facts = l => [l.category, l.source, l.os].filter(Boolean).map(esc).join(', ');
  // A lab with a case file opens it. The others go straight to the platform.
  const goesTo = l => l.hasCase ? `href="${esc(l.page)}"` : `href="${esc(l.link)}" target="_blank" rel="noopener"`;
  const card = l => `<a class="lab" ${goesTo(l)}>
    <div class="pic">${pic(l)}${l.vip ? '<span class="vip">VIP</span>' : ''}</div>
    <div class="t"><h3>${esc(l.title)}</h3><span class="lvl ${esc(l.level)}">${esc(l.level)}</span></div>
    ${l.hook ? `<p class="hook">${esc(l.hook)}</p>` : ''}<p>${facts(l)}</p>
    <p class="go"><span>${l.hasCase ? 'Open case file' : `${l.cta} on ${esc(l.platform)}`}</span><span>${l.date}</span></p></a>`;
  const count = f => { const n = {}; labs.flatMap(f).forEach(k => n[k] = (n[k] || 0) + 1); return n; };

  document.querySelectorAll('[data-lab-count]').forEach(el => el.textContent = labs.length);

  // Hero: a drifting wall of the illustrated covers.
  if ($('#wall')) {
    const art = labs.filter(l => l.platform === 'BlueTeamLabs').slice(0, 34);
    $('#wall').innerHTML = [0, 1, 2, 3, 4, 5].map(c => {
      const col = art.filter((_, i) => i % 6 === c).map(l => `<img src="${esc(l.thumb)}" data-full="${esc(l.img)}" alt="">`).join('');
      return `<div>${col}${col}</div>`;
    }).join('');
  }

  // Home: the newest labs as a short list.
  if ($('#latest')) $('#latest').innerHTML = labs.slice(0, 7).map(l => `<a ${goesTo(l)}><div class="pic">${pic(l)}</div>
    <div><h3>${esc(l.title)}</h3><p>${esc(l.hook || facts(l))}</p></div><span class="lvl ${esc(l.level)}">${esc(l.level)}</span></a>`).join('');

  const posts = typeof researchData === 'undefined' ? [] : researchData.map(p => ({ ...p, link: root + 'research/' + p.path, thumb: root + 'research/' + p.thumbnail,
    day: new Date(p.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) }));
  if ($('#posts')) $('#posts').innerHTML = posts.map(p => `<a class="post" href="${esc(p.link)}"><div class="pic"><img src="${esc(p.thumb)}" alt="" loading="lazy"></div>
    <div class="in"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><p class="meta">${[p.day, p.readTime].filter(Boolean).map(esc).join(', ')}</p></div></a>`).join('');

  // Research page: screenshots from the posts drift behind the title, and every post gets a card.
  if ($('#research')) {
    if ($('#shots')) $('#shots').innerHTML = [0, 1, 2, 3, 4, 5].map(c => {
      const col = Array.from({ length: 18 }, (_, i) => i).filter(i => i % 6 === c).map(i => `<img src="wall/${String(i + 1).padStart(2, '0')}.webp" alt="">`).join('');
      return `<div>${col.repeat(4)}</div>`;
    }).join('');
    $('#research').innerHTML = posts.map(p => `<a href="${esc(p.link)}"><div class="pic"><img src="${esc(p.thumb)}" alt="" style="object-position:${esc(p.focus || '50% 40%')}"></div>
      <div class="in"><h2>${esc(p.title).replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1\u2011')}</h2><p>${esc(p.description)}</p>
      <div class="go"><b>Read the research</b><span>${[p.day, p.readTime].filter(Boolean).map(esc).join(', ')}</span></div></div></a>`).join('');
  }

  // Case file page: labs/lab.html?lab=name
  if ($('#case')) {
    const l = labs.find(l => l.slug === new URLSearchParams(location.search).get('lab'));
    if (!l) $('#case').innerHTML = '<div class="title"><h1>Lab not found</h1><p><a href="index.html">See all labs</a></p></div>';
    else {
      document.title = `${l.title}, DFIR lab by a1l4m`;
      const chips = (name, items) => items.length ? `<section class="tile"><h2>${name}</h2><ul class="tags">${items.join('')}</ul></section>` : '';
      const li = t => `<li>${esc(t)}</li>`;
      const attack = t => { const id = (t.match(/^T\d{4}(\.\d{3})?/) || [])[0]; return id ? `<li><a href="https://attack.mitre.org/techniques/${id.replace('.', '/')}/" target="_blank" rel="noopener">${esc(t)}</a></li>` : li(t); };
      const lines = (name, items) => items.length ? `<section class="tile"><h2>${name}</h2><ul class="lines">${items.map(li).join('')}</ul></section>` : '';
      const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
      const like = labs.filter(x => x !== l).map(x => [x, (x.category === l.category) + (x.os === l.os) + 2 * x.kinds.some(k => l.kinds.includes(k))]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
      $('#case').innerHTML = `<header class="case">
          <div><a class="back" href="index.html">All labs</a><h1>${esc(l.title).replace(/([a-z])(?=[A-Z])/g, '$1<wbr>')}</h1>${l.hook ? `<p>${esc(l.hook)}</p>` : ''}
            <div class="row"><a class="btn" href="${esc(l.link)}" target="_blank" rel="noopener">${l.cta}${l.cta === 'Try the lab' ? ' on ' + esc(l.platform) : ''}</a>${/^https?:/.test(l.writeup) ? `<a class="btn glass" href="${esc(l.writeup)}" target="_blank" rel="noopener">Read a writeup</a>` : ''}</div></div>
          <div class="pic">${pic(l)}${l.vip ? '<span class="vip">VIP</span>' : ''}</div></header>
        <dl class="facts">${row('Category', esc(l.category))}${row('Evidence', esc(l.source))}${row('System', esc(l.os))}${row('Difficulty', `<span class="${esc(l.level)} lvl">${esc(l.level)}</span>`)}${row('Platform', esc(l.on))}${row('Released', l.date)}</dl>
        <div class="file">${l.scenario ? `<section class="story"><h2>Scenario</h2>${l.scenario.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('')}</section>` : ''}
          <div class="parts">${lines('What you get', list(l.evidence))}${lines('What you practise', list(l.skills))}${chips('Tools', list(l.tools).map(li))}${chips('ATT&amp;CK', list(l.attack).map(attack))}</div></div>
        <section class="like"><h2>Similar labs</h2><div class="grid">${like.map(card).join('')}</div></section>`;
    }
  }

  // The cover you click grows into the cover of the page it opens.
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a.lab, a.post, .sheets a, .rows a');
    if (!a || a.target) return;
    document.querySelectorAll('.pic, .cover img').forEach(x => x.style.viewTransitionName = 'none');
    $('.pic', a).style.viewTransitionName = 'cover';
  });

  const byType = count(l => l.category), byPlace = count(l => l.platform);
  const types = Object.keys(byType).sort((a, b) => byType[b] - byType[a]);
  // Home: each category opens the labs page with that filter on.
  if ($('#cats')) $('#cats').innerHTML = types.map(t => `<a href="labs/index.html?type=${encodeURIComponent(t)}">${esc(t)} <b>${byType[t]}</b></a>`).join('');

  const form = $('#filters');
  if (form) {
    $('#chips').innerHTML = [['', 'All labs', labs.length], ...types.map(t => [t, t, byType[t]])]
      .map(([v, t, n], i) => `<label><input type="radio" name="type" value="${v}"${i ? '' : ' checked'}><span>${t} <small>${n}</small></span></label>`).join('');
    const fill = (name, list) => list.forEach(v => form[name].add(new Option(v, v)));
    fill('platform', Object.keys(byPlace));
    fill('evidence', EVIDENCE.map(t => t[0]).filter(t => labs.some(l => l.kinds.includes(t))));
    fill('os', [...new Set(labs.map(l => l.os))].sort());
    fill('level', LEVELS.filter(v => labs.some(l => l.level === v)));

    // Summary of all labs. Each name under a bar sets that filter.
    const byLevel = count(l => l.level);
    const sum = (id, name, n, keys, cls) => {
      $(id).innerHTML = `<div class="split" aria-hidden="true">${keys.map((k, i) => `<i class="${cls(k, i)}" style="flex-grow:${n[k]}"></i>`).join('')}</div>
        <ul>${keys.map((k, i) => `<li><button type="button" class="${cls(k, i)}" value="${esc(k)}">${esc(k)} <b>${n[k]}</b></button></li>`).join('')}</ul>`;
      $(id).addEventListener('click', e => {
        const b = e.target.closest('button');
        if (b) { form[name].value = b.value; show(); }
      });
    };
    sum('#covers', 'type', byType, types, (k, i) => 'k' + i % 6);
    sum('#levels', 'level', byLevel, LEVELS.filter(k => byLevel[k]), k => esc(k));

    // Filters live in the address, so a filtered view can be linked to.
    const start = new URLSearchParams(location.search);
    for (const n of ['q', 'platform', 'evidence', 'os', 'level']) { form[n].value = start.get(n) || ''; if (form[n].selectedIndex === -1) form[n].value = ''; }
    for (const r of form.type) if (r.value === start.get('type')) r.checked = true;

    const show = () => {
      const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
      const hits = (f.q ? find(f.q) : labs).filter(l => (!f.platform || l.platform === f.platform) && (!f.type || l.category === f.type) && (!f.evidence || l.kinds.includes(f.evidence)) &&
        (!f.os || l.os === f.os) && (!f.level || l.level === f.level));
      $('#labs').innerHTML = [...new Set(hits.map(l => l.year))].map(y => {
        const of = hits.filter(l => l.year === y);
        return `<div class="yr"><h2>${y}</h2><span>${of.length} ${of.length === 1 ? 'lab' : 'labs'}</span></div><div class="grid">${of.map(card).join('')}</div>`;
      }).join('');
      const on = Object.entries(f).filter(e => e[1]);
      $('#count').textContent = !hits.length ? 'No labs match these filters.' : on.length ? `${hits.length} of ${labs.length} labs` : `${labs.length} labs, newest first`;
      $('#clear').hidden = !on.length;
      try { history.replaceState(null, '', on.length ? '?' + new URLSearchParams(on) : location.pathname); } catch {}
    };
    form.addEventListener('input', show);
    form.addEventListener('submit', e => e.preventDefault());
    $('#clear').addEventListener('click', () => { for (const n of ['q', 'platform', 'evidence', 'os', 'level']) form[n].value = ''; form.type[0].checked = true; show(); form.q.focus(); });
    show();
  }

  // Quick search over labs and research, from any page (Ctrl K or the search button).
  const box = $('#find');
  if (box) {
    const input = $('input', box), list = $('ul', box);
    let at = 0;
    const pick = n => { const a = [...list.querySelectorAll('a')]; if (!a.length) return; at = (n + a.length) % a.length; a.forEach((x, i) => x.classList.toggle('on', i === at)); a[at].scrollIntoView({ block: 'nearest' }); };
    const fillList = () => {
      const q = input.value.trim(), row = (href, img, t, s, out) => `<li><a href="${esc(href)}"${out ? ' target="_blank" rel="noopener"' : ''}>${img}<span>${esc(t)}<small>${esc(s)}</small></span></a></li>`;
      const p = posts.filter(p => (p.title + ' ' + p.description).toLowerCase().includes(q.toLowerCase()));
      const l = q ? find(q) : labs.slice(0, 6);
      list.innerHTML = p.map(x => row(x.link, `<img src="${esc(x.thumb)}" alt="">`, x.title, 'Research, ' + x.day)).join('') +
        l.map(x => row(x.hasCase ? x.page : x.link, pic(x), x.title, `${x.category}, ${x.level}`, !x.hasCase)).join('') || '<li class="none">Nothing found.</li>';
      pick(0);
    };
    const open = () => { if (box.open) return; input.value = ''; box.showModal(); fillList(); input.focus(); };
    $('#open-find').addEventListener('click', open);
    $('.ask')?.addEventListener('click', open);
    addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } });
    input.addEventListener('input', fillList);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pick(at + (e.key === 'ArrowDown' ? 1 : -1)); }
      if (e.key === 'Enter') { e.preventDefault(); list.querySelectorAll('a')[at]?.click(); }
    });
    box.addEventListener('click', e => { if (e.target === box || e.target.closest('a')) box.close(); });
  }

  // Articles: copy buttons and the current section in the contents list.
  document.querySelectorAll('.code').forEach(box => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText($('code', box).textContent); b.textContent = 'Copied'; }
      catch { b.textContent = 'Copy failed'; }
      setTimeout(() => b.textContent = 'Copy', 1600);
    });
    box.append(b);
  });
  const toc = $('.toc');
  if (toc) {
    if (matchMedia('(max-width:1000px)').matches) $('details', toc).open = false;
    const links = [...toc.querySelectorAll('a')], heads = links.map(a => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let i = 0;
      heads.forEach((h, n) => { if (h && h.getBoundingClientRect().top < 140) i = n; });
      links.forEach((a, n) => a.classList.toggle('now', n === i));
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }
}
