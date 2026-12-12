/* ═══ CONFIGURACIÓN Y UTILIDADES (aquí van tus datos de Supabase) ═══ */
    const BRAND = 'FormaPro',
      SB_URL = '',
      SB_KEY = ''; /* ← pega aquí tus datos de Supabase (ver README) */
    const $ = s => document.querySelector(s),
      esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
      } [c]));
    const sb = SB_URL ? supabase.createClient(SB_URL, SB_KEY) : null,
      L = k => JSON.parse(localStorage.getItem(k) || 'null'),
      S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    const toast = t => {
      const m = $('#ms');
      m.textContent = t;
      m.style.display = 'block';
      setTimeout(() => m.style.display = 'none', 2600)
    };
