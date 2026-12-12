/* ═══ TEMAS, TIPOS DE PREGUNTA Y ESTADO DEL EDITOR ═══ */
    const T = {
      empresarial: {
        c: '#1d3a8a',
        bg: '#e8edf7',
        r: 4
      },
      publico: {
        c: '#0f766e',
        bg: '#e4f3f1',
        r: 10
      },
      ninos: {
        c: '#f97316',
        bg: '#fff1b8',
        r: 22,
        f: "'Comic Sans MS','Chalkboard SE',cursive"
      },
      politico: {
        c: '#b91c1c',
        bg: '#f1f1f1',
        r: 2,
        f: "'Trebuchet MS',sans-serif"
      },
      fundacion: {
        c: '#15803d',
        bg: '#e9f5e4',
        r: 14,
        f: "Georgia,serif"
      }
    };
    const TN = {
      empresarial: 'Empresarial',
      publico: 'Público general',
      ninos: 'Niños',
      politico: 'Político',
      fundacion: 'Fundación'
    };
    const TY = {
      short: 'Texto corto',
      para: 'Párrafo',
      radio: 'Opción única',
      chips: 'Opciones en botones (A, B, C…)',
      consent: 'Aceptación (tratamiento de datos)',
      check: 'Casillas',
      select: 'Lista desplegable',
      scale: 'Escala 1-10',
      stars: 'Estrellas',
      date: 'Fecha',
      time: 'Hora',
      email: 'Correo',
      tel: 'Teléfono',
      number: 'Número',
      brk: 'Salto de página (nueva sección)'
    };
    const uid = () => Math.random().toString(36).slice(2, 8),
      nf = () => ({
        slug: '',
        title: 'Formulario sin título',
        desc: '',
        theme: 'empresarial',
        color: '',
        bg: '',
        logo: '',
        thanks: '¡Gracias! Recibimos tu respuesta.',
        btn: 'Enviar respuesta',
        socialTitle: 'Sígueme en redes',
        logos: [],
        redir: '',
        sheet: '',
        open: true,
        isNew: true,
        qs: [{
          id: uid(),
          t: 'short',
          label: 'Nombre completo',
          req: true,
          opts: []
        }]
      });
    const DEFAULT_STRIPE = ['#1d4ed8', '#16a34a', '#dc2626'];
    let cur, drag, user = null;
