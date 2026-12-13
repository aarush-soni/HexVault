/* HexVault — every app, every version, one vault. */
'use strict';

const APP_VERSION = '1.0.0';
const API = 'https://api.github.com';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- icons ---------- */
const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  sync: '<path d="M21 12a9 9 0 0 0-15-6.7L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15 6.7L21 16"/><path d="M16 16h5v5"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
  commit: '<circle cx="12" cy="12" r="3.5"/><path d="M3 12h5.5M15.5 12H21"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3.3 7.5 8.7 5 8.7-5M12 22V12.5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M17.9 17.9A10 10 0 0 1 12 19c-6.4 0-10-7-10-7a17 17 0 0 1 4.1-5M9.9 5.2A9 9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.2 3.2"/><path d="m2 2 20 20"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  vault: '<path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3z"/><circle cx="12" cy="12" r="2.6"/>',
  timeline: '<path d="M12 3v18"/><circle cx="12" cy="7" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M14.5 7H20M9.5 17H4"/>',
  stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  issue: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  fork: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ---------- logo ---------- */
let _lg = 0;
function logo(size = 64, anim = false) {
  const id = 'lg' + (_lg++);
  return `<svg class="logo${anim ? ' anim' : ''}" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-label="HexVault logo">
<defs>
<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--acc)"/><stop offset="1" style="stop-color:var(--acc2)"/></linearGradient>
<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--logo-f1)"/><stop offset="1" style="stop-color:var(--logo-f2)"/></linearGradient>
</defs>
<path class="lg-hex" pathLength="1" d="M256 62 424 159V353L256 450 88 353V159Z" fill="url(#${id}f)" stroke="url(#${id})" stroke-width="24" stroke-linejoin="round"/>
<path class="lg-in" pathLength="1" d="M256 118 376 187V325L256 394 136 325V187Z" fill="none" stroke="url(#${id})" stroke-width="8" stroke-linejoin="round" opacity=".5"/>
<g class="lg-bolts" fill="url(#${id})"><circle cx="256" cy="118" r="9"/><circle cx="376" cy="187" r="9"/><circle cx="376" cy="325" r="9"/><circle cx="256" cy="394" r="9"/><circle cx="136" cy="325" r="9"/><circle cx="136" cy="187" r="9"/></g>
<g class="lg-key" fill="url(#${id})"><circle cx="256" cy="232" r="38"/><path d="M238 258h36l12 72h-60z"/></g>
</svg>`;
}

/* ---------- storage ---------- */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('hv:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hv:' + k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem('hv:' + k); } catch { } },
};
const idb = {
  _db: null,
  open() {
    if (this._db) return this._db;
    return this._db = new Promise((res, rej) => {
      try {
        const q = indexedDB.open('hexvault', 1);
        q.onupgradeneeded = () => q.result.createObjectStore('kv');
        q.onsuccess = () => res(q.result);
        q.onerror = () => rej(q.error);
      } catch (e) { rej(e); }
    });
  },
  async get(k) { try { const db = await this.open(); return await new Promise((res, rej) => { const r = db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); } catch { return undefined; } },
  async set(k, v) { try { const db = await this.open(); return await new Promise((res, rej) => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); } catch { } },
  async clear() { try { const db = await this.open(); return await new Promise(res => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').clear(); t.oncomplete = res; t.onerror = res; }); } catch { } },
};

/* ---------- state ---------- */
const ACCENTS = [
  { n: 'Brass', a: '#f2b84b', b: '#f08a3c' },
  { n: 'Verdigris', a: '#3dd9b0', b: '#38bdf8' },
  { n: 'Violet', a: '#a78bfa', b: '#22d3ee' },
  { n: 'Coral', a: '#fb7185', b: '#f59e0b' },
  { n: 'Lime', a: '#a3e635', b: '#22d3ee' },
  { n: 'Steel', a: '#cbd5e1', b: '#8da2b8' },
];
const THEMES = [['graphite', 'Graphite'], ['amoled', 'Pure black'], ['light', 'Daylight']];
const P = Object.assign({ theme: 'graphite', accent: 0, layout: 'cards', sort: 'updated', splash: true, haptics: true, showForks: false, autoSync: true }, LS.get('prefs', {}));
const UD = Object.assign({ favs: [], notes: {}, hidden: [], emoji: {}, pin: null }, LS.get('ud', {}));
const S = { token: LS.get('token', null), user: LS.get('user', null), apps: [], syncedAt: null, view: 'vault', q: '', filter: 'all', demo: false, rate: null, scopes: null, syncing: false };
const D = { id: null, tab: 'overview', x: null, loading: false, open: new Set() };
const saveP = () => LS.set('prefs', P);
const saveUD = () => LS.set('ud', UD);
let deferredInstall = null;

/* ---------- helpers ---------- */
const fmt = (d, o) => d ? new Date(d).toLocaleDateString('en-IN', o || { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
const fmtT = d => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
function rel(d) {
  if (!d) return '—';
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 60) return 'just now';
  const m = s / 60; if (m < 60) return Math.floor(m) + 'm ago';
  const h = m / 60; if (h < 24) return Math.floor(h) + 'h ago';
  const dd = h / 24; if (dd < 30) return Math.floor(dd) + 'd ago';
  const mo = dd / 30.4; if (mo < 12) return Math.floor(mo) + 'mo ago';
  return (dd / 365.25).toFixed(1).replace(/\.0$/, '') + 'y ago';
}
function span(a, b) {
  const d = Math.round((new Date(b) - new Date(a)) / 864e5);
  if (d < 1) return 'the same day';
  if (d < 60) return d + (d === 1 ? ' day' : ' days');
  if (d < 730) return Math.round(d / 30.4) + ' months';
  return (d / 365.25).toFixed(1) + ' years';
}
const bytes = n => { if (n == null) return ''; const u = ['B', 'KB', 'MB', 'GB']; let i = 0; while (n >= 1024 && i < 3) { n /= 1024; i++; } return (i ? n.toFixed(1) : n) + ' ' + u[i]; };
const num = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : String(n || 0);
const buzz = ms => { if (P.haptics && navigator.vibrate) try { navigator.vibrate(ms); } catch { } };
const hueOf = a => { let h = 0; for (const c of a.name) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const initials = n => { const c = n.match(/[A-Z0-9]/g); return ((c && c.length >= 2) ? c.slice(0, 2).join('') : n.slice(0, 2)).toUpperCase(); };
function aico(a, size = 52) {
  const t = UD.emoji[a.id] || initials(a.name);
  return `<div class="aico" style="--h:${hueOf(a)};--s:${size}px"><div class="aico-in"><span>${esc(t)}</span></div></div>`;
}
const LANG = { Kotlin: '#A97BFF', Java: '#d38a32', JavaScript: '#f1e05a', TypeScript: '#3b82d6', HTML: '#e34c26', CSS: '#7a5bd0', Python: '#4b8bbe', Shell: '#89e051', Dart: '#00B4AB', 'C++': '#f34b7d', C: '#8a8a8a', Go: '#00ADD8', Rust: '#dea584', Swift: '#F05138', Lua: '#3b3b98' };
const langColor = n => LANG[n] || `hsl(${[...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)} 60% 60%)`;

/* ---------- derived ---------- */
const latest = a => a.releases.find(r => !r.pre) || a.releases[0] || null;
const dls = a => a.releases.reduce((s, r) => s + r.assets.reduce((t, x) => t + (x.dl || 0), 0), 0);
const firstRel = a => a.releases.length ? a.releases[a.releases.length - 1] : null;
const apkOf = r => r && r.assets.find(x => /\.apk$/i.test(x.name));
const baseApps = () => S.apps.filter(x => !UD.hidden.includes(x.id) && (P.showForks || !x.fork));

function visibleApps() {
  let a = S.apps.filter(x => !UD.hidden.includes(x.id));
  if (!P.showForks && S.filter !== 'forks') a = a.filter(x => !x.fork);
  const f = S.filter;
  if (f === 'public') a = a.filter(x => !x.private);
  if (f === 'private') a = a.filter(x => x.private);
  if (f === 'released') a = a.filter(x => x.releases.length);
  if (f === 'fav') a = a.filter(x => UD.favs.includes(x.id));
  if (f === 'archived') a = a.filter(x => x.archived);
  if (f === 'forks') a = a.filter(x => x.fork);
  const q = S.q.trim().toLowerCase();
  if (q) a = a.filter(x => (x.name + ' ' + x.desc + ' ' + x.lang + ' ' + x.topics.join(' ') + ' ' + x.releases.map(r => r.tag).join(' ')).toLowerCase().includes(q));
  const t = d => d ? new Date(d).getTime() : 0;
  const s = P.sort;
  a.sort((x, y) =>
    s === 'name' ? x.name.localeCompare(y.name) :
      s === 'created' ? t(y.created) - t(x.created) :
        s === 'stars' ? y.stars - x.stars :
          s === 'downloads' ? dls(y) - dls(x) :
            s === 'versions' ? y.releases.length - x.releases.length :
              s === 'released' ? t(latest(y)?.date) - t(latest(x)?.date) :
                t(y.pushed) - t(x.pushed));
  return a;
}

/* ---------- markdown (small, safe) ---------- */
function inline(t) {
  t = esc(t);
  const codes = [];
  t = t.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0001${codes.length - 1}\u0001`; });
  t = t.replace(/!\[([^\]]*)\]\((https?:[^)\s]+)[^)]*\)/g, '<img src="$2" alt="$1" loading="lazy">');
  t = t.replace(/\[([^\]]+)\]\((https?:[^)\s]+)[^)]*\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<i>$2</i>').replace(/~~([^~]+)~~/g, '<s>$1</s>');
  t = t.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  return t.replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${codes[i]}</code>`);
}
function md(src) {
  src = (src || '').replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  const blocks = [];
  src = src.replace(/```[\w-]*\n([\s\S]*?)```/g, (_, c) => { blocks.push(`<pre><code>${esc(c)}</code></pre>`); return `\u0000${blocks.length - 1}\u0000`; });
  const out = []; let list = null; let para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of src.split('\n')) {
    let m;
    if (/^\s*$/.test(line)) { flush(); close(); continue; }
    if ((m = line.match(/^\u0000(\d+)\u0000$/))) { flush(); close(); out.push(blocks[m[1]]); continue; }
    if ((m = line.match(/^(#{1,6})\s+(.*)$/))) { flush(); close(); const n = Math.min(m[1].length + 1, 6); out.push(`<h${n}>${inline(m[2])}</h${n}>`); continue; }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { flush(); close(); out.push('<hr>'); continue; }
    if ((m = line.match(/^>\s?(.*)$/))) { flush(); close(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); continue; }
    if ((m = line.match(/^\s*[-*+]\s+(.*)$/))) { flush(); if (list !== 'ul') { close(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inline(m[1].replace(/^\[( |x)\]\s*/i, (_, c) => c === ' ' ? '☐ ' : '☑ '))}</li>`); continue; }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { flush(); if (list !== 'ol') { close(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inline(m[1])}</li>`); continue; }
    close(); para.push(line.trim());
  }
  flush(); close();
  return out.join('').replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[i]);
}

/* ---------- toasts, modal ---------- */
function toast(msg, kind = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.textContent = msg;
  $('#toasts').appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 300); }, 2600);
}
function ask(o) {
  return new Promise(res => {
    const m = $('#modal');
    const inp = o.input ? (o.input.multiline
      ? `<textarea id="mIn" rows="4" placeholder="${esc(o.input.placeholder || '')}">${esc(o.input.value || '')}</textarea>`
      : `<input id="mIn" type="${o.input.type || 'text'}" value="${esc(o.input.value || '')}" placeholder="${esc(o.input.placeholder || '')}" ${o.input.maxlength ? `maxlength="${o.input.maxlength}"` : ''}>`) : '';
    m.innerHTML = `<div class="m-card"><h3>${esc(o.title)}</h3>${o.text ? `<p>${o.text}</p>` : ''}${inp}<div class="m-act">${o.cancel === false ? '' : `<button class="btn ghost" id="mNo">${esc(o.cancel || 'Cancel')}</button>`}<button class="btn ${o.danger ? 'danger' : 'primary'}" id="mOk">${esc(o.ok || 'OK')}</button></div></div>`;
    m.classList.add('open');
    const el = $('#mIn'); if (el) setTimeout(() => el.focus(), 80);
    const done = v => { m.classList.remove('open'); setTimeout(() => { m.innerHTML = ''; }, 250); res(v); };
    $('#mOk').onclick = () => done(el ? el.value : true);
    const no = $('#mNo'); if (no) no.onclick = () => done(null);
    m.onclick = e => { if (e.target === m) done(null); };
  });
}
function download(name, text, type) {
  const b = new Blob([text], { type }); const u = URL.createObjectURL(b);
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 3000);
}
async function copy(text, msg = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(msg, 'ok'); }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); toast(msg, 'ok'); } catch { toast('Could not copy', 'bad'); } t.remove(); }
}

/* ---------- GitHub ---------- */
async function gh(path, o = {}) {
  const url = path.startsWith('http') ? path : API + path;
  const h = { Accept: o.accept || 'application/vnd.github+json' };
  if (S.token) h.Authorization = 'Bearer ' + S.token;
  let res;
  try { res = await fetch(url, { headers: h }); }
  catch { if (o.soft) return null; throw new Error('Network error. Check your connection.'); }
  const rl = res.headers.get('x-ratelimit-remaining');
  if (rl != null) S.rate = { left: +rl, limit: +res.headers.get('x-ratelimit-limit'), reset: +res.headers.get('x-ratelimit-reset') * 1000 };
  const sc = res.headers.get('x-oauth-scopes'); if (sc != null) S.scopes = sc;
  if (res.status === 401) { const e = new Error('GitHub rejected this token. It may have expired.'); e.auth = true; throw e; }
  if (o.raw) return res;
  if (!res.ok) {
    if (o.soft) return null;
    if (res.status === 403 && rl === '0') throw new Error('GitHub rate limit reached. Try again after ' + fmtT(S.rate.reset) + '.');
    throw new Error('GitHub error ' + res.status);
  }
  return o.text ? res.text() : res.json();
}
async function paginate(path, soft) {
  let out = [];
  for (let p = 1; p <= 10; p++) {
    const d = await gh(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${p}`, { soft });
    if (!Array.isArray(d)) break;
    out = out.concat(d);
    if (d.length < 100) break;
  }
  return out;
}
const mapRepo = r => ({
  id: r.id, name: r.name, full: r.full_name, desc: r.description || '', private: !!r.private, fork: !!r.fork, archived: !!r.archived,
  url: r.html_url, home: r.homepage || '', lang: r.language || '', topics: r.topics || [], stars: r.stargazers_count || 0, forks: r.forks_count || 0,
  issues: r.open_issues_count || 0, size: r.size || 0,
  license: (r.license && r.license.spdx_id && r.license.spdx_id !== 'NOASSERTION') ? r.license.spdx_id : (r.license ? r.license.name : ''),
  branch: r.default_branch, created: r.created_at, pushed: r.pushed_at, updated: r.updated_at, pages: !!r.has_pages,
  releases: [], langs: {}, commits: 0, first: null, firstMsg: '',
});
const mapRel = x => ({
  id: x.id, tag: x.tag_name, name: x.name || x.tag_name, date: x.published_at || x.created_at, body: x.body || '', pre: !!x.prerelease, url: x.html_url,
  assets: (x.assets || []).map(a => ({ name: a.name, size: a.size, dl: a.download_count || 0, url: a.browser_download_url })),
});
async function firstCommit(a) {
  const res = await gh(`/repos/${a.full}/commits?per_page=1`, { raw: true });
  if (!res || !res.ok) return;
  let total = 1;
  const link = res.headers.get('Link');
  if (link) { const m = link.match(/[?&]page=(\d+)>;\s*rel="last"/); if (m) total = +m[1]; }
  let data = await res.json();
  if (total > 1) data = await gh(`/repos/${a.full}/commits?per_page=1&page=${total}`, { soft: true }) || data;
  a.commits = total;
  const c = data && data[0];
  if (c) { a.first = c.commit.author.date; a.firstMsg = (c.commit.message || '').split('\n')[0]; }
}
async function enrich(a) {
  const [rels, langs] = await Promise.all([
    paginate(`/repos/${a.full}/releases`, true),
    gh(`/repos/${a.full}/languages`, { soft: true }),
    firstCommit(a).catch(() => { }),
  ]);
  a.releases = (rels || []).filter(x => !x.draft).map(mapRel).sort((x, y) => new Date(y.date) - new Date(x.date));
  a.langs = langs || {};
}
async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; await fn(items[k], k); } }));
}
function setProgress(txt, pct) {
  const p = $('#progress');
  if (txt == null) { p.classList.add('hidden'); return; }
  p.classList.remove('hidden'); $('#pgText').textContent = txt; $('#pgBar').style.width = (pct || 0) + '%';
}
async function sync(manual = true) {
  if (S.syncing) return;
  if (S.demo) { S.apps = demoApps(); S.syncedAt = Date.now(); renderAll(); toast('Demo data refreshed', 'ok'); return; }
  if (!S.token) return;
  if (!navigator.onLine) { toast('You are offline. Showing saved data.', 'warn'); return; }
  S.syncing = true; $('#btnSync').classList.add('spin'); setProgress('Connecting to GitHub…', 4);
  try {
    const u = await gh('/user');
    S.user = { login: u.login, name: u.name || u.login, avatar: u.avatar_url, url: u.html_url };
    LS.set('user', S.user);
    setProgress('Reading your repositories…', 10);
    const repos = (await paginate('/user/repos?affiliation=owner&visibility=all&sort=pushed')).filter(r => r.owner.login === u.login);
    const apps = repos.map(mapRepo);
    let done = 0;
    await pool(apps, 4, async a => {
      setProgress(`Reading ${a.name}  (${++done}/${apps.length})`, 10 + 88 * done / apps.length);
      await enrich(a);
    });
    const firstTime = !S.apps.length;
    S.apps = apps; S.syncedAt = Date.now();
    await idb.set('vault', { user: S.user, apps, syncedAt: S.syncedAt });
    renderAll();
    toast(`Vault updated: ${baseApps().length} apps`, 'ok');
    if (firstTime) burst();
    buzz(20);
  } catch (e) {
    if (e.auth) { toast(e.message, 'bad'); S.token = null; LS.del('token'); showLogin(e.message); }
    else toast(e.message || 'Sync failed', 'bad');
  } finally {
    S.syncing = false; $('#btnSync').classList.remove('spin'); setProgress(null);
    if (S.view === 'settings') renderSettings();
  }
}

/* ---------- per-app extras (README, changelog file, commits, tags) ---------- */
async function loadExtras(a) {
  const key = 'x:' + a.id;
  let x = S.demo ? null : await idb.get(key);
  if (D.id !== a.id) return;
  if (S.demo) { D.x = demoExtras(a); renderDetailBody(); return; }
  if (x) { D.x = x; renderDetailBody(); }
  const stale = !x || Date.now() - x.at > 3 * 36e5;
  if (!stale || !navigator.onLine) return;
  D.loading = true; renderDetailBody();
  try {
    const raw = { soft: true, text: true, accept: 'application/vnd.github.raw+json' };
    const [readme, cl1, commits, tags] = await Promise.all([
      gh(`/repos/${a.full}/readme`, raw),
      gh(`/repos/${a.full}/contents/CHANGELOG.md`, raw),
      gh(`/repos/${a.full}/commits?per_page=12`, { soft: true }),
      gh(`/repos/${a.full}/tags?per_page=30`, { soft: true }),
    ]);
    const changelog = cl1 || await gh(`/repos/${a.full}/contents/changelog.md`, raw);
    const known = new Set(a.releases.map(r => r.tag));
    const loose = (tags || []).filter(t => !known.has(t.name)).slice(0, 12);
    const tagList = [];
    await pool(loose, 4, async t => {
      const c = await gh(`/repos/${a.full}/git/commits/${t.commit.sha}`, { soft: true });
      tagList.push({ name: t.name, date: c && c.committer ? c.committer.date : null });
    });
    tagList.sort((p, q) => new Date(q.date || 0) - new Date(p.date || 0));
    x = {
      at: Date.now(), readme: readme || '', changelog: changelog || '',
      commits: (commits || []).map(c => ({ sha: c.sha.slice(0, 7), msg: (c.commit.message || '').split('\n')[0], date: c.commit.author.date, by: (c.author && c.author.login) || c.commit.author.name, url: c.html_url })),
      tags: tagList,
    };
    await idb.set(key, x);
    if (D.id === a.id) D.x = x;
  } catch (e) { if (e.auth) toast(e.message, 'bad'); }
  D.loading = false;
  if (D.id === a.id) renderDetailBody();
}

/* ---------- demo data ---------- */
function demoApps() {
  const DAY = 864e5, now = Date.now();
  const notes = [
    ['Smoother startup and a faster first screen', 'Fixed a crash when rotating the device', 'Small spacing fixes'],
    ['New settings page', 'Dark theme now follows the system', 'Updated app icon'],
    ['Added export to file', 'Search is now instant', 'Fixed a typo in onboarding'],
    ['Rebuilt the main screen', 'Lower battery use in the background', 'Several small bug fixes'],
  ];
  const spec = [
    ['HexBot', 'A small bot that handles everyday chores.', 'Kotlin', ['v0.1.0', 'v0.2.0', 'v0.3.0', 'v1.0.0', 'v1.1.0'], [160, 120, 78, 41, 6], true],
    ['HexCast', 'Cast and share from your phone.', 'Kotlin', ['v0.1.0', 'v0.2.0', 'v1.0.0'], [210, 150, 70], false],
    ['HisaabIt', 'Track what you spend and what you owe.', 'JavaScript', ['v1.0.0', 'v1.1.0', 'v1.2.0', 'v2.0.0'], [260, 200, 120, 18], true],
    ['hClock', 'A clock that looks the way you want.', 'HTML', ['v1.0.0', 'v1.0.1'], [95, 60], false],
    ['CubeLoader', 'Loading animations you can drop into any app.', 'JavaScript', ['v0.9.0', 'v1.0.0', 'v1.1.0'], [130, 88, 12], false],
  ];
  return spec.map((s, i) => {
    const [name, desc, lang, tags, ago, priv] = s;
    const releases = tags.map((tag, k) => ({
      id: i * 100 + k, tag, name: `${name} ${tag}`, date: new Date(now - ago[k] * DAY).toISOString(), pre: false, url: '#',
      body: '## What changed\n' + notes[(i + k) % notes.length].map(n => '- ' + n).join('\n'),
      assets: [{ name: `${name}-${tag}.apk`, size: 3.2e6 + k * 2e5, dl: Math.round(40 + Math.random() * 300 / (k + 1)), url: '#' }],
    })).sort((x, y) => new Date(y.date) - new Date(x.date));
    const created = new Date(now - (ago[0] + 9) * DAY).toISOString();
    return {
      id: 9000 + i, name, full: 'you/' + name, desc, private: priv, fork: false, archived: false, url: '#', home: '', lang, topics: ['android', 'hex'],
      stars: Math.round(Math.random() * 12), forks: 0, issues: i % 3, size: 800 + i * 300, license: 'MIT', branch: 'main', created,
      pushed: new Date(now - (ago[ago.length - 1] - 1) * DAY).toISOString(), updated: new Date(now - ago[ago.length - 1] * DAY).toISOString(), pages: i % 2 === 0,
      releases, langs: { [lang]: 52000 + i * 9000, HTML: 8000, CSS: 5000 }, commits: 30 + i * 17, first: new Date(now - (ago[0] + 8) * DAY).toISOString(), firstMsg: 'Initial commit',
    };
  });
}
function demoExtras(a) {
  return {
    at: Date.now(), readme: `# ${a.name}\n\n${a.desc}\n\nThis is sample README text shown in demo mode.\n\n- Fast\n- Private\n- Yours`, changelog: '',
    commits: [0, 1, 2, 3].map(i => ({ sha: Math.random().toString(16).slice(2, 9), msg: ['Polish UI', 'Fix crash on start', 'Bump version', 'Update README'][i], date: new Date(Date.now() - (i * 3 + 1) * 864e5).toISOString(), by: 'you', url: '#' })),
    tags: [],
  };
}

/* ---------- rendering: vault ---------- */
function greeting() {
  const h = new Date().getHours();
  return h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}
function renderHello() {
  const apps = baseApps();
  const rels = apps.reduce((s, a) => s + a.releases.length, 0);
  const name = S.user ? (S.user.name || S.user.login).split(' ')[0] : 'there';
  $('#helloT').textContent = `${greeting()}, ${name}`;
  $('#helloS').textContent = apps.length
    ? `${apps.length} ${apps.length === 1 ? 'app' : 'apps'} and ${rels} ${rels === 1 ? 'release' : 'releases'}${S.syncedAt ? ', synced ' + rel(S.syncedAt) : ''}`
    : 'Your vault is empty for now';
  $('#demoBanner').classList.toggle('hidden', !S.demo);
  const av = $('#avatarImg');
  const has = !!(S.user && S.user.avatar);
  if (has) av.src = S.user.avatar; else av.removeAttribute('src');
  const ab = $('#btnAvatar'); ab.classList.toggle('noimg', !has); ab.dataset.i = S.user ? (S.user.name || S.user.login || '?')[0].toUpperCase() : '?';
}
function renderSpot() {
  let best = null;
  for (const a of baseApps()) { const r = a.releases[0]; if (r && (!best || new Date(r.date) > new Date(best.r.date))) best = { a, r }; }
  const el = $('#spot');
  if (!best) { el.innerHTML = ''; return; }
  const fresh = Date.now() - new Date(best.r.date) < 7 * 864e5;
  el.innerHTML = `<button class="spot" data-act="open" data-id="${best.a.id}" data-tab="versions">
    ${aico(best.a, 54)}
    <div class="spot-tx"><small>Latest release</small><b>${esc(best.a.name)} <span class="vtag">${esc(best.r.tag)}</span></b><span>${rel(best.r.date)}${fresh ? ' · new this week' : ''}</span></div>
    ${ic('back', 'flip')}
  </button>`;
}
function renderChips() {
  const all = S.apps.filter(x => !UD.hidden.includes(x.id) && (P.showForks || !x.fork));
  const c = {
    all: all.length, fav: all.filter(x => UD.favs.includes(x.id)).length, public: all.filter(x => !x.private).length, private: all.filter(x => x.private).length,
    released: all.filter(x => x.releases.length).length, archived: all.filter(x => x.archived).length,
    forks: S.apps.filter(x => x.fork && !UD.hidden.includes(x.id)).length,
  };
  const L = [['all', 'All'], ['fav', 'Starred'], ['public', 'Public'], ['private', 'Private'], ['released', 'Released'], ['archived', 'Archived'], ['forks', 'Forks']];
  $('#chips').innerHTML = L.filter(([k]) => k === 'all' || c[k] > 0).map(([k, n]) => `<button class="chip ${S.filter === k ? 'on' : ''}" data-act="filter" data-f="${k}">${n}<i>${c[k]}</i></button>`).join('');
}
function cardHTML(a) {
  const l = latest(a), fav = UD.favs.includes(a.id);
  return `<article class="card" data-act="open" data-id="${a.id}" tabindex="0">
    <div class="card-top">${aico(a, P.layout === 'tiles' ? 46 : 54)}
      <div class="card-id"><div class="card-name">${esc(a.name)}${a.private ? `<span class="badge" title="Private">${ic('lock')}</span>` : ''}${a.archived ? '<span class="badge">archived</span>' : ''}${a.fork ? `<span class="badge" title="Fork">${ic('fork')}</span>` : ''}</div>
      <div class="card-ver">${l ? `<span class="vtag">${esc(l.tag)}</span><span class="mut">${rel(l.date)}</span>` : '<span class="mut">No release yet</span>'}</div></div>
      <button class="fav ${fav ? 'on' : ''}" data-act="fav" data-id="${a.id}" aria-label="Star ${esc(a.name)}">${ic('star')}</button>
    </div>
    <p class="card-desc">${a.desc ? esc(a.desc) : '<span class="mut">No description yet</span>'}</p>
    <div class="card-meta">
      ${a.lang ? `<span><i class="ldot" style="background:${langColor(a.lang)}"></i>${esc(a.lang)}</span>` : ''}
      <span>${ic('tag')}${a.releases.length}</span>
      ${a.stars ? `<span>${ic('star')}${num(a.stars)}</span>` : ''}
      ${dls(a) ? `<span>${ic('download')}${num(dls(a))}</span>` : ''}
      <span class="push">${rel(a.pushed)}</span>
    </div>
  </article>`;
}
function renderCards() {
  const el = $('#cards');
  el.className = 'cards ' + (P.layout === 'tiles' ? 'tiles' : '');
  $('#btnLayout').innerHTML = ic(P.layout === 'tiles' ? 'list' : 'grid');
  if (S.syncing && !S.apps.length) { el.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div>'; return; }
  const a = visibleApps();
  if (!a.length) {
    const none = !baseApps().length;
    el.innerHTML = `<div class="empty">${logo(84)}<h3>${none ? 'Nothing in the vault yet' : 'No apps match'}</h3><p>${none ? 'Tap sync to pull in your repositories.' : 'Try a different search or filter.'}</p>${none ? '<button class="btn primary" data-act="sync">Sync now</button>' : '<button class="btn ghost" data-act="clear">Clear filters</button>'}</div>`;
    return;
  }
  el.innerHTML = a.map(cardHTML).join('');
}

/* ---------- rendering: detail ---------- */
const appById = id => S.apps.find(x => String(x.id) === String(id));
function openDetail(id, tab) {
  const a = appById(id); if (!a) return;
  D.id = a.id; D.tab = tab || 'overview'; D.x = null; D.loading = false;
  const l = latest(a); D.open = new Set(l ? [l.id] : []);
  const el = $('#detail');
  el.innerHTML = detailShell(a);
  el.classList.add('open'); el.scrollTop = 0;
  history.pushState({ d: a.id }, '');
  renderDetailBody();
  loadExtras(a);
  buzz(8);
}
function closeDetail(fromPop) {
  const el = $('#detail');
  if (!el.classList.contains('open')) return;
  el.classList.remove('open'); D.id = null;
  if (!fromPop && history.state && history.state.d) history.back();
  renderCards(); renderChips(); renderSpot();
}
function detailShell(a) {
  const l = latest(a), apk = apkOf(l), fav = UD.favs.includes(a.id);
  const pagesUrl = a.pages ? `https://${a.full.split('/')[0]}.github.io/${a.name}/` : '';
  return `<div class="d-hero" style="--h:${hueOf(a)}">
    <div class="d-bar">
      <button class="icon-btn" data-act="back" aria-label="Back">${ic('back')}</button><div class="grow"></div>
      <button class="icon-btn ${fav ? 'on' : ''}" id="dFav" data-act="fav" data-id="${a.id}" aria-label="Star">${ic('star')}</button>
      <button class="icon-btn" data-act="share" aria-label="Share">${ic('share')}</button>
      <button class="icon-btn" data-act="hide" aria-label="Hide from vault">${ic('eyeoff')}</button>
    </div>
    <div class="d-id">
      <button class="aico-btn" data-act="emoji" aria-label="Change icon">${aico(a, 92)}</button>
      <h1>${esc(a.name)}</h1>
      <div class="d-badges">
        ${l ? `<span class="vtag big">${esc(l.tag)}</span>` : '<span class="pill">No release yet</span>'}
        <span class="pill">${a.private ? ic('lock') + 'Private' : ic('globe') + 'Public'}</span>
        ${a.archived ? '<span class="pill warn">Archived</span>' : ''}${a.fork ? '<span class="pill">Fork</span>' : ''}
      </div>
      <p class="d-desc">${a.desc ? esc(a.desc) : '<span class="mut">No description yet</span>'}</p>
    </div>
    <div class="d-actions">
      ${apk ? `<a class="btn primary" href="${esc(apk.url)}" target="_blank" rel="noopener">${ic('download')}APK ${esc(l.tag)}<small>${bytes(apk.size)}</small></a>` : `<a class="btn primary" href="${esc(a.url)}" target="_blank" rel="noopener">${ic('github')}Open on GitHub</a>`}
      ${apk ? `<a class="btn ghost" href="${esc(a.url)}" target="_blank" rel="noopener">${ic('github')}Repo</a>` : ''}
      ${pagesUrl ? `<a class="btn ghost" href="${esc(pagesUrl)}" target="_blank" rel="noopener">${ic('globe')}Live</a>` : ''}
      <button class="btn ghost" data-act="copy" data-text="${esc(a.url)}">${ic('copy')}Link</button>
    </div>
  </div>
  <div class="tabs" id="dTabs"></div>
  <div id="dBody" class="d-body"></div>`;
}
function renderDetailBody() {
  const a = appById(D.id); if (!a) return;
  $('#dTabs').innerHTML = [['overview', 'Overview'], ['versions', `Versions <i>${a.releases.length}</i>`], ['activity', 'Activity']]
    .map(([k, n]) => `<button class="tab ${D.tab === k ? 'on' : ''}" data-act="tab" data-tab="${k}">${n}</button>`).join('');
  const b = $('#dBody');
  b.innerHTML = D.tab === 'versions' ? tabVersions(a) : D.tab === 'activity' ? tabActivity(a) : tabOverview(a);
  const ta = $('#noteBox');
  if (ta) { let t; ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { UD.notes[a.id] = ta.value; if (!ta.value) delete UD.notes[a.id]; saveUD(); }, 400); }); }
}
function tile(label, value, sub) { return `<div class="tile"><small>${label}</small><b>${value}</b>${sub ? `<span>${sub}</span>` : ''}</div>`; }
function tabOverview(a) {
  const l = latest(a), fr = firstRel(a), x = D.x;
  const tagFirst = x && x.tags && x.tags.length ? x.tags[x.tags.length - 1] : null;
  const nodes = [];
  nodes.push({ t: 'Repository created', d: a.created, s: '' });
  if (a.first && Math.abs(new Date(a.first) - new Date(a.created)) > 36e5) nodes.push({ t: 'First commit', d: a.first, s: a.firstMsg });
  else if (a.firstMsg) nodes[0].s = 'First commit: ' + a.firstMsg;
  if (fr) nodes.push({ t: `First version ${fr.tag}`, d: fr.date, s: fr.name !== fr.tag ? fr.name : '' });
  else if (tagFirst && tagFirst.date) nodes.push({ t: `First tag ${tagFirst.name}`, d: tagFirst.date, s: '' });
  if (l && l !== fr) nodes.push({ t: `Latest version ${l.tag}`, d: l.date, s: l.name !== l.tag ? l.name : '' });
  const journey = nodes.map((n, i) => `${i ? `<div class="gap"><i></i><span>${span(nodes[i - 1].d, n.d)} later</span></div>` : ''}
    <div class="jn"><b></b><div><strong>${esc(n.t)}</strong><span>${fmt(n.d)}</span>${n.s ? `<em>${esc(n.s)}</em>` : ''}</div></div>`).join('');
  const total = Object.values(a.langs).reduce((s, v) => s + v, 0);
  const langs = Object.entries(a.langs).sort((p, q) => q[1] - p[1]);
  const lb = total ? `<div class="langbar">${langs.map(([n, v]) => `<i style="width:${v / total * 100}%;background:${langColor(n)}"></i>`).join('')}</div>
    <div class="legend">${langs.slice(0, 5).map(([n, v]) => `<span><i class="ldot" style="background:${langColor(n)}"></i>${esc(n)} ${(v / total * 100).toFixed(v / total < .1 ? 1 : 0)}%</span>`).join('')}</div>` : '<p class="mut">No code detected yet.</p>';
  const readme = x && x.readme ? `<details class="panel" open><summary>README</summary><div class="md">${md(x.readme.length > 6000 ? x.readme.slice(0, 6000) + '\n\n…' : x.readme)}</div>${x.readme.length > 6000 ? `<a class="more" href="${esc(a.url)}#readme" target="_blank" rel="noopener">Read the full README on GitHub</a>` : ''}</details>`
    : D.loading ? '<div class="panel"><div class="skel sm"></div><div class="skel sm"></div></div>' : '';
  return `<div class="tiles">
      ${tile('Created', fmt(a.created, { day: 'numeric', month: 'short' }) + " '" + String(new Date(a.created).getFullYear()).slice(2), rel(a.created))}
      ${tile('Latest version', l ? esc(l.tag) : '—', l ? rel(l.date) : 'not released')}
      ${tile('Versions', a.releases.length, a.releases.length > 1 ? `every ${Math.round((new Date(a.releases[0].date) - new Date(a.releases[a.releases.length - 1].date)) / 864e5 / (a.releases.length - 1))} days` : '')}
      ${tile('Downloads', num(dls(a)), a.releases.length ? 'all releases' : '')}
      ${tile('Commits', a.commits ? num(a.commits) : '—', 'pushed ' + rel(a.pushed))}
      ${tile('Size', bytes(a.size * 1024), a.branch ? 'branch ' + esc(a.branch) : '')}
      ${tile('Stars', num(a.stars), a.forks ? a.forks + ' forks' : '')}
      ${tile('Open issues', a.issues, '')}
      ${tile('License', esc(a.license || 'None'), '')}
    </div>
    <h3 class="sec">Journey</h3><div class="panel journey">${journey}</div>
    <h3 class="sec">Languages</h3><div class="panel">${lb}</div>
    ${a.topics.length ? `<h3 class="sec">Topics</h3><div class="topics">${a.topics.map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div>` : ''}
    ${a.home ? `<h3 class="sec">Website</h3><a class="panel linkrow" href="${esc(/^https?:/i.test(a.home) ? a.home : 'https://' + a.home)}" target="_blank" rel="noopener">${ic('globe')}${esc(a.home)}</a>` : ''}
    <h3 class="sec">Private notes</h3>
    <textarea id="noteBox" class="note" rows="3" placeholder="Ideas, bugs, to-dos. Saved only on this device.">${esc(UD.notes[a.id] || '')}</textarea>
    ${readme}
    <p class="foot">Repo id ${a.id} · last updated ${fmtT(a.updated)}</p>`;
}
function tabVersions(a) {
  const x = D.x;
  const copyBtn = a.releases.length ? `<button class="btn ghost sm" data-act="copyLog">${ic('copy')}Copy full changelog</button>` : '';
  let html = `<div class="v-head"><span>${a.releases.length} ${a.releases.length === 1 ? 'version' : 'versions'}</span>${copyBtn}</div>`;
  if (a.releases.length) {
    html += '<div class="rail">' + a.releases.map((r, i) => {
      const open = D.open.has(r.id);
      return `<div class="rel ${open ? 'open' : ''}">
      <i class="rdot ${i === 0 ? 'now' : ''}"></i>
      <button class="rel-head" data-act="toggleRel" data-rel="${r.id}">
        <div><span class="vtag">${esc(r.tag)}</span>${r.pre ? '<span class="pill warn">pre-release</span>' : ''}${i === 0 ? '<span class="pill ok">latest</span>' : ''}</div>
        <span class="mut">${fmt(r.date)} · ${rel(r.date)}</span>
        ${r.name && r.name !== r.tag ? `<strong>${esc(r.name)}</strong>` : ''}
      </button>
      <div class="rel-body">
        ${r.body ? `<div class="md">${md(r.body)}</div>` : '<p class="mut">No changelog was written for this version.</p>'}
        ${r.assets.length ? `<div class="assets">${r.assets.map(s => `<a class="asset" href="${esc(s.url)}" target="_blank" rel="noopener">${ic('download')}<span>${esc(s.name)}</span><em>${bytes(s.size)}${s.dl ? ' · ' + num(s.dl) + ' downloads' : ''}</em></a>`).join('')}</div>` : ''}
        <div class="rel-foot"><a href="${esc(r.url)}" target="_blank" rel="noopener">View on GitHub</a><button data-act="copy" data-text="${esc(`${a.name} ${r.tag}\n\n${r.body}`)}">Copy notes</button></div>
      </div></div>`;
    }).join('') + '</div>';
  }
  if (x && x.tags && x.tags.length) {
    html += `<h3 class="sec">Tags without a release</h3><div class="panel">${x.tags.map(t => `<div class="tagrow"><span class="vtag">${esc(t.name)}</span><span class="mut">${t.date ? fmt(t.date) : ''}</span></div>`).join('')}</div>`;
  }
  if (x && x.changelog) {
    html += `<details class="panel" ${a.releases.length ? '' : 'open'}><summary>CHANGELOG.md from the repo</summary><div class="md">${md(x.changelog.slice(0, 12000))}</div></details>`;
  }
  if (!a.releases.length && !(x && (x.changelog || (x.tags && x.tags.length)))) {
    html += D.loading ? '<div class="skel sm"></div>' : `<div class="empty small"><h3>No versions yet</h3><p>Publish a release on GitHub and it will show up here after the next sync.</p><a class="btn ghost" href="${esc(a.url)}/releases/new" target="_blank" rel="noopener">Create a release</a></div>`;
  }
  return html;
}
function tabActivity(a) {
  const x = D.x;
  if (!x) return D.loading ? '<div class="skel sm"></div><div class="skel sm"></div>' : '<p class="mut pad">Open this app while online to load recent activity.</p>';
  const list = x.commits && x.commits.length ? x.commits.map(c => `<a class="commit" href="${esc(c.url)}" target="_blank" rel="noopener"><code>${esc(c.sha)}</code><span>${esc(c.msg)}</span><em>${esc(c.by || '')} · ${rel(c.date)}</em></a>`).join('') : '<p class="mut">No commits found.</p>';
  return `<h3 class="sec">Recent commits</h3><div class="panel">${list}</div>
    <div class="tiles two">${tile('Last push', rel(a.pushed), fmtT(a.pushed))}${tile('Total commits', a.commits ? num(a.commits) : '—', '')}</div>`;
}

/* ---------- rendering: timeline ---------- */
function renderTimeline() {
  const ev = [];
  for (const a of baseApps()) {
    ev.push({ t: 'birth', d: a.created, a });
    for (const r of a.releases) ev.push({ t: 'rel', d: r.date, a, r });
  }
  ev.sort((x, y) => new Date(y.d) - new Date(x.d));
  const el = $('#tl');
  if (!ev.length) { el.innerHTML = '<div class="empty small"><h3>No history yet</h3><p>Sync your repos to build the timeline.</p></div>'; return; }
  let cur = '', html = '';
  for (const e of ev) {
    const k = fmt(e.d, { month: 'long', year: 'numeric' });
    if (k !== cur) { cur = k; html += `<h3 class="tl-month">${k}</h3>`; }
    html += e.t === 'rel'
      ? `<button class="tl-item" data-act="open" data-id="${e.a.id}" data-tab="versions"><i class="tl-dot"></i>${aico(e.a, 38)}<div><b>${esc(e.a.name)} <span class="vtag">${esc(e.r.tag)}</span></b><span class="mut">${fmt(e.d)} · ${rel(e.d)}</span>${e.r.body ? `<em>${esc(e.r.body.replace(/[#*`>_-]/g, '').trim().split('\n').find(Boolean) || '')}</em>` : ''}</div></button>`
      : `<button class="tl-item birth" data-act="open" data-id="${e.a.id}"><i class="tl-dot"></i>${aico(e.a, 38)}<div><b>${esc(e.a.name)} was born</b><span class="mut">${fmt(e.d)} · repository created</span></div></button>`;
  }
  el.innerHTML = html;
}

/* ---------- rendering: stats ---------- */
function donut(parts) {
  const total = parts.reduce((s, p) => s + p.v, 0); if (!total) return '';
  const C = 2 * Math.PI * 40; let off = 0;
  const arcs = parts.map(p => { const len = p.v / total * C; const s = `<circle r="40" cx="50" cy="50" fill="none" stroke="${p.c}" stroke-width="14" stroke-dasharray="${Math.max(len - 1.5, 0.1)} ${C}" stroke-dashoffset="${-off}"/>`; off += len; return s; }).join('');
  return `<svg viewBox="0 0 100 100" class="donut"><g transform="rotate(-90 50 50)">${arcs}</g></svg>`;
}
function renderStats() {
  const apps = baseApps(), el = $('#stats');
  if (!apps.length) { el.innerHTML = '<div class="empty small"><h3>Nothing to measure yet</h3><p>Sync your repos to see stats.</p></div>'; return; }
  const rels = apps.flatMap(a => a.releases.map(r => ({ a, r })));
  const dl = apps.reduce((s, a) => s + dls(a), 0), stars = apps.reduce((s, a) => s + a.stars, 0), commits = apps.reduce((s, a) => s + a.commits, 0);
  const oldest = apps.map(a => a.created).sort()[0];
  const dates = rels.map(x => new Date(x.r.date).getTime()).sort((p, q) => p - q);
  const avg = dates.length > 1 ? Math.round((dates[dates.length - 1] - dates[0]) / 864e5 / (dates.length - 1)) : null;
  const lt = {}; apps.forEach(a => Object.entries(a.langs).forEach(([n, v]) => lt[n] = (lt[n] || 0) + v));
  let ls = Object.entries(lt).sort((p, q) => q[1] - p[1]);
  const lTotal = ls.reduce((s, p) => s + p[1], 0);
  const top = ls.slice(0, 5).map(([n, v]) => ({ n, v, c: langColor(n) }));
  const rest = ls.slice(5).reduce((s, p) => s + p[1], 0); if (rest) top.push({ n: 'Other', v: rest, c: '#64748b' });
  const now = new Date(), months = [];
  for (let i = 11; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push({ k: d.getFullYear() * 12 + d.getMonth(), l: d.toLocaleString('en', { month: 'short' }), n: 0 }); }
  rels.forEach(x => { const d = new Date(x.r.date), k = d.getFullYear() * 12 + d.getMonth(); const m = months.find(z => z.k === k); if (m) m.n++; });
  const mx = Math.max(1, ...months.map(m => m.n));
  const bars = months.map((m, i) => { const h = m.n / mx * 70; return `<g><rect x="${i * 24 + 6}" y="${86 - h}" width="14" height="${Math.max(h, 2)}" rx="4" class="${m.n ? 'bar' : 'bar zero'}"/>${m.n ? `<text x="${i * 24 + 13}" y="${80 - h}" text-anchor="middle" class="bt">${m.n}</text>` : ''}<text x="${i * 24 + 13}" y="100" text-anchor="middle" class="bl">${m.l[0]}</text></g>`; }).join('');
  const byRel = apps.slice().sort((p, q) => q.releases.length - p.releases.length).slice(0, 5);
  const maxR = Math.max(1, ...byRel.map(a => a.releases.length));
  const byDl = apps.filter(a => dls(a)).sort((p, q) => dls(q) - dls(p)).slice(0, 5);
  const maxD = Math.max(1, ...byDl.map(dls));
  el.innerHTML = `<div class="kpis">
      <div class="kpi"><b>${apps.length}</b><span>apps</span></div>
      <div class="kpi"><b>${rels.length}</b><span>releases</span></div>
      <div class="kpi"><b>${num(dl)}</b><span>downloads</span></div>
      <div class="kpi"><b>${num(commits)}</b><span>commits</span></div>
      <div class="kpi"><b>${num(stars)}</b><span>stars</span></div>
      <div class="kpi"><b>${apps.filter(a => a.private).length}</b><span>private</span></div>
    </div>
    <div class="panel"><h3>Languages</h3><div class="donut-row">${donut(top)}<div class="legend col">${top.map(p => `<span><i class="ldot" style="background:${p.c}"></i>${esc(p.n)}<em>${(p.v / lTotal * 100).toFixed(0)}%</em></span>`).join('')}</div></div></div>
    <div class="panel"><h3>Releases, last 12 months</h3><svg viewBox="0 0 288 106" class="bars">${bars}</svg></div>
    <div class="panel"><h3>Most versions</h3>${byRel.map(a => `<button class="rank" data-act="open" data-id="${a.id}" data-tab="versions"><span>${esc(a.name)}</span><i style="--w:${a.releases.length / maxR * 100}%"></i><b>${a.releases.length}</b></button>`).join('')}</div>
    ${byDl.length ? `<div class="panel"><h3>Most downloaded</h3>${byDl.map(a => `<button class="rank" data-act="open" data-id="${a.id}"><span>${esc(a.name)}</span><i style="--w:${dls(a) / maxD * 100}%"></i><b>${num(dls(a))}</b></button>`).join('')}</div>` : ''}
    <div class="panel facts"><h3>Good to know</h3>
      <p>Your first repo is <b>${span(oldest, Date.now())}</b> old.</p>
      ${avg != null ? `<p>You ship a release about every <b>${avg} ${avg === 1 ? 'day' : 'days'}</b>.</p>` : ''}
      ${rels.length ? `<p>Your newest release is <b>${esc(rels.sort((p, q) => new Date(q.r.date) - new Date(p.r.date))[0].a.name)} ${esc(rels[0].r.tag)}</b>.</p>` : ''}
    </div>`;
}

/* ---------- rendering: settings ---------- */
function sw(k) { return `<button class="switch ${P[k] ? 'on' : ''}" role="switch" aria-checked="${!!P[k]}" data-act="tog" data-k="${k}"></button>`; }
function renderSettings() {
  const u = S.user, hidden = UD.hidden.length;
  const scope = S.demo ? 'Demo mode, no GitHub account connected' : S.scopes == null ? 'Token connected' : S.scopes === '' ? 'Fine-grained token' : S.scopes.split(',').map(x => x.trim()).includes('repo') ? 'Token can read private repos' : 'Token cannot read private repos. Add the repo scope.';
  $('#settings').innerHTML = `
  <div class="acct">
    ${u && u.avatar ? `<img src="${esc(u.avatar)}" alt="">` : `<div class="aico-ph">${logo(46)}</div>`}
    <div><b>${u ? esc(u.name) : 'Demo'}</b><span>${u ? '@' + esc(u.login) : 'sample data'}</span><em>${esc(scope)}</em></div>
    ${u && u.url ? `<a class="icon-btn" href="${esc(u.url)}" target="_blank" rel="noopener" aria-label="Open GitHub profile">${ic('github')}</a>` : ''}
  </div>
  <h3 class="sec">Appearance</h3>
  <div class="group">
    <div class="row col"><span>Theme</span><div class="seg3">${THEMES.map(([k, n]) => `<button class="${P.theme === k ? 'on' : ''}" data-act="theme" data-v="${k}">${n}</button>`).join('')}</div></div>
    <div class="row col"><span>Accent</span><div class="swatches">${ACCENTS.map((c, i) => `<button class="swt ${P.accent === i ? 'on' : ''}" style="--a:${c.a};--b:${c.b}" data-act="accent" data-v="${i}" aria-label="${c.n}"></button>`).join('')}</div></div>
    <div class="row"><span>Door-opening intro</span>${sw('splash')}</div>
    <div class="row"><span>Haptic taps</span>${sw('haptics')}</div>
  </div>
  <h3 class="sec">Data</h3>
  <div class="group">
    <div class="row"><span>Sync when I open the app<small>If data is over 30 minutes old</small></span>${sw('autoSync')}</div>
    <div class="row"><span>Show forks<small>Forked repos are hidden by default</small></span>${sw('showForks')}</div>
    <button class="row btn-row" data-act="sync"><span>Sync now<small>${S.syncedAt ? 'Last synced ' + rel(S.syncedAt) + ' · ' + fmtT(S.syncedAt) : 'Not synced yet'}</small></span>${ic('sync')}</button>
    ${hidden ? `<button class="row btn-row" data-act="unhide"><span>Show hidden apps<small>${hidden} hidden</small></span>${ic('eye')}</button>` : ''}
    <button class="row btn-row" data-act="exportJSON"><span>Export everything (JSON)<small>Apps, versions, stars, notes</small></span>${ic('download')}</button>
    <button class="row btn-row" data-act="exportMD"><span>Export a Markdown report<small>All apps with full changelogs</small></span>${ic('download')}</button>
    <button class="row btn-row" data-act="importJSON"><span>Restore stars and notes<small>From a HexVault export file</small></span>${ic('upload')}</button>
  </div>
  <h3 class="sec">Security</h3>
  <div class="group">
    <button class="row btn-row" data-act="pin"><span>App lock<small>${UD.pin ? 'On. Locks after 30 seconds away.' : 'Protect the vault with a 4 digit PIN'}</small></span><b class="state">${UD.pin ? 'Change' : 'Set up'}</b></button>
    ${UD.pin ? `<button class="row btn-row" data-act="pinOff"><span>Turn off app lock</span>${ic('lock')}</button>` : ''}
    <div class="row"><span>GitHub rate limit<small>Resets ${S.rate ? fmtT(S.rate.reset) : 'after your first sync'}</small></span><b class="state">${S.rate ? S.rate.left + ' / ' + S.rate.limit : '—'}</b></div>
  </div>
  <h3 class="sec">App</h3>
  <div class="group">
    ${deferredInstall ? `<button class="row btn-row" data-act="install"><span>Install HexVault<small>Add it to your home screen</small></span>${ic('phone')}</button>` : ''}
    <button class="row btn-row" data-act="clearCache"><span>Clear saved data<small>Keeps your login, forces a fresh sync</small></span>${ic('trash')}</button>
    <button class="row btn-row danger" data-act="logout"><span>${S.demo ? 'Leave demo' : 'Sign out'}</span>${ic('close')}</button>
  </div>
  <div class="about">${logo(40)}<b>HexVault ${APP_VERSION}</b><span>Every app. Every version. One vault.</span></div>`;
}

/* ---------- exports ---------- */
function exportJSON() {
  const data = { app: 'HexVault', version: APP_VERSION, exportedAt: new Date().toISOString(), user: S.user && S.user.login, favs: UD.favs, notes: UD.notes, hidden: UD.hidden, emoji: UD.emoji, apps: S.apps };
  download(`hexvault-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), 'application/json');
  toast('Export saved to Downloads', 'ok');
}
function exportMD() {
  let t = `# HexVault report\n\nGenerated ${fmtT(Date.now())}${S.user ? ' for @' + S.user.login : ''}\n\n`;
  for (const a of baseApps().slice().sort((p, q) => p.name.localeCompare(q.name))) {
    const l = latest(a);
    t += `## ${a.name}\n\n${a.desc || '_No description_'}\n\n- Repository: ${a.url}${a.private ? ' (private)' : ''}\n- Created: ${fmt(a.created)}\n${a.first ? `- First commit: ${fmt(a.first)}\n` : ''}- Latest version: ${l ? l.tag + ' on ' + fmt(l.date) : 'none'}\n- Versions: ${a.releases.length}\n- Downloads: ${dls(a)}\n\n`;
    if (a.releases.length) { t += '### Changelog\n\n'; for (const r of a.releases) t += `#### ${r.tag} (${fmt(r.date)})\n\n${r.body || '_No notes_'}\n\n`; }
  }
  download('hexvault-report.md', t, 'text/markdown');
  toast('Report saved to Downloads', 'ok');
}
function importJSON(file) {
  const fr = new FileReader();
  fr.onload = () => {
    try {
      const d = JSON.parse(fr.result);
      if (d.app !== 'HexVault') throw new Error('bad');
      UD.favs = Array.from(new Set([...UD.favs, ...(d.favs || [])]));
      UD.notes = Object.assign({}, d.notes || {}, UD.notes);
      UD.emoji = Object.assign({}, d.emoji || {}, UD.emoji);
      saveUD(); renderAll(); toast('Stars and notes restored', 'ok');
    } catch { toast('That does not look like a HexVault export', 'bad'); }
  };
  fr.readAsText(file);
}

/* ---------- theme ---------- */
function applyPrefs() {
  const r = document.documentElement;
  r.dataset.theme = P.theme;
  const ac = ACCENTS[P.accent] || ACCENTS[0];
  r.style.setProperty('--acc', ac.a); r.style.setProperty('--acc2', ac.b);
  $('#metaTheme').setAttribute('content', P.theme === 'light' ? '#eef2f6' : P.theme === 'amoled' ? '#000000' : '#0b0f14');
}

/* ---------- fun: hex burst ---------- */
function burst() {
  const box = document.createElement('div'); box.className = 'burst';
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('i');
    const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 170;
    s.style.cssText = `--x:${Math.cos(ang) * dist}px;--y:${Math.sin(ang) * dist}px;--r:${Math.random() * 240 - 120}deg;--sz:${10 + Math.random() * 16}px;--d:${Math.random() * .15}s`;
    box.appendChild(s);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 1400);
}

/* ---------- lock ---------- */
async function hashPin(p) {
  const salt = (UD.pin && UD.pin.s) || '';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + p));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
function pinPad({ title, sub, cancel, brand }) {
  return new Promise(res => {
    const L = $('#lock'); L.classList.remove('hidden'); let v = '';
    const draw = () => {
      L.innerHTML = `<div class="lock-in">${brand ? `<div class="lock-logo">${logo(64)}</div>` : ''}<h2>${esc(title)}</h2><p>${esc(sub || '')}</p>
        <div class="dots" id="pinDots">${[0, 1, 2, 3].map(i => `<i class="${i < v.length ? 'on' : ''}"></i>`).join('')}</div>
        <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, cancel ? 'x' : '', 0, 'del'].map(k => k === '' ? '<span></span>' : `<button class="key" data-k="${k}">${k === 'del' ? '⌫' : k === 'x' ? 'Cancel' : k}</button>`).join('')}</div></div>`;
      $$('.key', L).forEach(b => b.onclick = () => {
        const k = b.dataset.k; buzz(6);
        if (k === 'x') return res(null);
        if (k === 'del') v = v.slice(0, -1); else if (v.length < 4) v += k;
        draw();
        if (v.length === 4) setTimeout(() => res(v), 120);
      });
    };
    draw();
  });
}
const hideLock = () => { $('#lock').classList.add('hidden'); $('#lock').innerHTML = ''; };
let locked = false;
async function unlock() {
  if (!UD.pin) return;
  locked = true;
  while (true) {
    const p = await pinPad({ title: 'Welcome back', sub: 'Enter your PIN to open the vault', brand: true });
    if (p && await hashPin(p) === UD.pin.h) break;
    const d = $('#pinDots'); if (d) d.classList.add('shake'); buzz([30, 40, 30]); await sleep(350);
  }
  locked = false; hideLock();
}
async function setPin() {
  const a = await pinPad({ title: UD.pin ? 'New PIN' : 'Choose a PIN', sub: 'Pick 4 digits', cancel: true });
  if (!a) return hideLock();
  const b = await pinPad({ title: 'Confirm your PIN', sub: 'Enter the same 4 digits', cancel: true });
  hideLock();
  if (!b) return;
  if (a !== b) return toast('The PINs did not match', 'bad');
  const s = Math.random().toString(36).slice(2);
  UD.pin = { s, h: '' }; UD.pin.h = await hashPin(a); saveUD(); renderSettings(); toast('App lock is on', 'ok');
}

/* ---------- login / session ---------- */
function showLogin(err) {
  $('#app').classList.add('hidden'); $('#login').classList.remove('hidden');
  const e = $('#loginErr'); if (err) { e.textContent = err; e.classList.remove('hidden'); } else e.classList.add('hidden');
}
async function doLogin() {
  const tok = $('#tok').value.trim();
  if (!tok) { showLogin('Paste your GitHub token first.'); return; }
  const btn = $('#btnLogin'); btn.disabled = true; btn.textContent = 'Checking token…';
  S.token = tok;
  try {
    const u = await gh('/user');
    S.user = { login: u.login, name: u.name || u.login, avatar: u.avatar_url, url: u.html_url };
    LS.set('token', tok); LS.set('user', S.user); S.demo = false;
    $('#tok').value = '';
    enter(); sync();
  } catch (e) { S.token = null; showLogin(e.message); }
  finally { btn.disabled = false; btn.textContent = 'Sign in with GitHub'; }
}
function enter() {
  $('#login').classList.add('hidden'); $('#app').classList.remove('hidden');
  navTo('vault'); renderAll();
}
function startDemo() {
  S.demo = true; S.user = { login: 'you', name: 'Demo', avatar: '', url: '' }; S.apps = demoApps(); S.syncedAt = Date.now();
  enter();
}
async function logout() {
  const ok = await ask({ title: S.demo ? 'Leave demo?' : 'Sign out?', text: S.demo ? 'You will go back to the sign-in screen.' : 'This removes your token and saved app data from this device. Your stars and notes stay.', ok: S.demo ? 'Leave' : 'Sign out', danger: true });
  if (!ok) return;
  S.token = null; S.user = null; S.apps = []; S.demo = false; S.syncedAt = null; S.scopes = null;
  LS.del('token'); LS.del('user'); await idb.clear();
  $('#detail').classList.remove('open'); showLogin();
}

/* ---------- navigation ---------- */
function navTo(v) {
  S.view = v;
  $$('.view').forEach(x => x.classList.toggle('active', x.id === 'v-' + v));
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  const el = $('#v-' + v); if (el) el.scrollTop = 0;
  if (v === 'timeline') renderTimeline(); if (v === 'stats') renderStats(); if (v === 'settings') renderSettings();
}
function renderAll() { renderHello(); renderSpot(); renderChips(); renderCards(); renderTimeline(); renderStats(); renderSettings(); }

/* ---------- click router ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const act = t.dataset.act, id = t.dataset.id;
  if (act === 'fav') {
    e.stopPropagation();
    const i = UD.favs.indexOf(+id), on = i < 0;
    if (on) UD.favs.push(+id); else UD.favs.splice(i, 1);
    saveUD(); buzz(10);
    t.classList.toggle('on', on);
    if (!$('#detail').classList.contains('open')) { renderChips(); if (S.filter === 'fav') renderCards(); }
    return;
  }
  buzz(6);
  switch (act) {
    case 'open': openDetail(id, t.dataset.tab); break;
    case 'back': closeDetail(); break;
    case 'nav': navTo(t.dataset.v); break;
    case 'sync': sync(); break;
    case 'filter': S.filter = t.dataset.f; renderChips(); renderCards(); break;
    case 'clear': S.filter = 'all'; S.q = ''; $('#q').value = ''; renderChips(); renderCards(); break;
    case 'layout': P.layout = P.layout === 'tiles' ? 'cards' : 'tiles'; saveP(); renderCards(); break;
    case 'tab': D.tab = t.dataset.tab; renderDetailBody(); $('#detail').scrollTo({ top: $('#dTabs').offsetTop - 60, behavior: 'smooth' }); break;
    case 'toggleRel': { const r = +t.dataset.rel; D.open.has(r) ? D.open.delete(r) : D.open.add(r); t.closest('.rel').classList.toggle('open'); break; }
    case 'copy': copy(t.dataset.text); break;
    case 'copyLog': { const a = appById(D.id); copy(`# ${a.name} changelog\n\n` + a.releases.map(r => `## ${r.tag} (${fmt(r.date)})\n\n${r.body || '_No notes_'}`).join('\n\n'), 'Changelog copied'); break; }
    case 'share': {
      const a = appById(D.id), l = latest(a);
      const text = `${a.name}${l ? ' ' + l.tag : ''}${a.desc ? ' - ' + a.desc : ''}`;
      if (navigator.share && !S.demo) { try { await navigator.share({ title: a.name, text, url: a.url }); } catch { } } else copy(`${text}\n${a.url}`, 'Summary copied');
      break;
    }
    case 'hide': {
      const a = appById(D.id);
      if (await ask({ title: `Hide ${a.name}?`, text: 'It disappears from your vault but stays on GitHub. You can bring it back in Settings.', ok: 'Hide' })) { UD.hidden.push(a.id); saveUD(); closeDetail(); renderAll(); toast('Hidden from your vault'); }
      break;
    }
    case 'unhide': UD.hidden = []; saveUD(); renderAll(); toast('All apps are back', 'ok'); break;
    case 'emoji': {
      const a = appById(D.id);
      const v = await ask({ title: 'Icon for ' + a.name, text: 'Type an emoji or up to 2 letters. Leave empty for the default.', input: { value: UD.emoji[a.id] || '', placeholder: '🚀', maxlength: 4 }, ok: 'Save' });
      if (v === null) break;
      if (v.trim()) UD.emoji[a.id] = v.trim(); else delete UD.emoji[a.id];
      saveUD(); $('#detail').innerHTML = detailShell(a); renderDetailBody(); break;
    }
    case 'theme': P.theme = t.dataset.v; saveP(); applyPrefs(); renderSettings(); break;
    case 'accent': P.accent = +t.dataset.v; saveP(); applyPrefs(); renderSettings(); break;
    case 'tog': P[t.dataset.k] = !P[t.dataset.k]; saveP(); if (t.dataset.k === 'showForks') renderAll(); else renderSettings(); break;
    case 'exportJSON': exportJSON(); break;
    case 'exportMD': exportMD(); break;
    case 'importJSON': $('#importFile').click(); break;
    case 'pin': setPin(); break;
    case 'pinOff': UD.pin = null; saveUD(); renderSettings(); toast('App lock is off'); break;
    case 'install': if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; renderSettings(); } break;
    case 'clearCache': await idb.clear(); S.apps = []; S.syncedAt = null; renderAll(); toast('Saved data cleared'); sync(); break;
    case 'logout': logout(); break;
    case 'exitDemo': S.demo = false; S.apps = []; S.user = null; showLogin(); break;
  }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card')) { e.preventDefault(); e.target.click(); } if (e.key === 'Escape') closeDetail(); });

/* ---------- boot ---------- */
async function boot() {
  applyPrefs();
  $$('[data-ic]').forEach(el => { el.innerHTML = ic(el.dataset.ic); });
  $('#spLogo').innerHTML = logo(132, true);
  $('#spName').innerHTML = 'HexVault'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
  $('#loginLogo').innerHTML = logo(92);
  $('#brandLogo').innerHTML = logo(26);
  $('#sort').value = P.sort;
  const t0 = Date.now();

  $('#btnLogin').onclick = doLogin;
  $('#tok').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  $('#tokEye').onclick = () => { const i = $('#tok'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; $('#tokEye').innerHTML = ic(show ? 'eyeoff' : 'eye'); };
  $('#btnDemo').onclick = startDemo;
  $('#q').addEventListener('input', e => { S.q = e.target.value; renderCards(); });
  $('#sort').addEventListener('change', e => { P.sort = e.target.value; saveP(); renderCards(); });
  $('#importFile').addEventListener('change', e => { if (e.target.files[0]) importJSON(e.target.files[0]); e.target.value = ''; });
  window.addEventListener('popstate', () => closeDetail(true));
  window.addEventListener('online', () => { $('#offline').classList.add('hidden'); });
  window.addEventListener('offline', () => { $('#offline').classList.remove('hidden'); });
  if (!navigator.onLine) $('#offline').classList.remove('hidden');
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (S.view === 'settings') renderSettings(); });
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden) hiddenAt = Date.now();
    else if (UD.pin && !locked && S.token && Date.now() - hiddenAt > 30000) await unlock();
  });
  // pull to refresh
  const v = $('#v-vault'), ptr = $('#ptr'); let y0 = null, dy = 0;
  v.addEventListener('touchstart', e => { y0 = v.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  v.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 0) { ptr.style.opacity = Math.min(1, dy / 80); ptr.style.transform = `translate(-50%,${Math.min(dy, 120) / 2}px) rotate(${dy * 3}deg)`; } }, { passive: true });
  v.addEventListener('touchend', () => { if (y0 != null && dy > 90) sync(); ptr.style.opacity = 0; ptr.style.transform = ''; y0 = null; dy = 0; });

  const saved = await idb.get('vault');
  if (saved && S.token) { S.apps = saved.apps || []; S.syncedAt = saved.syncedAt; if (saved.user) S.user = saved.user; }

  const sp = $('#splash');
  if (P.splash) await sleep(Math.max(0, 2300 - (Date.now() - t0)));
  sp.classList.add('out'); setTimeout(() => sp.remove(), 900);

  if (UD.pin && S.token) await unlock();
  if (S.token) {
    enter();
    if (P.autoSync && (!S.syncedAt || Date.now() - S.syncedAt > 30 * 60 * 1000)) sync(false);
  } else showLogin();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
}
boot();
