// ===== YOUR CONTENT =====
const DATA = {
  "title": "For Evie",
  "subtitle": "A mixtape, made just for you",
  "songs": [
    {
      "title": "Song title one",
      "lyrics": "Write the lyrics of your first song here.\nEvery line break stays as you type it."
    },
    {
      "title": "Song title two",
      "lyrics": "Lyrics of your second song."
    },
    {
      "title": "Song title three",
      "lyrics": "Lyrics of your third song."
    }
  ],
  "production": [
    {
      "type": "text",
      "value": "How this mixtape was made. Tell the story behind it here."
    }
  ],
  "foryou": {
    "title": "Evie,",
    "text": "Write your personal message here.\n\nThis text is just for you."
  },
  "contact": {
    "title": "Say hi",
    "text": "Your name\nyou@example.com\n@yourhandle"
  }
};
const EDITABLE = false;   // open index.html#edit to edit again
const CSS_SRC = ":root{--bg:#f4ead6;--ink:#35291f;--mut:#8b7b66;--acc:#6b7d62;--glass:rgba(255,251,242,.5);--edge:rgba(255,255,255,.78)}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nbody{margin:0;min-height:100vh;background:var(--bg);color:var(--ink);font:16px/1.6 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif;padding:max(14px,env(safe-area-inset-top)) 14px calc(40px + env(safe-area-inset-bottom))}\n.bg{position:fixed;inset:0;z-index:-1;overflow:hidden}\n.bg i{position:absolute;border-radius:50%;filter:blur(64px);opacity:.75}\n.bg i:nth-child(1){width:300px;height:300px;background:#f3d9a4;top:-70px;left:-90px}\n.bg i:nth-child(2){width:340px;height:340px;background:#e9c2b0;top:42%;right:-130px}\n.bg i:nth-child(3){width:300px;height:300px;background:#c9d5b8;bottom:-90px;left:5%}\n#app{max-width:620px;margin:0 auto}\n.card{position:relative;background:var(--glass);-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);border:1px solid var(--edge);border-radius:26px;box-shadow:0 10px 32px rgba(110,85,50,.12),inset 0 1px 0 rgba(255,255,255,.85);padding:20px;margin-bottom:14px}\nh1,h2,.serif{font-family:Georgia,\"Iowan Old Style\",\"Palatino Linotype\",serif;font-weight:400}\nh1{font-size:2.3rem;line-height:1.15;margin:.1em 0 .2em;font-style:italic}\nh2{font-size:1.3rem;margin:0 0 .4em}\n.hero{text-align:center;padding:36px 20px}\n.sub{color:var(--mut);margin:0}\n.tabs{position:sticky;top:max(8px,env(safe-area-inset-top));z-index:5;display:flex;gap:4px;padding:5px;border-radius:999px}\n.tabs button{flex:1;border:0;background:none;padding:10px 0;border-radius:999px;font:inherit;font-weight:600;font-size:.92rem;color:var(--mut);cursor:pointer}\n.tabs button.on{background:rgba(255,255,255,.88);color:var(--ink);box-shadow:0 2px 8px rgba(110,85,50,.16)}\n.song{padding:0;overflow:hidden}\n.sum{display:flex;align-items:center;gap:12px;padding:17px 18px;cursor:pointer;list-style:none}\nsummary::-webkit-details-marker{display:none}\n.n{font-family:Georgia,serif;color:var(--acc);width:1.5em;flex:none}\n.t{flex:1;font-weight:600}\n.chev{width:9px;height:9px;flex:none;border-right:2px solid var(--mut);border-bottom:2px solid var(--mut);transform:rotate(45deg);transition:transform .25s}\ndetails[open] .chev{transform:rotate(-135deg)}\n.lyrics{white-space:pre-wrap;padding:0 18px 20px 48px;color:#5b4b3a;font-family:Georgia,serif;font-style:italic;line-height:1.75}\n.body{white-space:pre-wrap;margin:0}\n.letter{font-family:Georgia,\"Iowan Old Style\",serif;font-size:1.12rem;line-height:1.85}\n.item img,.item video{width:100%;display:block;border-radius:18px;background:rgba(0,0,0,.05)}\n.ratio{position:relative;padding-top:56.25%}\n.ratio iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:18px}\n.cap{margin:10px 2px 0;color:var(--mut);font-size:.92rem;white-space:pre-wrap}\n.contact{text-align:center;margin-top:26px}\n.contact a{color:var(--acc)}\n.empty{text-align:center;color:var(--mut)}\na:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\n/* edit mode */\n[contenteditable]{outline:1px dashed rgba(107,125,98,.7);border-radius:8px;padding:2px 6px;min-height:1.5em}\n[contenteditable]:empty::before{content:attr(data-ph);color:var(--mut);font-style:normal}\n.x{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.85);color:#9a4b3c;font-size:15px;cursor:pointer;z-index:2}\n.row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}\n.pill{border:1px solid var(--edge);background:rgba(255,255,255,.7);color:var(--ink);border-radius:999px;padding:9px 16px;font:inherit;font-size:.9rem;font-weight:600;cursor:pointer}\n.pill.main{background:var(--acc);color:#fff;border-color:transparent}\n.bar{position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));z-index:9;display:flex;gap:6px;padding:6px;border-radius:999px;width:max-content;max-width:calc(100% - 24px)}\n.edit-pad{height:70px}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n";

function app(DATA, EDITABLE, CSS_SRC){
  const root = document.getElementById('app');
  const canEdit = EDITABLE || location.hash === '#edit';
  const KEY = 'evie-mixtape-draft';
  let edit = false, tab = 'music';

  if (EDITABLE) try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) Object.assign(DATA, d); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DATA, (k, v) => (typeof v === 'string' && v.startsWith('blob:')) ? '' : v)); } catch (e) {} };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const E = (p, ph) => edit ? ` contenteditable="plaintext-only" data-p="${p}" data-ph="${esc(ph || '')}"` : '';
  const link = s => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>').replace(/([\w.+-]+@[\w-]+\.[\w.-]+)/g, '<a href="mailto:$1">$1</a>');
  const setPath = (p, v) => { const k = p.split('.'), last = k.pop(); k.reduce((o, x) => o[x], DATA)[last] = v; };

  function media(it){
    if (it.type === 'image') return `<img src="${esc(it.value)}" alt="">`;
    const m = (it.value || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (m) return `<div class="ratio"><iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen loading="lazy"></iframe></div>`;
    return `<video controls playsinline preload="metadata" src="${esc(it.value)}"></video>`;
  }

  function music(){
    if (!DATA.songs.length) return `<p class="empty">No songs yet.</p>`;
    return DATA.songs.map((s, i) => {
      const head = `<span class="n">${i + 1}</span><span class="t"${E(`songs.${i}.title`, 'Song title')}>${esc(s.title)}</span>`;
      const lyr = `<div class="lyrics"${E(`songs.${i}.lyrics`, 'Lyrics')}>${esc(s.lyrics)}</div>`;
      const del = edit ? `<button class="x" data-a="del" data-p="songs.${i}" aria-label="Delete song">✕</button>` : '';
      return edit
        ? `<div class="card song">${del}<div class="sum" style="padding-right:46px">${head}</div>${lyr}</div>`
        : `<details class="card song"><summary class="sum">${head}<span class="chev"></span></summary>${lyr}</details>`;
    }).join('') + (edit ? `<div class="row"><button class="pill" data-a="song">+ Add song</button></div>` : '');
  }

  function production(){
    const items = DATA.production.map((it, i) => {
      const del = edit ? `<button class="x" data-a="del" data-p="production.${i}" aria-label="Delete">✕</button>` : '';
      if (it.type === 'text') return `<article class="card item">${del}<p class="body"${E(`production.${i}.value`, 'Write something…')}>${esc(it.value)}</p></article>`;
      const cap = (edit || it.caption) ? `<p class="cap"${E(`production.${i}.caption`, 'Caption (optional)')}>${esc(it.caption)}</p>` : '';
      return `<article class="card item">${del}${media(it)}${cap}</article>`;
    }).join('');
    const add = edit ? `<div class="row"><button class="pill" data-a="text">+ Text</button><button class="pill" data-a="image">+ Image</button><button class="pill" data-a="vlink">+ Video link</button><button class="pill" data-a="vfile">+ Video file</button></div>` : '';
    return (items || `<p class="empty">Nothing here yet.</p>`) + add;
  }

  function foryou(){
    return `<div class="card"><h2${E('foryou.title', 'Title')}>${esc(DATA.foryou.title)}</h2><p class="body letter"${E('foryou.text', 'Write your text…')}>${esc(DATA.foryou.text)}</p></div>`;
  }

  function render(){
    const y = window.scrollY;
    document.title = DATA.title;
    const tabs = [['music', 'Music'], ['production', 'Production'], ['foryou', 'For you']];
    root.innerHTML = `
      <header class="card hero"><h1${E('title', 'Title')}>${esc(DATA.title)}</h1><p class="sub"${E('subtitle', 'Subtitle')}>${esc(DATA.subtitle)}</p></header>
      <nav class="card tabs" style="padding:5px;margin-bottom:14px">${tabs.map(t => `<button data-a="tab" data-t="${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</nav>
      <main>${tab === 'music' ? music() : tab === 'production' ? production() : foryou()}</main>
      <footer class="card contact"><h2${E('contact.title', 'Title')}>${esc(DATA.contact.title)}</h2><p class="body"${E('contact.text', 'Contact details')}>${edit ? esc(DATA.contact.text) : link(DATA.contact.text)}</p></footer>
      ${canEdit ? `<div class="edit-pad"></div><div class="card bar" style="padding:6px;margin:0"><button class="pill ${edit ? 'main' : ''}" data-a="edit">${edit ? 'Done' : 'Edit'}</button>${edit ? `<button class="pill" data-a="export">Export ZIP</button>` : ''}</div>` : ''}`;
    window.scrollTo(0, y);
  }

  const shrink = f => new Promise(r => { const im = new Image(); im.onload = () => { const s = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); r(c.toDataURL('image/jpeg', .85)); }; im.src = URL.createObjectURL(f); });

  function pick(kind){
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = kind === 'image' ? 'image/*' : 'video/*';
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      if (kind === 'image') DATA.production.push({ type: 'image', value: await shrink(f), caption: '' });
      else DATA.production.push({ type: 'video', value: URL.createObjectURL(f), ext: (f.name.split('.').pop() || 'mp4').toLowerCase(), caption: '' });
      render(); save();
    };
    inp.click();
  }

  function zip(files){
    const T = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
    const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    for (const [name, data] of files) {
      const nm = enc.encode(name), c = crc(data), h = new DataView(new ArrayBuffer(30)), g = new DataView(new ArrayBuffer(46));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, c, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true);
      g.setUint32(0, 0x02014b50, true); g.setUint16(4, 20, true); g.setUint16(6, 20, true); g.setUint16(8, 0x0800, true); g.setUint32(16, c, true); g.setUint32(20, data.length, true); g.setUint32(24, data.length, true); g.setUint16(28, nm.length, true); g.setUint32(42, off, true);
      parts.push(h.buffer, nm, data); cen.push(g.buffer, nm); off += 30 + nm.length + data.length;
    }
    const size = cen.reduce((a, b) => a + b.byteLength, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob([...parts, ...cen, e.buffer], { type: 'application/zip' });
  }

  async function exportZip(){
    const enc = new TextEncoder(), files = [], copy = JSON.parse(JSON.stringify(DATA)); let n = 0;
    for (const it of copy.production) {
      if (it.type === 'image' && it.value.startsWith('data:')) {
        files.push([`assets/image-${++n}.jpg`, new Uint8Array(await (await fetch(it.value)).arrayBuffer())]); it.value = `assets/image-${n}.jpg`;
      } else if (it.type === 'video' && it.value.startsWith('blob:')) {
        const p = `assets/video-${++n}.${it.ext || 'mp4'}`;
        files.push([p, new Uint8Array(await (await fetch(it.value)).arrayBuffer())]); it.value = p;
      }
    }
    let css = '';
    try { css = await (await fetch('style.css')).text(); } catch (e) {}
    if (!css) css = CSS_SRC;   // file:// blocks reading style.css, so a built-in copy is used
    const html = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>${esc(copy.title)}</title>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<div class="bg"><i></i><i></i><i></i></div>\n<div id="app"></div>\n<script src="script.js"></script>\n</body>\n</html>\n`;
    const js = `// ===== YOUR CONTENT =====\nconst DATA = ${JSON.stringify(copy, null, 2)};\nconst EDITABLE = false;   // open index.html#edit to edit again\nconst CSS_SRC = ${JSON.stringify(css)};\n\n${app.toString()}\n\napp(DATA, EDITABLE, CSS_SRC);\n`;
    files.unshift(['index.html', enc.encode(html)], ['style.css', enc.encode(css)], ['script.js', enc.encode(js)]);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(zip(files)); a.download = 'evie-mixtape.zip'; document.body.appendChild(a); a.click(); a.remove();
  }

  root.addEventListener('input', e => { const el = e.target.closest('[data-p]'); if (el) { setPath(el.dataset.p, el.innerText.replace(/\n$/, '')); save(); } });
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    const v = a.dataset.a;
    if (v === 'tab') tab = a.dataset.t;
    else if (v === 'edit') edit = !edit;
    else if (v === 'del') { const [k, i] = a.dataset.p.split('.'); DATA[k].splice(+i, 1); }
    else if (v === 'song') DATA.songs.push({ title: '', lyrics: '' });
    else if (v === 'text') DATA.production.push({ type: 'text', value: '' });
    else if (v === 'vlink') { const u = prompt('Paste a YouTube link or a direct video URL (.mp4)'); if (!u) return; DATA.production.push({ type: 'video', value: u.trim(), caption: '' }); }
    else if (v === 'image' || v === 'vfile') { pick(v); return; }
    else if (v === 'export') { exportZip(); return; }
    render(); save();
  });
  render();
}

app(DATA, EDITABLE, CSS_SRC);
