/* ═══ ENRUTADOR (editor, respuestas y formulario público) ═══ */
    async function route() {
      const h = location.hash.split('/');
      document.title = BRAND;
      $('#br').textContent = BRAND;
      document.body.style.background = '';
      document.querySelector('header').style.display = h[1] === 'f' ? 'none' : 'flex';
      document.querySelector('footer').style.display = h[1] === 'f' ? 'none' : 'block';
      if (sb) {
        const {
          data
        } = await sb.auth.getSession();
        user = data.session ? data.session.user : null
      }
      $('#us').innerHTML = user ? `${esc(user.email)} <button class="b g" onclick="sb.auth.signOut().then(()=>{cur=null;route()})">Salir</button>` : '';
      if (h[1] === 'f') return pub(h[2]);
      if (sb && !user) return login();
      h[1] === 'r' ? resv(h[2]) : editor()
    }
    $('#itf-y').textContent = new Date().getFullYear();
    addEventListener('hashchange', route);
    route();
