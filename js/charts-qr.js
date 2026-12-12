/* ═══ GRÁFICAS Y CÓDIGO QR ═══ */
    const charts = (r, ks) => ks.map(k => {
      const c = {};
      r.forEach(o => String(o.d[k] || '').split(', ').filter(Boolean).forEach(v => c[v] = (c[v] || 0) + 1));
      const e = Object.entries(c);
      if (!e.length || e.length > 8 || (e.length === r.length && r.length > 3)) return '';
      const m = Math.max(...e.map(x => x[1]));
      return `<div class="pn"><b>${esc(k)}</b>${e.map(([v,n])=>`<div class="bar"><span>${esc(v)}</span><i style="width:${n/m*60}%"></i> ${n}</div>`).join('')}</div>`
    }).join('');

    function qr() {
      if (!cur.slug) return toast('Escribe el nombre del enlace');
      const q = qrcode(0, 'M');
      q.addData(link(cur.slug));
      q.make();
      const u = q.createDataURL(8);
      $('#qr').innerHTML = `<img src="${u}" alt="Código QR" width="160"><br><a class="b g" download="qr-${cur.slug}.gif" href="${u}">Descargar QR</a>`
    }
