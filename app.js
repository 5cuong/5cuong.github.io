/* Khung hiển thị portfolio. Toàn bộ nội dung lấy từ window.CONTENT (data/content.js hoặc data/content.example.js). */
{
const D = window.CONTENT || {};
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const V = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (i) => String(i + 1).padStart(2, '0');
const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

/* ---------- biểu tượng mạng xã hội (svg, màu thương hiệu) ---------- */
const ICON = {
  linkedin: ['#0A66C2', '0 0 448 512', 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z'],
  github: ['#181717', '0 0 16 16', 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z'],
  facebook: ['#1877F2', '0 0 512 512', 'M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z'],
  tiktok: ['#111111', '0 0 448 512', 'M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z']
};
const ico = (k) => { const i = ICON[k]; return i ? `<span class="ico" style="color:${i[0]}" aria-hidden="true"><svg viewBox="${i[1]}" fill="currentColor"><path d="${i[2]}"/></svg></span>` : ''; };

/* ---------- đầu trang ---------- */
const P0 = D.profile || {};
if (D.meta) { document.title = D.meta.title || document.title; const m = document.querySelector('meta[name=description]'); if (m) m.content = D.meta.description || ''; }
if (D.demo) document.body.insertAdjacentHTML('afterbegin', `<p class="demo">${esc(D.demo)}</p>`);
set('#logo', `${esc(P0.logo || '')}<span>.</span>`);
document.querySelectorAll('.cvlink').forEach((a) => { if (P0.cv) a.href = P0.cv; else a.remove(); });
set('#ph', (P0.photo ? `<img src="${esc(P0.photo)}" alt="Ảnh chân dung ${esc(P0.name)}">` : `<span class="av" aria-hidden="true">${esc((P0.name || '?').split(' ').pop()[0])}</span>`) +
  `<div><div class="n">${esc(P0.name)}</div><div class="s"><span class="dot"></span>${esc(P0.status)}</div></div>`);
set('#headline', `${esc(P0.title)} <em>${esc(P0.titleAccent || '')}</em>`);
set('#lead', Array.isArray(P0.lead) ? `<ul>${P0.lead.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : `<p>${esc(P0.lead || '')}</p>`);
set('#facts', (P0.facts || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join(''));
const SOC = (D.contact && D.contact.socials) || [];
const socBtns = SOC.map((s) => `<a class="soc" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${ico(s.icon)}</a>`).join('');
set('#socs1', socBtns); set('#socs2', socBtns);
set('#tl', (D.experience || []).map((e) => `<div class="${e.now ? 'now' : ''}"><b>${esc(e.role)}</b><span>${esc(e.where)}</span><i>${esc(e.time)}</i></div>`).join(''));

/* ---------- nền sóng hạt ---------- */
if (window.initParticles) initParticles(document.getElementById('bg'));

/* ---------- radar ---------- */
const AX = (D.radar && D.radar.axes) || [];
function drawRadar() {
  const svg = $('#rd'); if (!AX.length) { svg.closest('.radar').hidden = true; return; }
  const R = 92, cx = 120, cy = 108, mx = D.radar.max || Math.max(...AX.map((a) => a[1]));
  svg.setAttribute('viewBox', '0 0 240 216');
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / AX.length; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  let h = '';
  for (let k = 1; k <= 3; k++) h += `<polygon points="${AX.map((_, i) => pt(i, R * k / 3).join(',')).join(' ')}" fill="none" stroke="${V('--line2')}"/>`;
  AX.forEach((a, i) => { const [x, y] = pt(i, R), [lx, ly] = pt(i, R + 11); h += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${V('--line')}"/><text x="${lx}" y="${ly + 4}" font-size="11" fill="${V('--dim')}" text-anchor="middle" font-family="JetBrains Mono,monospace">${i + 1}</text>`; });
  h += `<polygon points="${AX.map((a, i) => pt(i, R * a[1] / mx).join(',')).join(' ')}" fill="${V('--acbg')}" stroke="${V('--ac')}" stroke-width="2"/>`;
  AX.forEach((a, i) => { const [x, y] = pt(i, R * a[1] / mx); h += `<circle cx="${x}" cy="${y}" r="4.5" fill="${V('--ac')}"><title>${esc(a[0])}: ${a[1]}</title></circle>`; });
  svg.innerHTML = h;
  set('#rdl', AX.map((a, i) => `<li><span class="mono">${i + 1}</span>${esc(a[0])}<i style="width:${a[1] / mx * 60}px"></i><b>${a[1]}</b></li>`).join(''));
  set('#rdc', esc(D.radar.caption));
}
drawRadar();

/* ---------- pipeline chạy thử ---------- */
const PL = D.pipeline || { steps: [] };
set('#pfile', esc(PL.file));
set('#steps', PL.steps.map((s, i) => (i ? '<span class="arr" aria-hidden="true">→</span>' : '') + `<div class="st ok"><b>${esc(s[0])}</b><small>${esc(s[1])}</small></div>`).join(''));
set('#trace', esc(PL.trace));
$('#runb').addEventListener('click', () => {
  const sts = [...document.querySelectorAll('.st')], tr = $('#trace'), ps = $('#pst');
  sts.forEach((x) => x.classList.remove('ok')); tr.style.opacity = 0; ps.textContent = '● đang chạy';
  sts.forEach((x, i) => setTimeout(() => x.classList.add('ok'), 380 * (i + 1)));
  setTimeout(() => { tr.style.opacity = 1; ps.textContent = '● đã chạy'; }, 380 * (sts.length + 1));
});
set('#metrics', (D.metrics || []).map((m, i) => `<div><b class="${i ? '' : 'ac'}">${esc(m[0])}</b><span>${esc(m[1])}</span></div>`).join(''));
const tkh = (D.ticker || []).map((t) => `<span><b>${esc(t[0])}</b>${esc(t[1])}</span>`).join('');
set('#tk', tkh + tkh.replace(/<span>/g, '<span aria-hidden="true">'));

/* ---------- sơ đồ SVG ---------- */
function diagram(key, mini, mob) {
  const full = (D.diagrams || {})[key]; if (!full) return '';
  const spec = mob ? { ...full.mobile, label: full.label } : full;
  const id = (mini ? 't' : mob ? 'n' : 'm') + key;
  let g = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${V('--dim')}"/></marker></defs>`;
  (spec.edges || []).forEach(([x1, y1, x2, y2, v]) => {
    const cp = v ? `${x1} ${(y1 + y2) / 2},${x2} ${(y1 + y2) / 2}` : `${(x1 + x2) / 2} ${y1},${(x1 + x2) / 2} ${y2}`;
    g += `<path d="M${x1} ${y1} C${cp},${x2} ${y2}" fill="none" stroke="${V('--dim')}" stroke-width="1.4" marker-end="url(#${id})"/>`;
  });
  if (spec.wave) {
    spec.wave.bars.forEach((h, i) => { g += `<rect x="${12 + i * 7}" y="${125 - h * .6}" width="4" height="${h * 1.2}" rx="2" fill="${V('--ac')}" opacity="${.35 + (i % 4) * .15}"/>`; });
    g += `<text x="80" y="200" text-anchor="middle" font-size="12" fill="${V('--dim')}" font-family="DM Sans,sans-serif">${esc(spec.wave.label)}</text>`;
  }
  (spec.nodes || []).forEach(([x, y, w, h, t, s, k]) => {
    const st = k === 'hot' ? V('--ac') : k === 'warm' ? V('--warm') : V('--line2');
    const fl = k === 'hot' ? 'rgba(180,88,47,.10)' : 'rgba(255,252,248,.92)';
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="${fl}" stroke="${st}" stroke-width="1.2"/>`;
    g += `<text x="${x + w / 2}" y="${y + h / 2 + (s ? -3 : 5)}" text-anchor="middle" font-size="14" font-weight="600" fill="${V('--tx')}" font-family="DM Sans,Inter,sans-serif">${esc(t)}</text>`;
    if (s) g += `<text x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle" font-size="11.5" fill="${V('--mu')}" font-family="DM Sans,Inter,sans-serif">${esc(s)}</text>`;
  });
  if (mini) return `<span class="im tdg" aria-hidden="true"><svg viewBox="0 0 ${spec.w || 700} ${spec.h || 250}">${g}</svg></span>`;
  return `<div class="dg ${mob ? 'mob' : 'dsk' + (full.mobile ? ' alt' : '')}"><svg viewBox="0 0 ${spec.w || 700} ${spec.h || 250}" role="img" aria-label="${esc(spec.label)}">${g}</svg></div>`;
}
const num = (v, d) => v.toFixed(d).replace('.', ',');
function block(b) {
  if (b.diagram) return diagram(b.diagram) + ((D.diagrams[b.diagram] || {}).mobile ? diagram(b.diagram, 0, 1) : '');
  if (b.bars) {
    const B = b.bars;
    return `<div class="bars"><div class="t">${esc(B.title)}</div>${B.rows.map(([l, v, k]) => `<div class="bar"><span>${esc(l)}</span><i class="${k || ''}" style="width:${(v / B.max * 100).toFixed(1)}%"></i><em>${num(v, B.dec ?? 2)}</em></div>`).join('')}</div>`;
  }
  if (b.images) return `<div class="imgs" style="${b.cols ? 'grid-template-columns:' + b.cols + ';' : ''}${b.maxw ? 'max-width:' + b.maxw : ''}">${b.images.map(([src, alt, cap]) => `<figure><button class="zoom" type="button" aria-label="Phóng to ảnh: ${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`).join('')}</div>`;
  return '';
}

/* ---------- xem ảnh lớn ---------- */
const lb = document.createElement('dialog'); lb.className = 'lb'; lb.setAttribute('aria-label', 'Xem ảnh lớn'); document.body.append(lb);
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.x')) lb.close(); });
document.addEventListener('click', (e) => {
  const z = e.target.closest('.zoom'); if (!z) return; const im = z.querySelector('img');
  lb.innerHTML = `<figure><img src="${esc(im.getAttribute('src'))}" alt="${esc(im.alt)}"><figcaption>${esc(im.alt)}</figcaption></figure><button class="x" type="button" aria-label="Đóng">✕</button>`; lb.showModal();
});

/* ---------- dự án ---------- */
const G = D.groups || {};
const P = D.projects || [];
set('#pintro', esc(D.projectsIntro));
let cur = 0;
function show(i) {
  cur = i; const p = P[i]; if (!p) return;
  set('#info', `<div class="num">${pad(i)} / ${P.length} · ${esc(G[p.group])}</div><h3>${esc(p.title)}</h3><div class="role">${esc(p.role)}</div>
    <div class="pr"><div><h4>Bài toán</h4><p>${esc(p.problem)}</p></div><div><h4>Cách làm</h4><ol>${p.steps.map((s) => `<li><b>${esc(s[0])}</b> ${esc(s[1])}</li>`).join('')}</ol></div></div>
    <div class="tags">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
    ${p.repo || p.demo ? `<div class="plinks">${p.repo ? `<a class="btn p" href="${esc(p.repo)}" target="_blank" rel="noopener"><span class="ico" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></span>Xem code ↗</a>` : ''}${p.demo ? `<a class="btn g trial" href="${esc(p.demo)}" target="_blank" rel="noopener" title="Mở trang mô phỏng: pipeline chạy từng bước, có thể tự thử"><span class="ico" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.8v10.4a.6.6 0 0 0 .9.5l8.4-5.2a.6.6 0 0 0 0-1L4.9 2.3a.6.6 0 0 0-.9.5z"/></svg></span>Chạy thử ↗</a>` : ''}</div>` : ''}`);
  set('#stage', `<div class="cap">${esc(p.caption)}</div><div class="vis">${(p.blocks || []).map(block).join('')}</div><div class="kp">${(p.kpis || []).map((k, j) => `<div><b class="${j ? '' : 'ac'}">${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>`);
  document.querySelectorAll('.th').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
  setFlow(i);
}
/* hình minh hoạ nhỏ cho ô chưa có ảnh: vẽ đúng nội dung dự án */
const ART = {
  slam: '<path class="s d" d="M4 58 C22 58 26 32 44 32"/><circle class="f" cx="4" cy="58" r="2.2"/><circle class="f" cx="20" cy="55" r="2.2"/><circle class="f" cx="32" cy="42" r="2.2"/>' +
    '<path class="k" d="M74 32 L94 22 L94 42Z"/><path class="k" d="M46 32 L28 23 L28 41Z"/><path class="k" d="M60 25 L51 8 L69 8Z"/><path class="k" d="M60 39 L51 56 L69 56Z"/>' +
    '<rect class="c" x="46" y="25" width="28" height="14" rx="4"/><circle class="f" cx="74" cy="32" r="1.8"/><circle class="f" cx="46" cy="32" r="1.8"/><circle class="f" cx="60" cy="25" r="1.8"/><circle class="f" cx="60" cy="39" r="1.8"/>' +
    '<path class="s d" d="M96 32 C104 32 108 20 116 14"/><circle class="w" cx="116" cy="14" r="2.6"/>',
  speaker: [8, 16, 26, 12, 30, 20, 10, 24, 34, 18].map((h, i) => `<rect class="f" x="${6 + i * 5.5}" y="${32 - h / 2}" width="3" height="${h}" rx="1.5" opacity="${.45 + (i % 3) * .2}"/>`).join('') +
    '<path class="l" d="M66 32 H80 M76 28 L80 32 L76 36"/><circle class="f" cx="98" cy="23" r="8"/><path class="f" d="M84 52 Q98 30 112 52Z"/>',
  rag: '<rect class="c" x="8" y="6" width="34" height="52" rx="4"/><text x="18" y="20">§</text><path class="l" d="M24 17 H36 M14 28 H36 M14 36 H36 M14 44 H30"/>' +
    '<path class="l" d="M46 32 H54 M51 29 L54 32 L51 35"/><rect class="c" x="58" y="14" width="24" height="8" rx="2"/><rect class="k" x="58" y="28" width="24" height="8" rx="2"/><rect class="c" x="58" y="42" width="24" height="8" rx="2"/>' +
    '<circle class="s" cx="100" cy="28" r="10"/><path class="s" d="M107 35 L115 43"/>',
  agent: [8, 20, 32, 44, 56].map((y) => `<path class="l" d="M40 32 L74 ${y} M82 ${y} L100 32"/><circle class="c" cx="78" cy="${y}" r="4"/>`).join('') +
    '<circle class="f" cx="34" cy="32" r="9"/><path class="l" d="M4 32 H24"/><circle class="w" cx="106" cy="32" r="9"/><path d="M101.5 32 L105 35.5 L111 29" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  react: '<rect class="c" x="4" y="22" width="22" height="18" rx="5"/><text x="15" y="35">?</text><path class="l" d="M28 31 H38"/>' +
    '<circle class="l d" cx="60" cy="32" r="20"/><path class="f" d="M77 20 l2 6 -6 -1z"/><path class="f" d="M61 52 l-6 -3 5 -3z"/><path class="f" d="M42 23 l3 -5 2 6z"/>' +
    '<circle class="f" cx="60" cy="12" r="7"/><circle class="c" cx="77" cy="42" r="7"/><circle class="c" cx="43" cy="42" r="7"/><text x="60" y="15" style="fill:#fff">T</text><text x="77" y="45">A</text><text x="43" y="45">O</text>' +
    '<path class="l" d="M84 31 H94"/><circle class="w" cx="106" cy="31" r="9"/><path d="M101.5 31 L105 34.5 L111 28" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
};
const thumbDg = (p) => { if (p.thumb && ART[p.thumb.art]) return `<span class="im art" aria-hidden="true"><svg viewBox="0 0 120 64">${ART[p.thumb.art]}</svg></span>`; const b = (p.blocks || []).find((x) => x.diagram); return b ? diagram(b.diagram, 1) : ''; };
set('#thumbs', P.map((p, i) => `<button class="th" data-i="${i}" data-g="${esc(p.group)}" aria-pressed="false">${p.thumb && p.thumb.img ? `<img src="${esc(p.thumb.img)}" alt="" loading="lazy" style="${p.thumb.pos ? 'object-position:' + esc(p.thumb.pos) : ''}">` : (thumbDg(p) || `<span class="im">${esc((p.thumb && p.thumb.text) || pad(i))}</span>`)}<p>${esc(p.short || p.title)}</p></button>`).join(''));
$('#thumbs').style.gridTemplateColumns = `repeat(${Math.max(P.length, 1)},minmax(96px,1fr))`;
$('#thumbs').addEventListener('click', (e) => { const b = e.target.closest('.th'); if (b) { show(+b.dataset.i); if (innerWidth < 900) $('#info').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } });
set('#filters', [['all', 'Tất cả'], ...Object.entries(G)].map(([k, t]) => `<button class="chip" data-f="${esc(k)}" aria-pressed="${k === 'all'}">${esc(t)}</button>`).join(''));
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-f]'); if (!b) return; const f = b.dataset.f;
  document.querySelectorAll('#filters .chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
  document.querySelectorAll('.th').forEach((t) => { t.hidden = f !== 'all' && t.dataset.g !== f; });
  const first = P.findIndex((p) => f === 'all' || p.group === f); if (first >= 0) show(first);
});
/* ---------- workflow theo dự án ---------- */
const LAB = D.lab || [];
set('#labintro', esc(D.labIntro));
let lab = -1, timers = [], seen = false;
function playLab() {
  timers.forEach(clearTimeout); timers = [];
  const L = LAB[lab]; if (!L) return; const nodes = [...document.querySelectorAll('#chain .node')];
  const step = (i) => { nodes.forEach((n, j) => n.classList.toggle('on', j === i)); set('#lnote', `<b>${esc(L.steps[i][0])}.</b> ${esc(L.steps[i][2])}`); };
  if (reduce) { step(L.steps.length - 1); return; }
  L.steps.forEach((_, i) => timers.push(setTimeout(() => step(i), 1500 * i)));
}
function setFlow(i) {
  timers.forEach(clearTimeout); timers = [];
  lab = LAB.findIndex((l) => l.p === i); $('#lab').hidden = lab < 0; const L = LAB[lab]; if (!L) return;
  $('#labname').textContent = L.file;
  set('#chain', L.steps.map((n) => `<div class="node"><b>${esc(n[0])}</b><span>${esc(n[1])}</span></div>`).join(''));
  if (seen) playLab(); else set('#lnote', `<b>${esc(L.steps[0][0])}.</b> ${esc(L.steps[0][2])}`);
}
$('#replay').addEventListener('click', playLab);
new IntersectionObserver((es, ob) => { if (es[0].isIntersecting && !seen) { seen = true; playLab(); ob.disconnect(); } }, { threshold: .3 }).observe($('#lab'));
show(0);

/* ---------- hành trình, kỹ năng ---------- */
set('#jl', (D.journey || []).map((j, i) => `<div class="jr"><span class="k">${pad(i)}</span><div><b>${esc(j[0])}</b><p>${esc(j[1])}</p></div><i>${esc(j[2])}</i></div>`).join(''));
set('#skills', (D.skills || []).map((s) => Array.isArray(s)
  ? `<div class="sk"><span>${esc(s[0])}</span><div class="chips">${s[1].map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>`
  : `<span class="chip">${esc(s)}</span>`).join(''));
set('#jst', (D.eduStats || []).map((s, i) => `<div><b class="${i ? '' : 'ac'}">${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join(''));
set('#edu', esc(D.education));

/* ---------- chứng chỉ, giải thưởng ---------- */
set('#car', (D.certificates || []).map((c) => `<div class="tile cert"><span class="ty">${esc(c[0])}</span><b>${esc(c[1])}</b><p>${esc(c[2])}</p></div>`).join(''));
if (!(D.certificates || []).length) $('#chung-chi').hidden = true;
const car = $('#car'), stepW = () => (car.firstElementChild ? car.firstElementChild.getBoundingClientRect().width + 16 : 300);
$('#cprev').addEventListener('click', () => car.scrollBy({ left: -stepW(), behavior: reduce ? 'auto' : 'smooth' }));
$('#cnext').addEventListener('click', () => car.scrollBy({ left: stepW(), behavior: reduce ? 'auto' : 'smooth' }));
car.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') $('#cnext').click(); if (e.key === 'ArrowLeft') $('#cprev').click(); });

/* ---------- liên hệ ---------- */
const C = D.contact || {};
set('#ctitle', esc(C.title)); set('#ctext', esc(C.text));
if (C.email) $('#cmail').href = 'mailto:' + C.email; else $('#cmail').remove();
const copyRow = (label, value, raw) => `<div class="crow"><div><span>${esc(label)}</span><b>${esc(value)}</b></div><button class="cpy" data-v="${esc(raw)}">Sao chép</button></div>`;
set('#clist', (C.email ? copyRow('Email', C.email, C.email) : '') + (C.phone ? copyRow('Điện thoại', C.phone, C.phone.replace(/\s/g, '')) : '') +
  SOC.map((s) => `<div class="crow"><div class="cs">${ico(s.icon)}<div><span>${esc(s.label)}</span><b>${esc(s.handle)}</b></div></div><a href="${esc(s.url)}" target="_blank" rel="noopener">Mở ↗</a></div>`).join(''));
document.querySelectorAll('.cpy').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.v); b.textContent = 'Đã chép'; } catch (_) { b.textContent = 'Chép thủ công'; }
  setTimeout(() => (b.textContent = 'Sao chép'), 1800);
}));
set('#copy', `© ${new Date().getFullYear()} ${esc(P0.name)}`);
set('#fnote', esc(D.footerNote));

/* ---------- ẩn dòng mô tả để trống ---------- */
['#pintro', '#labintro', '#fnote', '#ctext', '#edu'].forEach((q) => { const el = $(q); if (el && !el.textContent.trim()) el.hidden = true; });

/* ---------- hiện dần khi cuộn ---------- */
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}
