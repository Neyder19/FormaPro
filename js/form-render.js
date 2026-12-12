/* ═══ RENDER DEL FORMULARIO: preguntas, banner, logo, cierre y marca de agua ═══ */
const CHIP_COLORS = ['#dc2626', '#16a34a', '#2563eb', '#d97706', '#7c3aed'];
const INPUT_TYPES = { short: 'text', email: 'email', tel: 'tel', number: 'number', date: 'date', time: 'time' };
const SOCIAL_ICONS = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  tiktok: '<path d="M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2 4.2 5 4.5"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>',
  whatsapp: '<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.5-1.700-1.200-2.200-2.200l.7-1z"/>',
  link: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};

/* Campo de respuesta según el tipo de pregunta */
const fld = q => {
  const n = `name="${q.id}"`, o = q.opts || [];
  if (q.t === 'consent') return `<div class="cons">${rich(q.text)}</div><label class="o"><input type="checkbox" ${n} value="Acepto">${esc(q.accept || 'Acepto el tratamiento de mis datos personales')}</label>`;
  if (q.t === 'para') return `<textarea ${n} rows="4"></textarea>`;
  if (q.t === 'chips') return `<div class="chips">${o.map((x, i) => `<label class="chip" style="--k:${CHIP_COLORS[i % CHIP_COLORS.length]}"><input type="radio" ${n} value="${esc(x)}"><b>${String.fromCharCode(65 + i)}</b><span>${esc(x)}</span></label>`).join('')}</div>`;
  if (q.t === 'radio' || q.t === 'check') return o.map(x => `<label class="o"><input type="${q.t === 'radio' ? 'radio' : 'checkbox'}" ${n} value="${esc(x)}">${esc(x)}</label>`).join('');
  if (q.t === 'select') return `<select ${n}><option value="">Selecciona…</option>${o.map(x => `<option>${esc(x)}</option>`).join('')}</select>`;
  if (q.t === 'scale') return `<div class="sc">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<label><input type="radio" ${n} value="${i}"><span>${i}</span></label>`).join('')}</div>`;
  if (q.t === 'stars') return `<div class="st">${[5, 4, 3, 2, 1].map(i => `<input type="radio" ${n} id="${q.id}${i}" value="${i}"><label for="${q.id}${i}">★</label>`).join('')}</div>`;
  return `<input type="${INPUT_TYPES[q.t]}" ${n}>`
};

const th = f => T[f.theme] || T.empresarial,
  bgOf = f => f.bg || th(f).bg;

/* Texto enriquecido: **negrita**, !!resaltado en rojo!!, línea en blanco = párrafo nuevo */
const rich = s => esc(s).split(/\n+/).filter(Boolean).map(p =>
  `<p>${p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/!!(.+?)!!/g, '<strong class="hl">$1</strong>')}</p>`).join('');

/* Marca de agua INTEGRA TI */
const WM = '<div class="wm"><span class="wi"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9l3 3-3 3"/><path d="M12 15h5"/></svg></span><span><b>INTEGRA TI</b> · Formulario creado con FormaPro</span></div>';

/* Banner superior: imagen (opcional), título y etiqueta destacada */
const bannerHtml = f => (f.banner || f.bannerTitle || f.badge)
  ? `<div class="bn"${f.banner ? ` style="background-image:url('${f.banner}')"` : ''}>${f.bannerTitle ? `<h2>${esc(f.bannerTitle)}</h2>` : ''}${f.badge ? `<span class="bdg">${esc(f.badge)}</span>` : ''}</div>` : '';

/* Redes sociales: cada línea es "texto | enlace"; el ícono se elige por el nombre o el enlace */
const socialsHtml = f => String(f.socials || '').split('\n').map(l => l.split('|').map(s => s.trim())).filter(p => p[0]).map(([txt, url = '']) => {
  const k = Object.keys(SOCIAL_ICONS).find(k => (txt + ' ' + url).toLowerCase().includes(k)) || 'link',
    ic = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${SOCIAL_ICONS[k]}</svg>`;
  return /^(https?:|mailto:|tel:)/i.test(url)
    ? `<a class="sl" href="${esc(url)}" target="_blank" rel="noopener">${ic}<span>${esc(txt)}</span></a>`
    : `<div class="sl">${ic}<span>${esc(txt)}</span></div>`
}).join('');

/* Cierre: redes, logos y franja con mensaje final */
const closingHtml = f => {
  const soc = socialsHtml(f), logos = (f.logos || []).map(u => `<img src="${u}" alt="Logo">`).join(''),
    st = f.stripe || DEFAULT_STRIPE;
  if (!soc && !logos && !f.footer) return '';
  return `<section class="cl">${soc ? `<div class="cl-s"><h2>${esc(f.socialTitle || 'Sígueme en redes')}</h2>${soc}</div>` : ''}${logos ? `<div class="cl-l">${logos}</div>` : ''}${f.footer ? `<div class="cl-f"><p>${esc(f.footer)}</p><i style="background:linear-gradient(90deg,${st[0]} 33.3%,${st[1]} 33.3% 66.6%,${st[2]} 66.6%)"></i></div>` : ''}</section>`
};

const questionHtml = q => `<div class="q" data-id="${q.id}" data-l="${esc(q.label)}"${q.req ? ' data-req="1"' : ''}${q.t === 'consent' ? ' data-c="1"' : ''}${q.if ? ` data-if="${q.if}" data-v="${esc(q.v)}" hidden` : ''}><label>${esc(q.label)}${q.req ? ' *' : ''}</label>${fld(q)}</div>`;

/* Formulario completo (se usa en la vista previa y en la vista pública) */
const fm = f => {
  const t = th(f), pages = [[]], titles = [''];
  f.qs.forEach(q => q.t === 'brk' ? (pages.push([]), titles.push(q.label || '')) : pages[pages.length - 1].push(q));
  const multi = pages.length > 1;
  const nav = multi ? '<button type="button" class="bt bk" hidden onclick="go(this,-1)">Atrás</button><button type="button" class="bt nx" onclick="go(this,1)">Siguiente</button>' : '';
  const progress = multi ? `<div class="pr"><i style="width:${100 / pages.length}%"></i></div>` : '';
  const body = pages.map((g, i) => `<div class="pg"${i ? ' hidden' : ''}>${titles[i] ? `<h2 class="pt">${esc(titles[i])}</h2>` : ''}${g.map(questionHtml).join('')}</div>`).join('');
  return `<div class="fw" style="--c:${f.color || t.c};--r:${t.r}px;--bd:${f.badgeColor || '#c62828'};font-family:${t.f || 'inherit'}">${bannerHtml(f)}<div class="fm">${f.logo ? `<img class="lg" src="${f.logo}" alt="Logo">` : ''}<h1>${esc(f.title)}</h1><div class="d">${rich(f.desc)}</div><form>${progress}${body}<p class="er"></p><div class="r">${nav}<button class="bt sb"${multi ? ' hidden' : ''}>${esc(f.btn || 'Enviar respuesta')} <span aria-hidden="true">→</span></button></div></form></div>${closingHtml(f)}${WM}</div>`
};
