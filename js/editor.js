/* ═══ EDITOR: vista previa, preguntas, diseño y publicación ═══ */
    const link = s => location.href.split('#')[0] + '#/f/' + s;
    const pv = () => {
      const p = $('#pv');
      p.style.background = bgOf(cur);
      p.innerHTML = fm(cur);
      bind(p.querySelector('form'), cur, 0)
    };

    function ql() {
      $('#ql').innerHTML = cur.qs.map((q, i) => `<div class="qc" draggable="true" ondragstart="drag=${i}" ondragover="event.preventDefault()" ondrop="mv(drag,${i})"><input value="${esc(q.label)}" aria-label="Pregunta o título de la sección" placeholder="${q.t==='brk'?'Título de la sección (opcional)':'Escribe la pregunta'}" oninput="cur.qs[${i}].label=this.value;pv()">
<div class="r"><select aria-label="Tipo" onchange="setType(${i},this.value)">${Object.entries(TY).map(([k,v])=>`<option value="${k}"${k===q.t?' selected':''}>${v}</option>`).join('')}</select>
<label style="margin:0"><input type="checkbox" ${q.req?'checked':''} onchange="cur.qs[${i}].req=this.checked;pv()"> Obligatoria</label></div>
${q.t==='brk'?'':`<div class="r"><select aria-label="Condición" onchange="cur.qs[${i}].if=this.value;ql();pv()"><option value="">Mostrar siempre</option>${cur.qs.slice(0,i).filter(x=>x.t!=='brk').map(x=>`<option value="${x.id}"${x.id===q.if?' selected':''}>Solo si: ${esc(x.label)}</option>`).join('')}</select>${q.if?`<input placeholder="es igual a…" value="${esc(q.v)}" oninput="cur.qs[${i}].v=this.value;pv()">`:''}</div>`}${['radio','check','select'].includes(q.t)?`<textarea rows="3" placeholder="Una opción por línea" oninput="cur.qs[${i}].opts=this.value.split('\\n').filter(Boolean);pv()">${esc((q.opts||[]).join('\n'))}</textarea>`:''}
${q.t==='consent'?`<textarea rows="4" aria-label="Texto de la autorización" oninput="cur.qs[${i}].text=this.value;pv()">${esc(q.text||'')}</textarea><input aria-label="Texto de la casilla" value="${esc(q.accept||'')}" placeholder="Acepto el tratamiento de mis datos personales" oninput="cur.qs[${i}].accept=this.value;pv()">`:''}
<div class="r"><button class="b g" onclick="mv(${i},${i-1})">↑</button><button class="b g" onclick="mv(${i},${i+1})">↓</button><button class="b g" onclick="dq(${i})">Duplicar</button><button class="b g" onclick="cur.qs.splice(${i},1);ql();pv()">Eliminar</button></div></div>`).join('')
    }
    const mv = (a, b) => {
      if (b < 0 || b >= cur.qs.length || a === b) return;
      cur.qs.splice(b, 0, cur.qs.splice(a, 1)[0]);
      ql();
      pv()
    };
    const dq = i => {
        cur.qs.splice(i + 1, 0, {
          ...cur.qs[i],
          id: uid()
        });
        ql();
        pv()
      },
      aq = () => {
        cur.qs.push({
          id: uid(),
          t: 'short',
          label: 'Nueva pregunta',
          req: false,
          opts: []
        });
        ql();
        pv()
      };
    const loadImg = (inp, maxW, mime, cb) => {
      const file = inp.files[0];
      if (!file) return;
      inp.value = '';
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => {
          const k = Math.min(1, maxW / im.width),
            c = document.createElement('canvas');
          c.width = im.width * k;
          c.height = im.height * k;
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          cb(c.toDataURL(mime, .82))
        };
        im.src = r.result
      };
      r.readAsDataURL(file)
    };
    const logo = i => loadImg(i, 300, 'image/png', u => {
        cur.logo = u;
        pv()
      }),
      banner = i => loadImg(i, 1280, 'image/jpeg', u => {
        cur.banner = u;
        pv()
      });

    function cfg() {
      const f = cur,
        t = th(f);
      $('#cf').innerHTML = `<b>Diseño y publicación</b>
<label>Título</label><input value="${esc(f.title)}" oninput="cur.title=this.value;pv()"><label>Descripción</label><div class="r"><button type="button" class="b g" onclick="fmt('**')"><b>Negrita</b></button><button type="button" class="b g" onclick="fmt('*')"><i>Cursiva</i></button><button type="button" class="b g" style="color:#b91c1c" onclick="fmt('!!')"><b>Resaltar</b></button></div><textarea id="fd" rows="5" oninput="cur.desc=this.value;pv()">${esc(f.desc)}</textarea><small>Selecciona una parte del texto y pulsa el botón. Cada Enter crea un párrafo nuevo.</small>
<label>Nombre del enlace</label><input value="${esc(f.slug)}" placeholder="ej: encuesta-juventud" oninput="this.value=cur.slug=this.value.toLowerCase().replace(/[^a-z0-9-]/g,'-');$('#lk').textContent=link(cur.slug)"><small id="lk">${link(f.slug)}</small>
<label>Estilo</label><select onchange="cur.theme=this.value;cur.color=cur.bg='';cfg();pv()">${Object.entries(TN).map(([k,v])=>`<option value="${k}"${k===f.theme?' selected':''}>${v}</option>`).join('')}</select>
<div class="r"><label style="margin:0">Color <input type="color" value="${f.color||t.c}" oninput="cur.color=this.value;pv()"></label><label style="margin:0">Fondo <input type="color" value="${bgOf(f)}" oninput="cur.bg=this.value;pv()"></label></div>
<label>Logo</label><input type="file" accept="image/*" onchange="logo(this)"><button class="b g" style="margin-top:6px" onclick="cur.logo='';pv()">Quitar logo</button><label>Banner superior (ideal 1600×400)</label><input type="file" accept="image/*" onchange="banner(this)"><button class="b g" style="margin-top:6px" onclick="cur.banner='';pv()">Quitar banner</button><label>Título del banner</label><input value="${esc(f.bannerTitle||'')}" placeholder="ej: Mejor cuadra navideña" oninput="cur.bannerTitle=this.value;pv()">
<label>Etiqueta destacada del banner</label><div class="r"><input style="flex:1" value="${esc(f.badge||'')}" placeholder="ej: Inscripciones hasta el 16 de diciembre" oninput="cur.badge=this.value;pv()"><input type="color" aria-label="Color de la etiqueta" value="${f.badgeColor||'#c62828'}" oninput="cur.badgeColor=this.value;pv()"></div>
<label>Texto del botón de envío</label><input value="${esc(f.btn||'')}" placeholder="Enviar respuesta" oninput="cur.btn=this.value;pv()">
<b style="display:block;margin-top:16px">Cierre del formulario</b>
<label>Título de la sección de redes</label><input value="${esc(f.socialTitle||'')}" placeholder="Sígueme en redes" oninput="cur.socialTitle=this.value;pv()">
<label>Redes sociales (una por línea: texto | enlace)</label><textarea rows="4" placeholder="Instagram @usuario | https://instagram.com/usuario" oninput="cur.socials=this.value;pv()">${esc(f.socials||'')}</textarea>
<label>Logos del cierre (puedes elegir varios)</label><input type="file" accept="image/*" multiple onchange="addLogos(this)"><div>${(f.logos||[]).map((u,i)=>`<span class="lt"><img src="${u}" alt="Logo ${i+1}"><button class="b g" aria-label="Quitar logo ${i+1}" onclick="cur.logos.splice(${i},1);cfg();pv()">✕</button></span>`).join('')}</div>
<label>Mensaje final</label><input value="${esc(f.footer||'')}" placeholder="ej: Gente Activa, marcando huella." oninput="cur.footer=this.value;pv()">
<div class="r"><span>Franja de colores</span>${[0,1,2].map(i=>`<input type="color" aria-label="Color ${i+1} de la franja" value="${(f.stripe||DEFAULT_STRIPE)[i]}" oninput="setStripe(${i},this.value)">`).join('')}</div><label>Mensaje de agradecimiento</label><input value="${esc(f.thanks)}" oninput="cur.thanks=this.value">
<label>Redirigir al terminar (opcional)</label><input value="${esc(f.redir)}" placeholder="https://" oninput="cur.redir=this.value"><label>Enlace de Google Sheets (Apps Script)</label><input value="${esc(f.sheet)}" placeholder="https://script.google.com/…" oninput="cur.sheet=this.value">
<div class="r"><label style="margin:0">Cierra el <input type="date" value="${f.deadline||''}" onchange="cur.deadline=this.value"></label><label style="margin:0">Máx. respuestas <input type="number" min="1" value="${f.max||''}" onchange="cur.max=+this.value||0"></label></div><label><input type="checkbox" ${f.open!==false?'checked':''} onchange="cur.open=this.checked"> Recibiendo respuestas</label>
<div class="r"><button class="b" onclick="sv()">Guardar y publicar</button><button class="b g" onclick="navigator.clipboard.writeText(link(cur.slug));toast('Enlace copiado')">Copiar enlace</button><button class="b g" onclick="location.hash='#/r/'+cur.slug">Ver respuestas</button><button class="b g" onclick="qr()">Código QR</button><button class="b g" onclick="resetForm()">Restablecer</button>${f.isNew?'':'<button class="b g" onclick="delForm()">Eliminar formulario</button>'}<div id="qr" style="width:100%"></div></div>`
    }
    const addLogos = inp => [...inp.files].forEach(file => loadImg({ files: [file] }, 240, 'image/png', u => {
      (cur.logos = cur.logos || []).push(u);
      cfg();
      pv()
    }));
    const setStripe = (i, v) => {
      cur.stripe = [...(cur.stripe || DEFAULT_STRIPE)];
      cur.stripe[i] = v;
      pv()
    };

    async function sv() {
      const f = cur;
      if (!f.slug) return toast('Escribe el nombre del enlace');
      if (f.isNew && await db.get(f.slug)) return toast('Ese nombre de enlace ya está en uso');
      try {
        f.isNew = false;
        await db.put(f);
        toast('Guardado. Enlace listo para compartir')
      } catch (x) {
        f.isNew = true;
        toast('No se pudo guardar')
      }
    }
    async function ld(s) {
      cur = await db.get(s);
      cur.isNew = false;
      editor()
    }
    async function editor() {
      cur = cur || nf();
      const fs = await db.all();
      $('#app').innerHTML = `<div class="ed"><div><div class="pn"><b>Mis formularios</b><div class="r">${fs.map(f=>`<button class="b g" onclick="ld('${f.slug}')">${esc(f.title)}</button>`).join('')}<button class="b" onclick="cur=nf();editor()">+ Nuevo</button></div></div><div class="pn" id="cf"></div><div class="pn"><b>Preguntas</b><div id="ql"></div><button class="b g" onclick="aq()">+ Agregar pregunta</button><button class="b g" onclick="addSection()">+ Sección</button><button class="b g" onclick="addConsent()">+ Tratamiento de datos</button></div></div>
<div><div class="r" style="margin:0 0 8px"><b>Vista previa</b><button class="b g" onclick="$('#pv').classList.remove('m')">Computador</button><button class="b g" onclick="$('#pv').classList.add('m')">Celular</button></div><div class="pv" id="pv"></div></div></div>`;
      cfg();
      ql();
      pv()
    }

/* ═══ SECCIONES, TRATAMIENTO DE DATOS, FORMATO Y RESTABLECER ═══ */
const CONSENT_TEXT = 'Autorizo de manera libre, previa y expresa el tratamiento de mis datos personales, de acuerdo con la Ley 1581 de 2012, para los fines de esta actividad.';

/* Cambia el tipo de una pregunta y ajusta sus valores */
const setType = (i, t) => {
  const q = cur.qs[i];
  q.t = t;
  if (t === 'brk' && q.label === 'Nueva pregunta') q.label = '';
  if (t === 'consent') {
    q.req = true;
    q.text = q.text || CONSENT_TEXT;
    if (q.label === 'Nueva pregunta') q.label = 'Tratamiento de datos personales'
  }
  ql();
  pv()
};
const addSection = () => {
  cur.qs.push({ id: uid(), t: 'brk', label: '', req: false, opts: [] });
  ql();
  pv()
};
/* Primera sección con la aceptación obligatoria; al aceptar se pasa a las demás preguntas */
const addConsent = () => {
  if (cur.qs.some(q => q.t === 'consent')) return toast('Ya tienes la sección de tratamiento de datos');
  cur.qs.unshift({ id: uid(), t: 'consent', label: 'Tratamiento de datos personales', req: true, opts: [], text: CONSENT_TEXT }, { id: uid(), t: 'brk', label: '', req: false, opts: [] });
  ql();
  pv();
  toast('Agregada al inicio: hay que aceptar para continuar')
};
/* Negrita / cursiva / resaltado sobre el texto seleccionado de la descripción */
const fmt = m => {
  const t = $('#fd'), a = t.selectionStart, s = t.value.slice(a, t.selectionEnd) || 'texto';
  t.setRangeText(m + s + m, a, t.selectionEnd, 'end');
  t.setSelectionRange(a + m.length, a + m.length + s.length);
  cur.desc = t.value;
  pv();
  t.focus()
};
const resetForm = () => {
  if (!confirm('¿Restablecer este formulario? Se borran sus preguntas y su diseño. Lo ya publicado no cambia hasta que pulses Guardar y publicar.')) return;
  const { slug, isNew } = cur;
  cur = Object.assign(nf(), { slug, isNew });
  editor()
};
async function delForm() {
  if (!confirm('¿Eliminar "' + cur.title + '" y todas sus respuestas? No se puede deshacer.')) return;
  try {
    await db.del(cur.slug);
    cur = null;
    toast('Formulario eliminado');
    editor()
  } catch (x) {
    toast('No se pudo eliminar')
  }
}
