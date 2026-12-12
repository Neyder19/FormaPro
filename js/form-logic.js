/* ═══ VALIDACIÓN, LÓGICA CONDICIONAL Y SECCIONES ═══ */
    const val = (fo, id) => [...fo.querySelectorAll('[name="' + id + '"]')].filter(x => (x.type !== 'radio' && x.type !== 'checkbox') || x.checked).map(x => x.value).filter(Boolean).join(', ');
    const chk = (fo, sc) => {
      for (const q of sc.querySelectorAll('.q:not([hidden])'))
        if (q.dataset.req && !val(fo, q.dataset.id)) return (q.dataset.c ? 'Debes aceptar para continuar: ' : 'Falta responder: ') + q.dataset.l
    };
    const vis = fo => fo.querySelectorAll('[data-if]').forEach(q => q.hidden = !val(fo, q.dataset.if).split(', ').includes(q.dataset.v));
    const bind = (fo, f, l) => {
      fo.onsubmit = e => sub(e, f, l);
      fo.oninput = fo.onchange = () => vis(fo);
      vis(fo)
    };

    function go(b, d) {
      const fo = b.closest('form'),
        p = [...fo.querySelectorAll('.pg')],
        er = fo.querySelector('.er');
      let i = p.findIndex(x => !x.hidden);
      if (d > 0) {
        const m = chk(fo, p[i]);
        if (m) {
          er.textContent = m;
          return
        }
      }
      er.textContent = '';
      p[i].hidden = true;
      i += d;
      p[i].hidden = false;
      fo.querySelector('.pr i').style.width = (i + 1) / p.length * 100 + '%';
      fo.querySelector('.bk').hidden = i == 0;
      fo.querySelector('.nx').hidden = i == p.length - 1;
      fo.querySelector('.sb').hidden = i < p.length - 1
    }
