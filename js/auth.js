/* ═══ CUENTAS: INICIO DE SESIÓN ═══ */
    function login() {
      $('#app').innerHTML = `<div class="pn" style="max-width:380px;margin:40px auto"><b>Entra para crear formularios</b><label>Correo</label><input id="em" type="email"><label>Contraseña (mínimo 6 caracteres)</label><input id="pw" type="password"><p class="er" id="le"></p><div class="r"><button class="b" onclick="au(0)">Entrar</button><button class="b g" onclick="au(1)">Crear cuenta</button></div></div>`
    }
    async function au(n) {
      const c = {
          email: $('#em').value,
          password: $('#pw').value
        },
        {
          data,
          error
        } = await (n ? sb.auth.signUp(c) : sb.auth.signInWithPassword(c));
      if (error) return $('#le').textContent = error.message;
      if (n && !data.session) return $('#le').textContent = 'Revisa tu correo para confirmar la cuenta y luego entra.';
      route()
    }
