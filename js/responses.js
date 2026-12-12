/* ═══ PANEL DE RESPUESTAS Y EXPORTACIÓN (Excel / CSV) ═══ */
    async function resv(s) {
      const r = await db.res(s),
        f = await db.get(s),
        ks = [...new Set(r.flatMap(o => Object.keys(o.d)))];
      $('#app').innerHTML = `<div class="tb"><div class="r" style="margin:0 0 12px"><h2 style="margin:0 auto 0 0">${esc(f?f.title:s)} · ${r.length} respuestas</h2><button class="b g" onclick="location.hash='#/'">Volver al editor</button><button class="b" onclick="ex('${s}',1)">Excel</button><button class="b g" onclick="ex('${s}',0)">CSV</button></div>${charts(r,ks)}<table><tr><th>Fecha</th>${ks.map(k=>`<th>${esc(k)}</th>`).join('')}</tr>${r.map(o=>`<tr><td>${new Date(o.t).toLocaleString()}</td>${ks.map(k=>`<td>${esc(o.d[k])}</td>`).join('')}</tr>`).join('')||'<tr><td>Aún no hay respuestas. Comparte el enlace para recibirlas.</td></tr>'}</table></div>`
    }
    async function ex(s, x) {
      const r = await db.res(s),
        ws = XLSX.utils.json_to_sheet(r.map(o => ({
          Fecha: new Date(o.t).toLocaleString(),
          ...o.d
        }))),
        wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Respuestas');
      XLSX.writeFile(wb, s + (x ? '.xlsx' : '.csv'), x ? {} : {
        bookType: 'csv'
      })
    }
