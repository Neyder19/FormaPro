/* ═══ ENVÍO DE RESPUESTAS Y VISTA PÚBLICA ═══ */
    async function sub(e, f, live) {
      e.preventDefault();
      const fo = e.target,
        d = {},
        er = fo.querySelector('.er'),
        pp = [...fo.querySelectorAll('.pg')];
      if (pp.length > 1 && pp.findIndex(x => !x.hidden) < pp.length - 1) {
        go(fo.querySelector('.nx'), 1);
        return
      }
      const mi = chk(fo, fo);
      if (mi) {
        er.textContent = mi;
        return
      }
      for (const q of f.qs)
        if (q.t !== 'brk') {
          const el = fo.querySelector('.q[data-id="' + q.id + '"]');
          if (el && !el.hidden) d[q.label] = val(fo, q.id)
        }
      if (!live) {
        toast('Vista previa: la respuesta no se guarda');
        return
      }
      try {
        await db.add(f.slug, d)
      } catch (x) {
        er.textContent = 'No se pudo enviar. Intenta de nuevo.';
        return
      }
      if (f.sheet) fetch(f.sheet, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(d)
      }).catch(() => {});
      if (f.redir) return location.href = f.redir;
      e.target.closest('.fm').innerHTML = `<h1>${esc(f.thanks)}</h1>`
    }
    async function pub(s) {
      const f = await db.get(s),
        a = $('#app'),
        cl = f && (f.open === false || (f.deadline && new Date(f.deadline + 'T23:59:59') < new Date()) || (f.max && await db.n(s) >= f.max));
      if (!f) {
        a.innerHTML = '<div class="fm" style="--c:#555;--r:8px"><h1>No encontramos este formulario</h1><p>Revisa que el enlace esté completo.</p></div>';
        return
      }
      document.body.style.background = bgOf(f);
      document.title = f.title || BRAND;
      a.innerHTML = '<div style="padding:20px">' + (cl ? `<div class="fm" style="--c:#555;--r:8px"><h1>Este formulario está cerrado</h1></div>` : fm(f)) + '</div>';
      const fo = a.querySelector('form');
      if (fo) bind(fo, f, 1)
    }
