const KEY = 'portfolio-data-aya';
const DEF = {
  projects: () => ({title: 'مشروع جديد', desc: 'وصف مختصر للمشروع.', tags: ['Tech'], banner: '', github: '', demo: ''}),
  skills: () => ({icon: 'x', img: '', title: 'فئة جديدة', items: ['مهارة']}),
  steps: () => ({title: 'خطوة جديدة', desc: 'وصف الخطوة.'}),
  faq: () => ({q: 'سؤال جديد؟', a: 'الإجابة هنا.'}),
  certs: () => ({title: 'اسم الشهادة', issuer: 'الجهة المانحة', date: '2026', link: '', img: ''})
};
ed = true; lang = 'ar'; data = load();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.version === DEFAULT.version) return s; } catch (e) {} return JSON.parse(JSON.stringify(DEFAULT)); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { toast('تعذّر الحفظ في المتصفح — صدّر البيانات يدوياً'); } }
function toast(t) { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2600); }
function setDeep(root, p, v) {
  const k = p.split('.'); let o = root;
  k.slice(0, -1).forEach((x, n) => { if (o[x] == null) o[x] = /^\d+$/.test(k[n + 1]) ? [] : {}; o = o[x]; });
  o[k[k.length - 1]] = v;
}
function setP(p, v) { setDeep(lang === 'en' ? (data.en = data.en || {}) : data, p, v); }
const ask = (l, cur) => { const v = prompt(l, cur || ''); return v === null ? cur : v.trim(); };
const TH = {bg: 'الخلفية', card: 'الكروت', card2: 'الشرائح والأزرار', line: 'الحدود', gold: 'اللون الأساسي (الذهبي)', cy: 'السيان (الأيقونات)', gr: 'الأخضر (الشارات)', txt: 'النص', mut: 'النص الثانوي', on: 'نص الأزرار الذهبية'};
document.addEventListener('input', ev => { const k = ev.target.dataset && ev.target.dataset.t; if (!k) return; data.theme = {...(data.theme || {}), [k]: ev.target.value}; applyTheme(data); save(); });
const _render = render;
render = function () {
  const wasOpen = ['tp', 'hp', 'lp'].filter(id => document.getElementById(id) && document.getElementById(id).classList.contains('on'));
  document.querySelectorAll('.tools,.panel').forEach(x => x.remove());
  _render();
  document.body.insertAdjacentHTML('beforeend', `<div class="tools">
   <button class="btn gold" data-a="add" data-k="projects">+ مشروع</button><button class="btn" data-a="add" data-k="skills">+ مهارات</button>
   <button class="btn" data-a="add" data-k="steps">+ خطوة</button><button class="btn" data-a="add" data-k="faq">+ سؤال</button><button class="btn gold" data-a="add" data-k="certs">+ شهادة</button>
   <button class="btn gold" data-a="theme">الألوان</button><button class="btn" data-a="hero" data-i="0">خلفية المقدمة</button><button class="btn gold" data-a="hpanel">أزرار المقدمة</button><button class="btn gold" data-a="lpanel">الإنجليزي (EN)</button><button class="btn" data-a="links">روابط التواصل</button><button class="btn" data-a="copy">نسخ JSON</button>
   <button class="btn gold" data-a="dl">تحميل data.js</button><button class="btn" data-a="import">استيراد</button><button class="btn" data-a="reset">إعادة ضبط</button>
   <span>نسخة التعديل (على جهازك فقط — لا ترفعها). الحفظ تلقائي. للنشر: حمّل data.js وضعه مكان القديم ثم ارفعه إلى GitHub. اضغط على صورتك أو صورة أي مهارة لتغييرها.</span></div>
   <div class="panel" id="tp"><h4>ألوان الموقع</h4>${Object.entries(TH).map(([k, l]) => `<label>${l}<input type="color" data-t="${k}" value="${(data.theme || {})[k] || THEME0[k]}"></label>`).join('')}<button class="btn" data-a="tdef">الألوان الافتراضية</button></div>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="panel" id="hp">${hpHTML()}</div>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="panel" id="lp">${lpHTML()}</div>`);
  wasOpen.forEach(id => document.getElementById(id).classList.add('on'));
};
document.addEventListener('focusout', e => {
  const t = e.target; if (!t.dataset) return;
  if (t.dataset.p) { const v = t.innerText.trim(); if (lang === 'en' && v === String(getP(view(), t.dataset.p) ?? '')) return; setP(t.dataset.p, v); save(); }
  else if (t.dataset.l) { const v = t.innerText.split(/[,،\n]/).map(s => s.trim()).filter(Boolean); if (lang === 'en' && v.join('|') === (getP(view(), t.dataset.l) || []).join('|')) return; setP(t.dataset.l, v); save(); }
});
document.addEventListener('paste', e => { if (!e.target.isContentEditable) return; e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
// ================= التحكم في أزرار المقدمة =================
const hb = () => {
  if (!data.heroBtns) { data.heroBtns = HB0('ar'); if (data.en || lang === 'en') (data.en = data.en || {}).heroBtns = HB0('en').map(b => ({label: b.label})); }
  return data.heroBtns;
};
const enBtns = () => data.en && data.en.heroBtns;
function refreshCta() { const el = document.querySelector('.cta'); if (el) el.innerHTML = heroBtns(); }
function rebuildHP() { const p = document.getElementById('hp'); if (p) p.innerHTML = hpHTML(); }
function openHP(i) {
  document.getElementById('tp').classList.remove('on'); document.getElementById('lp').classList.remove('on');
  const p = document.getElementById('hp'); p.classList.add('on');
  if (i != null) { const el = p.querySelector(`[data-hi="${i}"]`); if (el) { el.scrollIntoView({block: 'nearest'}); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1400); } }
}
function hpHTML() {
  const L = data.heroBtns || HB0('ar'), g = (data.theme || {}).gold || THEME0.gold, d2 = (data.theme || {}).card2 || THEME0.card2, tx = (data.theme || {}).txt || THEME0.txt, on = (data.theme || {}).on || THEME0.on, ln = (data.theme || {}).line || THEME0.line;
  const col = (b, f, lb, dflt, i) => `<label>${lb}<span class="r"><input type="color" class="hf" data-f="${f}" value="${hcol(b[f]) || dflt}" style="width:46px"><button class="btn sm" data-a="hclr" data-f="${f}" data-i="${i}" title="رجوع للون الافتراضي">↺</button></span></label>`;
  return `<h4>أزرار المقدمة</h4>` + L.map((b, i) => {
    const gold = b.style === 'gold';
    return `<div class="hb" data-hi="${i}">
    <div class="hbh"><b>زر ${i + 1}</b><span><button class="btn sm" data-a="hup" data-i="${i}" title="تحريك للأمام">→</button><button class="btn sm" data-a="hdn" data-i="${i}" title="تحريك للخلف">←</button><button class="btn sm red" data-a="hdel" data-i="${i}">حذف</button></span></div>
    <input class="hf" data-f="label" placeholder="${lang === 'en' ? 'English text' : 'النص المكتوب على الزر'}" value="${esc(lang === 'en' ? ((enBtns() || [])[i] || {}).label || '' : b.label)}">
    <input class="hf" data-f="href" dir="ltr" placeholder="الرابط  https://..." value="${esc(b.href === '@github' ? data.contact.github : b.href === '@linkedin' ? data.contact.linkedin : b.href)}">
    <select class="hf" data-f="style"><option value="gold"${gold ? ' selected' : ''}>شكل أساسي: ذهبي</option><option value="dark"${gold ? '' : ' selected'}>شكل أساسي: داكن</option></select>
    ${col(b, 'bg', 'لون الزر', gold ? g : d2, i)}${col(b, 'color', 'لون الكتابة', gold ? on : tx, i)}${col(b, 'border', 'لون الإطار', gold ? g : ln, i)}
    <div>${b.img ? `<img class="pv" src="${esc(hsrc(b.img))}" alt="">` : ''}<button class="btn" data-a="himg" data-i="${i}">${b.img ? 'تغيير الصورة' : 'إضافة صورة'}</button><button class="btn" data-a="himgurl" data-i="${i}">رابط صورة</button>${b.img ? `<button class="btn red" data-a="hnoimg" data-i="${i}">إزالة الصورة</button>` : ''}</div>
    ${b.img ? `<label>حجم الصورة<input type="range" class="hf" data-f="imgSize" min="12" max="80" value="${+b.imgSize || 22}"></label>` : ''}
  </div>`;
  }).join('') + `<button class="btn gold" data-a="hadd">+ زر جديد</button><button class="btn" data-a="hreset">رجوع للأزرار الأصلية</button>`;
}
document.addEventListener('input', ev => {
  const t = ev.target, f = t.dataset && t.dataset.f, h = t.closest && t.closest('[data-hi]'); if (!f || !h) return;
  if (f === 'label' && lang === 'en') { hb(); setDeep(data.en = data.en || {}, `heroBtns.${+h.dataset.hi}.label`, t.value); }
  else hb()[+h.dataset.hi][f] = f === 'imgSize' ? +t.value : t.value;
  save(); refreshCta();
});
document.addEventListener('change', ev => {
  const t = ev.target, h = t.closest && t.closest('[data-hi]'); if (!h || !t.dataset || t.dataset.f !== 'href') return;
  let v = t.value.trim(); if (/^(www\.|[\w-]+\.(com|net|org|io|dev|me|app|eg)(\/|$))/i.test(v)) { v = 'https://' + v; t.value = v; }
  hb()[+h.dataset.hi].href = v; save(); refreshCta();
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, i = +b.dataset.i, f = b.dataset.f, L = () => hb();
  if (a === 'theme') ['hp', 'lp'].forEach(id => document.getElementById(id).classList.remove('on'));
  else if (a === 'hpanel') { document.getElementById('lp').classList.remove('on'); const p = document.getElementById('hp'); p.classList.contains('on') ? p.classList.remove('on') : openHP(); }
  else if (a === 'lpanel') { ['tp', 'hp'].forEach(id => document.getElementById(id).classList.remove('on')); document.getElementById('lp').classList.toggle('on'); }
  else if (a === 'lview') { lang = lang === 'en' ? 'ar' : 'en'; render(); document.getElementById('lp').classList.add('on'); toast(lang === 'en' ? 'وضع تعديل النسخة الإنجليزية' : 'وضع تعديل النسخة العربية'); }
  else if (a === 'ltr') translateAll(false);
  else if (a === 'ltrall') { if (confirm('هيترجم كل النصوص من الأول ويستبدل أي تعديل إنجليزي كتبته بإيدك. متأكد؟')) translateAll(true); }
  else if (a === 'ldel') { if (confirm('حذف النسخة الإنجليزية بالكامل؟ زرار EN هيختفي من الموقع.')) { delete data.en; lang = 'ar'; save(); render(); } }
  else if (a === 'hbtn') openHP(i);
  else if (a === 'cimg') { up = {k: 'cimg', i}; const x = data.certs[i]; if (confirm('موافق = رفع صورة الشهادة من جهازك\nإلغاء = إدخال رابط صورة (فارغ = بدون صورة)')) document.getElementById('bfile').click(); else { x.img = ask('رابط أو مسار الصورة:', x.img && x.img.startsWith('data:') ? '' : x.img); save(); render(); } }
  else if (a === 'clink') { const x = data.certs[i]; x.link = ask('رابط التحقق من الشهادة (Credly / Coursera ...) — فارغ = بدون رابط:', x.link); save(); render(); }
  else if (a === 'cnoimg') { data.certs[i].img = ''; save(); render(); }
  else if (a === 'hadd') { L().push({label: 'زر جديد', href: 'https://', style: 'dark'}); save(); refreshCta(); rebuildHP(); openHP(L().length - 1); const p = document.getElementById('hp'); p.scrollTop = p.scrollHeight; }
  else if (a === 'hdel') { if (confirm('حذف هذا الزر؟')) { L().splice(i, 1); if (enBtns()) enBtns().splice(i, 1); save(); refreshCta(); rebuildHP(); } }
  else if (a === 'hup' || a === 'hdn') { const j = a === 'hup' ? i - 1 : i + 1; if (j < 0 || j >= L().length) return; [L()[i], L()[j]] = [L()[j], L()[i]]; if (enBtns()) { const q = enBtns(); [q[i], q[j]] = [q[j], q[i]]; } save(); refreshCta(); rebuildHP(); openHP(j); }
  else if (a === 'hclr') { delete L()[i][f]; save(); refreshCta(); rebuildHP(); }
  else if (a === 'himg') { up = {k: 'himg', i}; document.getElementById('bfile').click(); }
  else if (a === 'himgurl') { const x = L()[i]; x.img = ask('مسار أو رابط الصورة (فارغ = بدون صورة):', x.img && x.img.startsWith('data:') ? '' : x.img); save(); refreshCta(); rebuildHP(); }
  else if (a === 'hnoimg') { delete L()[i].img; save(); refreshCta(); rebuildHP(); }
  else if (a === 'hreset') { if (confirm('إرجاع الأزرار الثلاثة الأصلية؟ (ستُحذف تعديلات الأزرار)')) { delete data.heroBtns; if (data.en) delete data.en.heroBtns; save(); refreshCta(); rebuildHP(); } }
});
function toIcon(file, max) {
  return new Promise((res, rej) => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => {
      const r = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas');
      cv.width = Math.round(im.width * r); cv.height = Math.round(im.height * r);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); res(cv.toDataURL('image/png'));
    };
    im.onerror = rej; im.src = u;
  });
}

// ================= النسخة الإنجليزية + الترجمة التلقائية =================
function lpHTML() {
  return `<h4>النسخة الإنجليزية (EN)</h4>
  <p style="font-size:.78rem;color:var(--mut);margin-bottom:6px">${data.en ? 'النسخة الإنجليزية موجودة — زرار EN ظاهر في الموقع.' : 'لسه مفيش نسخة إنجليزية — الزرار مش هيظهر في الموقع لحد ما تعمل ترجمة أو تكتب أي نص إنجليزي.'}</p>
  <button class="btn gold" data-a="ltr">ترجمة تلقائية (الناقص فقط)</button>
  <button class="btn" data-a="lview">${lang === 'en' ? 'الرجوع لتعديل العربي' : 'عرض وتعديل النسخة الإنجليزية'}</button>
  <button class="btn" data-a="ltrall">إعادة الترجمة من الأول</button>
  <button class="btn" data-a="ldel">حذف النسخة الإنجليزية</button>
  <p style="font-size:.72rem;color:var(--mut);margin-top:10px">الترجمة التلقائية محتاجة إنترنت وبتشتغل وقت التعديل بس. بعدها اضغط EN في الهيدر وعدّل أي جملة بإيدك. الموقع المنشور بيستخدم النص المحفوظ في data.js ومش بيعتمد على أي خدمة.</p>`;
}
async function gt(text) {
  const parts = text.match(/[^.!؟?\n]+[.!؟?\n]*/g) || [text], chunks = [''];
  parts.forEach(p => { if ((chunks[chunks.length - 1] + p).length > 800) chunks.push(''); chunks[chunks.length - 1] += p; });
  const out = [];
  for (const q of chunks) {
    if (!q.trim()) continue;
    const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=' + encodeURIComponent(q));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); out.push(j[0].map(x => x[0]).join(''));
  }
  return out.join(' ').trim();
}
function trItems() {
  const out = [], ar = s => typeof s === 'string' && /[\u0600-\u06FF]/.test(s);
  const add = (p, s) => { if (ar(s)) out.push([p, s, true]); }, keep = (p, s) => { if (typeof s === 'string' && s) out.push([p, s, ar(s)]); };
  ['badge', 'headline1', 'headline2', 'tagline', 'role', 'bio', 'quote', 'footer'].forEach(k => add(k, data[k]));
  data.steps.forEach((s, i) => { add(`steps.${i}.title`, s.title); add(`steps.${i}.desc`, s.desc); });
  data.faq.forEach((q, i) => { add(`faq.${i}.q`, q.q); add(`faq.${i}.a`, q.a); });
  data.skills.forEach((s, i) => { add(`skills.${i}.title`, s.title); (s.items || []).forEach((x, j) => keep(`skills.${i}.items.${j}`, x)); });
  data.projects.forEach((p, i) => { add(`projects.${i}.title`, p.title); add(`projects.${i}.desc`, p.desc); (p.tags || []).forEach((x, j) => keep(`projects.${i}.tags.${j}`, x)); });
  data.certs.forEach((x, i) => { add(`certs.${i}.title`, x.title); add(`certs.${i}.issuer`, x.issuer); add(`certs.${i}.date`, x.date); });
  if (data.heroBtns) data.heroBtns.forEach((b, i) => add(`heroBtns.${i}.label`, b.label));
  return out;
}
let trBusy = false;
async function translateAll(force) {
  if (trBusy) return; trBusy = true;
  try {
    if (force) delete data.en;
    data.en = data.en || {};
    const all = trItems(), todo = all.filter(([p, , need]) => { const cur = getP(data.en, p); return cur == null || cur === ''; });
    if (!todo.length) { toast('مفيش نص ناقص — كل حاجة متترجمة'); return; }
    let done = 0, fail = 0, stop = false;
    const worker = async () => {
      while (todo.length && !stop) {
        const [p, text, need] = todo.shift();
        try { setDeep(data.en, p, need ? await gt(text) : text); }
        catch (err) { fail++; if (fail >= 3 && done === 0) stop = true; }
        done++; if (done % 4 === 0) toast(`جاري الترجمة… ${done}/${all.length}`);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    // أي مصفوفة فيها ثغرات (عناصر لم تُترجم) تتشال عشان يفضل العربي بدل نص فاضي
    (function clean(o) { if (Array.isArray(o)) { let hole = false, str = false; for (let i = 0; i < o.length; i++) { if (o[i] === undefined) hole = true; else if (typeof o[i] === 'string') str = true; } if (hole && str) { o.length = 0; return; } for (let i = 0; i < o.length; i++) clean(o[i]); } else if (o && typeof o === 'object') Object.values(o).forEach(clean); })(data.en);
    if (stop) { toast('تعذّر الاتصال بخدمة الترجمة — تأكد من الإنترنت، أو اكتب الإنجليزي بإيدك من وضع EN'); if (!Object.keys(data.en).length) delete data.en; }
    else toast(fail ? `تمت الترجمة — ${fail} نص فشل وفضل بالعربي` : 'تمت الترجمة ✓ — اضغط EN وراجعها');
    save(); render(); document.getElementById('lp').classList.add('on');
  } finally { trBusy = false; }
}

let up = null;
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a, i = +b.dataset.i, k = b.dataset.k;
  if (a === 'add') { data[k].push(DEF[k]()); save(); render(); }
  else if (a === 'del') { if (confirm('تأكيد الحذف؟')) { data[k].splice(i, 1); if (data.en && data.en[k]) data.en[k].splice(i, 1); save(); render(); } }
  else if (a === 'plink') { const p = data.projects[i]; p.github = ask('رابط GitHub للمشروع (فارغ = إخفاء):', p.github); p.demo = ask('رابط العرض المباشر (اختياري):', p.demo); save(); render(); }
  else if (a === 'links') { const c = data.contact; c.github = ask('رابط GitHub:', c.github); c.linkedin = ask('رابط LinkedIn:', c.linkedin); save(); render(); }
  else if (['banner', 'simg', 'photo', 'hero'].includes(a)) {
    up = {k: a, i};
    const tg = a === 'banner' ? data.projects[i] : a === 'simg' ? data.skills[i] : data, fl = {banner: 'banner', simg: 'img', photo: 'photo', hero: 'heroBg'}[a];
    if (confirm('موافق = رفع صورة من جهازك (تُقصّ مربعة 1:1 تلقائياً للمهارات وصورتك)\nإلغاء = إدخال مسار أو رابط صورة (فارغ = الصورة الافتراضية)')) document.getElementById('bfile').click();
    else { tg[fl] = ask('مسار أو رابط الصورة:', tg[fl]); save(); render(); }
  }
  else if (a === 'theme') document.getElementById('tp').classList.toggle('on');
  else if (a === 'tdef') { delete data.theme; save(); applyTheme(data); render(); document.getElementById('tp').classList.add('on'); }
  else if (a === 'nobanner') { data.projects[i].banner = ''; save(); render(); }
  else if (a === 'copy') { const j = JSON.stringify(data, null, 2); try { await navigator.clipboard.writeText(j); toast('تم نسخ JSON'); } catch (_) { download('portfolio-data.json', j, 'application/json'); } }
  else if (a === 'dl') { download('data.js', 'const DEFAULT = ' + JSON.stringify(data, null, 2) + ';\n', 'text/javascript'); toast('تم تحميل data.js — ضعه مكان القديم وارفعه'); }
  else if (a === 'import') document.getElementById('file').click();
  else if (a === 'reset') { if (confirm('مسح تعديلات المتصفح والعودة لـ data.js؟')) { try { localStorage.removeItem(KEY); } catch (_) {} data = JSON.parse(JSON.stringify(DEFAULT)); render(); } }
});
document.getElementById('file').addEventListener('change', async e => {
  try { const j = JSON.parse(await e.target.files[0].text()); if (!j.skills || !j.projects) throw 0; data = {...j, version: DEFAULT.version}; save(); render(); toast('تم الاستيراد'); } catch (_) { toast('ملف JSON غير صالح'); }
  e.target.value = '';
});
document.getElementById('bfile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    if (up.k === 'cimg') { data.certs[up.i].img = await toImg(f, 900, false); save(); render(); toast('تمت إضافة صورة الشهادة'); return; }
    if (up.k === 'himg') { hb()[up.i].img = await toIcon(f, 160); save(); refreshCta(); rebuildHP(); toast('تمت إضافة الصورة'); return; }
    const sq = up.k === 'simg' || up.k === 'photo', v = await toImg(f, up.k === 'hero' ? 1600 : sq ? 500 : 1000, sq);
    if (up.k === 'banner') data.projects[up.i].banner = v; else if (up.k === 'simg') data.skills[up.i].img = v; else if (up.k === 'photo') data.photo = v; else data.heroBg = v;
    save(); render(); toast('تم تغيير الصورة');
  } catch (_) { toast('تعذّر قراءة الصورة'); }
});
function toImg(file, max, sq) {
  return new Promise((res, rej) => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => {
      const side = Math.min(im.width, im.height), sw = sq ? side : im.width, sh = sq ? side : im.height, sx = (im.width - sw) / 2, sy = (im.height - sh) / 2;
      const w = Math.min(max, sw), h = Math.round(sh * w / sw), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, w, h); URL.revokeObjectURL(u); res(cv.toDataURL('image/jpeg', .82));
    };
    im.onerror = rej; im.src = u;
  });
}
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type: type + ';charset=utf-8'})); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
render();
