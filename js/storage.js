/* ═══ ALMACENAMIENTO: Supabase o, si no está configurado, el navegador ═══ */
    const db = {
      async get(s) {
        if (sb) {
          const {
            data
          } = await sb.from('forms').select('data').eq('slug', s).maybeSingle();
          return data && data.data
        }
        return (L('fp_f') || {})[s] || null
      },
      async put(f) {
        if (sb) {
          const {
            error
          } = await sb.from('forms').upsert({
            slug: f.slug,
            data: f,
            owner: user.id
          });
          if (error) throw error
        } else {
          const a = L('fp_f') || {};
          a[f.slug] = f;
          S('fp_f', a)
        }
      },
      async all() {
        if (sb) {
          const {
            data
          } = await sb.from('forms').select('data').eq('owner', user.id);
          return (data || []).map(r => r.data)
        }
        return Object.values(L('fp_f') || {})
      },
      async add(s, d) {
        if (sb) {
          const {
            error
          } = await sb.from('responses').insert({
            slug: s,
            data: d
          });
          if (error) throw error
        } else {
          const a = L('fp_r_' + s) || [];
          a.push({
            t: new Date().toISOString(),
            d
          });
          S('fp_r_' + s, a)
        }
      },
      async n(s) {
        if (sb) {
          const {
            data
          } = await sb.rpc('resp_count', {
            s
          });
          return data || 0
        }
        return (L('fp_r_' + s) || []).length
      },
      async res(s) {
        if (sb) {
          const {
            data
          } = await sb.from('responses').select('created_at,data').eq('slug', s).order('created_at');
          return (data || []).map(r => ({
            t: r.created_at,
            d: r.data
          }))
        }
        return L('fp_r_' + s) || []
      }
    };

/* Elimina un formulario y todas sus respuestas */
db.del = async s => {
  if (sb) {
    await sb.from('responses').delete().eq('slug', s);
    const { error } = await sb.from('forms').delete().eq('slug', s);
    if (error) throw error
  } else {
    const a = L('fp_f') || {};
    delete a[s];
    S('fp_f', a);
    localStorage.removeItem('fp_r_' + s)
  }
};
