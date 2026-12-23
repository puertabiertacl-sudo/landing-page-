(function(){
  "use strict";
  /* WhatsApp de contacto (solo dígitos con 56). Cambiar SOLO aquí. */
  const WA = '56976744948';
  const N = window.NUDGES || null;
  const TERMS_VERSION = (N && N.terms) || '1.4';
  const pr = (p) => N ? N.precio(p) : p.p;

  const $ = (id) => document.getElementById(id);
  const clp = (n) => '$' + Number(n).toLocaleString('es-CL');
  const wa = (t) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const ico = (id, cls) => {
    const ns = 'http://www.w3.org/2000/svg';
    const v = document.createElementNS(ns, 'svg');
    const u = document.createElementNS(ns, 'use');
    v.setAttribute('class', cls ? 'ico ' + cls : 'ico');
    v.setAttribute('aria-hidden', 'true');
    u.setAttribute('href', '#' + id);
    v.appendChild(u);
    return v;
  };

  /* ---------- Datos ---------- */
  const PACKS = [
    {
      id: 'emprende', est: ['Producto', 'Tamaño', 'Fecha'], fin: 'WhatsApp', estado: 'activo',
      n: 'Pack Emprende', who: 'Tortas, repostería, ropa, artesanía', p: 99000,
      img: 'recursos/img/demos/tortas-vista.jpg', imgAlt: 'Torta mil hojas con manjar sobre una mesa con mantel de lino',
      dot: '#e06b8e', demoLabel: 'Tortas Mimí',
      cmp: { cat: 'Hasta 40 productos', obs: 'Sí, con dedicatoria', rondas: '1 ronda', ideal: 'Encargos y catálogo' },
      inc: [
        'Catálogo con tamaños, sabores y precios',
        'Encargo con fecha de entrega y dedicatoria',
        'Presentación, reseñas de Google, horario y mapa'
      ],
      lim: 'Hasta 40 productos. 1 ronda de cambios incluida antes de publicar.'
    },
    {
      id: 'base', est: ['Qué buscas', 'Cuándo', 'Retiro o delivery'], fin: 'WhatsApp', estado: 'activo',
      n: 'Página Base', who: 'Farmacias, talleres, servicios y otros negocios', p: 79000,
      img: 'recursos/img/demos/farmacia-vista.jpg', imgAlt: 'Mostrador moderno de farmacia de barrio con productos de cuidado',
      dot: '#6e7681', demoLabel: 'Farmacia / Taller',
      cmp: { cat: 'Solicitud libre', obs: 'Sí, lista libre', rondas: '2 rondas', ideal: 'Partir rápido' },
      inc: [
        'Presentación con tu logo, portada y colores',
        'Ubicación, horario y tus reseñas de Google',
        'Solicitud por WhatsApp: qué busca, para cuándo y entrega',
        'Se abona al pack si subes en 60 días'
      ],
      lim: 'Sin catálogo, precios ni total: tú respondes con disponibilidad. 2 rondas de cambios.'
    },
    {
      id: 'pedidos', est: ['Carta', 'Observaciones', 'Retiro o delivery'], fin: 'WhatsApp', estado: 'activo',
      n: 'Pack Pedidos', who: 'Foodtrucks, sangucherías, comida para llevar', p: 129000,
      img: 'recursos/img/demos/dontito-vista.jpg', imgAlt: 'Lomito italiano en marraqueta con palta, tomate y papas fritas',
      dot: '#1e9e75', demoLabel: 'Sánguches Don Tito',
      cmp: { cat: 'Hasta 60 productos', obs: 'Por cada plato', rondas: '2 rondas', ideal: 'Comida al paso' },
      inc: [
        'Carta digital con carrito y código QR',
        'Observaciones por plato (ej: sin mayo)',
        'Retiro o delivery en un solo mensaje ordenado',
        'Presentación, reseñas de Google, horario y mapa'
      ],
      lim: 'Hasta 60 productos. 2 rondas de cambios incluidas antes de publicar.'
    },
    {
      id: 'agenda', est: ['Servicio', 'Profesional', 'Día y hora'], fin: 'WhatsApp', estado: 'activo',
      n: 'Pack Agenda', who: 'Barberías, peluquerías, uñas, estética', p: 149000,
      img: 'recursos/img/demos/barberia-vista.jpg', imgAlt: 'Interior minimalista de barbería moderna con sillón negro',
      dot: '#7c62d9', demoLabel: 'Barbería El Filo',
      cmp: { cat: '15 servicios / 6 prof.', obs: 'Hora alt. + reglas', rondas: '2 rondas', ideal: 'Atención por hora' },
      inc: [
        'Reserva por servicio, profesional, día y hora',
        'Hora preferida y alternativa en un mensaje',
        'Reglas de atraso y abono aceptadas antes',
        'Presentación, reseñas de Google, horario y mapa'
      ],
      lim: 'Hasta 15 servicios y 6 profesionales. 2 rondas de cambios incluidas.'
    },
    {
      id: 'caja', est: ['Productos', 'Pago', 'Vuelto'], fin: 'Ticket', estado: 'activo',
      n: 'Pack Caja', who: 'Almacén, botillería, comida, venta presencial', p: 199000,
      img: 'recursos/img/hero-caja.jpg', imgAlt: 'Tablet punto de venta e impresora térmica blanca sobre mesón de madera',
      dot: '#d97a3a', demoLabel: 'Caja POS 80 mm',
      cmp: { cat: 'Ilimitado en equipo', obs: 'Ticket 80 mm', rondas: '2 rondas', ideal: 'Mostrador y local' },
      inc: [
        'Venta con vuelto y comanda en térmica de 80 mm',
        'Caja con apertura, cierre y conteo de efectivo',
        'Indicadores y gráficos de ventas (Excel o PDF)',
        'Punto de equilibrio, precio sugerido y comisiones'
      ],
      lim: 'Ventas guardadas en el equipo, sin servidor. No emite boleta y sus cifras tributarias son referenciales. Impresora probada antes de entregar. 2 rondas de cambios.'
    }
  ];

  const EXTRAS = [
    { id: 'mail', n: 'Correo con tu dominio', p: 25000, d: 'contacto@tunegocio.cl' },
    { id: 'exp', n: 'Entrega exprés', p: 39000, d: '24 horas hábiles desde material completo y pago.' }
  ];

  const MANT = [
    { id: 'no', n: 'Sin mantención', p: 0, d: 'Cambios sueltos: $9.900 c/u o 5 por $39.000.' },
    { id: 'basica', n: 'Básica', p: 15000, d: '2 cambios al mes.' },
    { id: 'crec', n: 'Crecimiento', p: 25000, d: '6 cambios al mes, temporadas y reporte.' }
  ];

  const DEMOS = [
    { id: 'pasteleria', file: 'demostraciones/dulce.html', title: 'Tortas Mimí', sub: 'Repostería y encargos', pack: 'emprende', img: 'recursos/img/demos/tortas-vista.jpg', url: 'tortasmimi.cl' },
    { id: 'sangucheria', file: 'demostraciones/cocina.html', title: 'Sánguches Don Tito', sub: 'Carta QR con carrito', pack: 'pedidos', img: 'recursos/img/demos/dontito-vista.jpg', url: 'dontito.cl' },
    { id: 'barberia', file: 'demostraciones/silla.html', title: 'Barbería El Filo', sub: 'Agenda por profesional', pack: 'agenda', img: 'recursos/img/demos/barberia-vista.jpg', url: 'barberiaelfilo.cl' },
    { id: 'farmacia', file: 'demostraciones/base-farmacia.html', title: 'Farmacia del Parque', sub: 'Página Base · Salud', pack: 'base', corto: 'farmacia', img: 'recursos/img/demos/farmacia-vista.jpg', url: 'farmaciadelparque.cl' },
    { id: 'tallerbase', file: 'demostraciones/base-taller.html', title: 'Taller Ruta Sur', sub: 'Página Base · Automotriz', pack: 'base', corto: 'taller', img: 'recursos/img/demos/taller-vista.jpg', url: 'tallerrutasur.cl' },
    { id: 'pos', file: 'demostraciones/caja-demo.html', title: 'Caja POS', sub: 'Punto de venta + Ticket 80 mm', pack: 'caja', img: 'recursos/img/hero-caja.jpg', url: 'caja-local' }
  ];

  const pk = (id) => PACKS.find(x => x.id === id);
  if (N) N.packs(PACKS);

  $('year').textContent = new Date().getFullYear();
  $('tv').textContent = TERMS_VERSION;
  const saludo = (t) => document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(t); });
  saludo('Hola, quiero elegir mi pack');

  let teclado = false;
  document.addEventListener('keydown', () => { teclado = true; }, true);
  document.addEventListener('pointerdown', () => { teclado = false; }, true);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');

  /* ---------- Menú móvil ---------- */
  const menuBtn = $('menu-btn'), navLinks = $('nav-links');
  const setMenu = (v) => {
    navLinks.classList.toggle('abierto', v);
    menuBtn.querySelector('use').setAttribute('href', v ? '#i-x' : '#i-menu');
    menuBtn.setAttribute('aria-expanded', String(v));
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('abierto')) { setMenu(false); menuBtn.focus(); } });

  /* ---------- Hero: selector segmentado + escenario dual ---------- */
  const prox = (dia) => { const d = new Date(); d.setDate(d.getDate() + 3); while (d.getDay() !== dia) d.setDate(d.getDate() + 1); return d; };
  const largo = (d) => d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
  const corto = (d) => d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric' }).replace(',', '');
  const sab = prox(6), vie = prox(5);

  const RUTAS = [
    {
      pack: 'emprende', demo: 'pasteleria', r: 'Tortas y encargos', avatar: 'TM', time: '12:04 ✓✓',
      sub: 'Pedido listo para confirmar',
      v: ['Torta tres leches', '20 personas', corto(sab)],
      m: 'Hola Tortas Mimí, quiero hacer un pedido:\n\n- Torta tres leches (20 personas, Con frutillas): Escribir "Feliz cumple, Cami" $29.000\n\nTotal: $29.000\nEntrega: ' + largo(sab) + ', retiro en Villarrica\nNombre: Andrea'
    },
    {
      pack: 'pedidos', demo: 'sangucheria', r: 'Comida para llevar', avatar: 'DT', time: '13:18 ✓✓',
      sub: 'Carta QR · Para retirar',
      v: ['2 lomitos y papas', 'Uno sin mayo', 'Retiro, 13:30'],
      m: 'Hola Don Tito, quiero hacer un pedido:\n\n2× Lomito italiano (Marraqueta): uno sin mayo $13.800\n1× Papas fritas (Medianas) $3.000\n\nTotal: $16.800\nRetiro a las 13:30\nNombre: Javi'
    },
    {
      pack: 'agenda', demo: 'barberia', r: 'Atención por hora', avatar: 'EF', time: '10:42 ✓✓',
      sub: 'Solicitud con hora alternativa',
      v: ['Corte + barba', 'Matías', corto(vie) + ', 11:30'],
      m: 'Hola El Filo, quiero reservar hora:\n\nServicio: Corte + barba ($15.000, 60 min)\nBarbero: Matías\nDía: ' + largo(vie) + '\nHora: 11:30, alternativa 12:30\nNombre: Nico\nAcepto las reglas de la casa.'
    },
    {
      pack: 'caja', demo: 'pos', r: 'Ventas en el local', avatar: '80', time: 'Ticket térmico 80 mm',
      t: 'Sale por tu impresora', sub: 'Copia para cocina y cliente',
      v: ['4 productos', 'Paga con $10.000', 'Vuelto $700'],
      m: 'MESA 4\n\n1 Completo italiano   $3.500\n1 Papas fritas        $2.800\n2 Bebida lata         $3.000\n----------------------------\nTOTAL                 $9.300\nEfectivo             $10.000\nVuelto                  $700\n\nDocumento no valido como boleta'
    },
    {
      pack: 'base', demo: 'farmacia', r: 'Farmacia u otro', avatar: 'FP', time: '09:15 ✓✓',
      sub: 'Consulta de disponibilidad',
      v: ['2 protector solar', 'Mañana, 11 a 13 h', 'Retiro en el local'],
      m: 'Hola Farmacia del Parque, quiero saber si tienen:\n\n- 2 × Protector solar factor 50\n\nEntrega: retiro en el local\nPara: mañana, 11:00 a 13:00\nNombre: Paula'
    }
  ];

  const hero = $('inicio'), rec = $('recorrido');
  let rubroElegido = RUTAS[0].pack;

  const elegir = (p) => {
    rubroElegido = p.id;
    saludo('Hola, me interesa ' + (p.id === 'base' ? 'la ' : 'el ') + p.n + ' (' + clp(pr(p)) + ').');
  };

  function aplicarRuta(x, anima) {
    const p = pk(x.pack);
    const d = DEMOS.find(dm => dm.id === x.demo);
    hero.dataset.linea = x.pack;
    $('h-que').textContent = p.id === 'caja'
      ? 'Una caja local lista para vender e imprimir tickets de 80 mm.'
      : 'Páginas web diseñadas para recibir pedidos claros por WhatsApp.';

    const refPack = p.id === 'caja' ? p : pk('base');
    $('h-desde').hidden = p.id === 'caja';
    $('h-precio').textContent = clp(pr(refPack));
    if (N) N.hero(refPack);

    $('h-cta').textContent = 'Cotizar ' + p.n + ' · ' + clp(pr(p));
    $('h-cta').dataset.pack = p.id;
    $('h-demo').href = d.file;
    $('h-demo').dataset.demoIr = d.id;

    $('stage-demo-link').href = d.file;
    $('stage-demo-link').dataset.demoIr = d.id;
    $('stage-img').src = d.img;
    $('stage-img').alt = 'Vista previa de ' + d.title;
    $('stage-url').textContent = d.url;
    $('stage-pack').textContent = p.n;
    $('stage-biz').textContent = d.title;

    $('term-avatar').textContent = x.avatar;
    $('term-t').textContent = x.t || 'Llega a tu WhatsApp';
    $('term-sub').textContent = x.sub;
    $('term-msg').textContent = x.m;
    $('term-msg').classList.toggle('ticket', p.id === 'caja');
    $('phone-screen').classList.toggle('is-ticket', p.id === 'caja');
    $('term-time').textContent = x.time;

    $('estaciones').replaceChildren(...p.est.map((etapa, i) => {
      const li = el('li');
      const txt = el('span', 'est-txt');
      txt.append(el('small', null, etapa), el('strong', null, x.v[i]));
      li.append(el('span', 'est-num', String(i + 1)), txt);
      return li;
    }));

    if (anima) {
      rec.classList.remove('anda');
      void rec.offsetWidth;
      rec.classList.add('anda');
    }
  }

  RUTAS.forEach((x, idx) => {
    const p = pk(x.pack);
    const lab = el('label', 'rubro');
    const inp = el('input');
    inp.type = 'radio';
    inp.name = 'rubro';
    inp.value = x.pack;
    if (idx === 0) inp.checked = true; // Estado activo visible desde el inicio
    const sp = el('span', null, x.r);
    sp.style.setProperty('--dot', p.dot);
    inp.addEventListener('change', () => {
      aplicarRuta(x, !teclado);
      elegir(p);
    });
    lab.append(inp, sp);
    $('rubros').appendChild(lab);
  });
  aplicarRuta(RUTAS[0], false);

  /* ---------- Packs Bento (1 destacado ancho + grid 2×2 simétrico) ---------- */
  const dpack = $('dpack');
  function abrirDetallePack(p) {
    $('dp-kicker').textContent = 'Detalles del pack';
    $('dp-title').textContent = p.n + ' · ' + clp(pr(p));
    const body = $('dpack-body');
    body.replaceChildren();

    const pWho = el('p', 'lead', p.who);
    const jTitle = el('h3', null, 'Recorrido del cliente');
    const jList = el('ol', 'dp-journey');
    p.est.concat(p.fin).forEach(s => jList.appendChild(el('li', null, s)));

    const iTitle = el('h3', null, 'Qué incluye');
    const ul = el('ul', 'pack-list');
    p.inc.forEach(t => { const li = el('li'); li.append(ico('i-ok'), el('span', null, t)); ul.appendChild(li); });

    const lim = el('div', 'dp-lim');
    lim.append(el('strong', null, 'Límites y condiciones: '), document.createTextNode(p.lim));

    const acts = el('div', 'actions');
    const cta = el('a', 'btn primary', 'Cotizar ' + p.n);
    cta.href = '#cotizar';
    cta.dataset.pack = p.id;
    cta.addEventListener('click', () => dpack.close());
    acts.appendChild(cta);

    const ds = DEMOS.filter(d => d.pack === p.id);
    ds.forEach(dm => {
      const b = el('a', 'btn secondary', ds.length > 1 ? 'Probar demo ' + dm.corto : 'Probar demo');
      b.href = dm.file;
      b.dataset.demoIr = dm.id;
      b.addEventListener('click', () => dpack.close());
      acts.appendChild(b);
    });

    body.append(pWho, jTitle, jList, iTitle, ul, lim, acts);
    dpack.showModal();
  }
  $('dpack-x').addEventListener('click', () => dpack.close());
  dpack.addEventListener('click', e => { if (e.target === dpack) dpack.close(); });

  PACKS.forEach((p, idx) => {
    const isFeat = idx === 0;
    const card = el('article', 'pack-card' + (isFeat ? ' featured' : ''));
    card.dataset.linea = p.id;

    // Media
    const media = el('div', 'pack-media');
    const img = el('img');
    img.src = p.img;
    img.alt = p.imgAlt;
    img.loading = 'eager';
    img.width = 1200;
    img.height = 900;
    media.appendChild(img);

    const badges = el('div', 'pack-badges');
    if (N && N.recomendado === p.id) badges.appendChild(el('span', 'etiq lleno', 'Recomendado para partir'));
    if (N && N.enLanz(p) && N.vigente()) badges.appendChild(el('span', 'etiq', 'Precio de lanzamiento'));
    if (badges.firstChild) media.appendChild(badges);

    // Body
    const body = el('div', 'pack-body');
    const top = el('div', 'pack-top');
    const lineRow = el('div', 'pack-line-row');
    const dot = el('span', 'pack-dot');
    lineRow.append(dot, el('span', null, p.est.join(' → ') + ' → ' + p.fin));
    top.append(lineRow, el('h3', null, p.n), el('p', 'pack-who', p.who));

    // Pricing
    const pricing = el('div', 'pack-pricing');
    const prRow = el('div', 'pack-price-row');
    if (N && N.enLanz(p) && N.vigente()) {
      const s = el('s', 'tachado', clp(N.regular(p.id)));
      s.setAttribute('aria-label', 'Precio regular ' + clp(N.regular(p.id)));
      prRow.appendChild(s);
    }
    prRow.appendChild(el('span', 'pack-price', clp(pr(p))));
    const mes = Math.round(pr(p) / ((N && N.meses) || 36) / 10) * 10;
    pricing.append(
      prRow,
      el('p', 'pack-pago', 'Pago único'),
      el('p', 'pack-mes', 'Equivale a ' + clp(mes) + '/mes si la usas 3 años.')
    );

    // Features
    const ul = el('ul', 'pack-list');
    p.inc.forEach(t => {
      const li = el('li');
      li.append(ico('i-ok'), el('span', null, t));
      ul.appendChild(li);
    });

    // Actions
    const actions = el('div', 'pack-actions');
    const cotBtn = el('a', 'btn dark sm', 'Cotizar');
    cotBtn.href = '#cotizar';
    cotBtn.dataset.pack = p.id;
    actions.appendChild(cotBtn);

    const ds = DEMOS.filter(d => d.pack === p.id);
    if (ds.length === 1) {
      const dmBtn = el('a', 'btn secondary sm', 'Probar demo');
      dmBtn.href = ds[0].file;
      dmBtn.dataset.demoIr = ds[0].id;
      actions.appendChild(dmBtn);
    } else {
      ds.forEach(dm => {
        const dmBtn = el('a', 'btn secondary sm', 'Demo ' + dm.corto);
        dmBtn.href = dm.file;
        dmBtn.dataset.demoIr = dm.id;
        actions.appendChild(dmBtn);
      });
    }

    const moreBtn = el('button', 'enlace-link pack-more', 'Ver límites');
    moreBtn.type = 'button';
    moreBtn.addEventListener('click', () => abrirDetallePack(p));
    actions.appendChild(moreBtn);

    body.append(top, pricing, ul, actions);
    card.append(media, body);
    $('packs-grid').appendChild(card);
  });

  /* ---------- Galería de Demos ---------- */
  DEMOS.forEach(d => {
    const p = pk(d.pack);
    const a = el('a', 'demo-card');
    a.href = d.file;
    a.dataset.demoIr = d.id;

    const thumb = el('div', 'demo-thumb');
    const img = el('img');
    img.src = d.img;
    img.alt = d.title + ' — ' + d.sub;
    img.loading = 'lazy';
    img.width = 1200;
    img.height = 900;
    thumb.append(img, el('span', 'demo-thumb-pill', p.n));

    const info = el('div', 'demo-info');
    const txt = el('div');
    txt.append(el('strong', null, d.title), el('span', null, d.sub));
    const arr = el('span', 'demo-arrow');
    arr.appendChild(ico('i-fuera', 'xs'));
    info.append(txt, arr);

    a.append(thumb, info);
    $('demos-grid').appendChild(a);
  });

  /* ---------- Comparador rápido ---------- */
  const orderIds = ['base', 'emprende', 'pedidos', 'agenda', 'caja'];
  const rows = [
    { label: 'Pago único', fn: p => el('span', 'compare-price', clp(pr(p))) },
    { label: 'Sin mensualidad obligatoria', fn: () => el('span', 'compare-yes', '✓') },
    { label: 'Dominio y cuentas a tu nombre', fn: () => el('span', 'compare-yes', '✓') },
    { label: 'Catálogo o capacidad', fn: p => document.createTextNode(p.cmp.cat) },
    { label: 'Detalle por pedido', fn: p => document.createTextNode(p.cmp.obs) },
    { label: 'Rondas de cambios', fn: p => document.createTextNode(p.cmp.rondas) },
    { label: 'Ideal para', fn: p => document.createTextNode(p.cmp.ideal) },
    { label: 'Destino', fn: p => document.createTextNode(p.fin) }
  ];
  const tbody = $('compare-body');
  rows.forEach(r => {
    const tr = el('tr');
    const th = el('th', null, r.label);
    th.scope = 'row';
    tr.appendChild(th);
    orderIds.forEach(id => {
      const td = el('td', id === 'emprende' ? 'col-feat' : null);
      td.appendChild(r.fn(pk(id)));
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  /* ---------- Modal pantalla completa de Demos ---------- */
  let currentDemo = null, vaciar = 0;
  const dfull = $('dfull'), dff = $('dfull-f');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-demo-ir]');
    if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
    currentDemo = DEMOS.find(x => x.id === b.dataset.demoIr);
    if (!currentDemo) return;
    e.preventDefault();
    clearTimeout(vaciar);
    dff.setAttribute('allow', 'clipboard-write; usb; serial; bluetooth');
    dff.title = currentDemo.title;
    dff.src = currentDemo.file;
    $('dfull-t').textContent = currentDemo.title;
    $('dfull-pack').textContent = pk(currentDemo.pack).n + ' · Demo interactiva';
    $('dfull-tab').href = currentDemo.file;
    $('dfull-cta').dataset.pack = currentDemo.pack;
    document.documentElement.classList.add('lock');
    dfull.showModal();
    try { if (!history.state || !history.state.demo) history.pushState({ demo: 1 }, ''); } catch (err) {}
  });
  window.addEventListener('popstate', () => { if (dfull.open) dfull.close(); });
  $('dfull-x').addEventListener('click', () => dfull.close());
  $('dfull-cta').addEventListener('click', e => {
    e.preventDefault();
    dfull.close();
    document.documentElement.classList.remove('lock');
    $('cotizar').scrollIntoView({ behavior: 'smooth' });
  });
  dfull.addEventListener('close', () => {
    try { if (history.state && history.state.demo) history.back(); } catch (err) {}
    vaciar = setTimeout(() => dff.removeAttribute('src'), 280);
    document.documentElement.classList.remove('lock');
  });

  /* ---------- Cotizador ---------- */
  function buildOpt(group, name, type, o, checked) {
    const lab = el('label', 'opt');
    const inp = el('input');
    inp.type = type;
    inp.name = name;
    inp.value = o.id;
    if (checked) inp.checked = true;

    const t = el('span', 't');
    const tp = el('span', 'tp');
    const nameWrap = el('span', 'tp-name');
    if (o.dot) {
      const d = el('span', 'pack-dot');
      d.style.background = o.dot;
      nameWrap.appendChild(d);
    }
    nameWrap.appendChild(el('span', null, o.n));
    const op = name === 'pack' ? pr(o) : o.p;
    tp.append(nameWrap, el('span', 'p', op ? clp(op) + (name === 'mant' ? '/mes' : '') : 'Sin costo'));
    t.appendChild(tp);
    if (o.d || o.who) t.appendChild(el('span', 'd', o.d || o.who));

    lab.append(inp, t);
    group.appendChild(lab);
  }

  PACKS.forEach(p => buildOpt($('opt-packs'), 'pack', 'checkbox', p));
  EXTRAS.forEach(x => buildOpt($('opt-extras'), 'extra', 'checkbox', x));
  MANT.forEach((m, i) => buildOpt($('opt-mant'), 'mant', 'radio', m, i === 0));

  document.querySelector('.ver-msg').open = matchMedia('(min-width:1041px)').matches;

  const send = $('cot-send'), copy = $('cot-copy'), prev = $('cot-prev'), req = $('cot-req'), form = $('cot-form');
  const GUARDA = 'pa-cotizacion-v1';
  const RUBRO_DE = { pedidos: 'Comida y bebida', agenda: 'Belleza y cuidado' };
  let intento = false, tipoManual = false, packAuto = '';

  const checked = name => Array.from(form.querySelectorAll('input[name=' + name + ']:checked')).map(c => c.value);
  const marcar = (name, ids) => form.querySelectorAll('input[name=' + name + ']').forEach(c => { c.checked = ids.includes(c.value); });
  const conNombre = () => /[\p{L}\p{N}].*[\p{L}\p{N}]/u.test($('neg-nombre').value);

  function faltas() {
    const f = [];
    if (!checked('pack').length) f.push(['marcar un pack', form.querySelector('input[name=pack]'), $('fs-pack')]);
    if (!conNombre()) f.push(['escribir el nombre de tu negocio', $('neg-nombre'), $('neg-nombre').parentNode]);
    return f;
  }

  const plegar = v => { $('fs-pack').classList.toggle('plegado', v); $('ver-packs').hidden = !v; };
  $('ver-packs').addEventListener('click', () => { plegar(false); form.querySelector('input[name=pack]').focus(); });

  function pintar(txt, resaltar) {
    if (prev.textContent === txt) return;
    const antes = new Set(prev.textContent.split('\n'));
    prev.replaceChildren(...txt.split('\n').flatMap((t, i) => {
      const s = el('span', t && resaltar && !antes.has(t) ? 'nueva' : null, t);
      return i ? ['\n', s] : [s];
    }));
  }

  function calc(ev) {
    const nombre = $('neg-nombre').value.trim(), comuna = $('neg-comuna').value.trim();
    const packs = checked('pack').map(pk).filter(Boolean);
    const extras = checked('extra').map(id => EXTRAS.find(x => x.id === id)).filter(Boolean);
    const mant = MANT.find(m => m.id === checked('mant')[0]) || MANT[0];
    const total = packs.reduce((s, p) => s + pr(p), 0) + extras.reduce((s, x) => s + x.p, 0);

    $('cot-total').textContent = total ? clp(total) : 'Elige tu pack';
    $('cot-total').classList.toggle('vacio', !total);
    $('cot-desc').textContent = '100% por transferencia antes de empezar. Dominio .cl aparte ($9.990/año).' + (mant.p ? ' Mantención: ' + clp(mant.p) + '/mes.' : '');
    $('ex-res').textContent = (extras.length ? extras.map(x => x.n).join(', ') : 'Sin extras') + (mant.p ? ' · Mantención ' + mant.n + '.' : ', sin mantención.');

    if (!tipoManual) {
      const r = [...new Set(packs.map(p => RUBRO_DE[p.id] || ''))];
      $('neg-tipo').value = r.length === 1 ? r[0] : '';
    }
    const tipo = $('neg-tipo').value;
    $('nota-muchos').hidden = packs.length < 3;
    $('nota-base').hidden = !(packs.length > 1 && packs.some(p => p.id === 'base'));

    const lines = [
      'Hola Puerta Abierta, quiero cotizar:', '',
      'Negocio: ' + (nombre || '(sin nombre)'),
      ...(tipo ? ['Rubro: ' + tipo] : []),
      ...(comuna ? ['Comuna: ' + comuna] : []), '',
      'Packs:',
      packs.length ? packs.map(p => '- ' + p.n + ' (' + clp(pr(p)) + (N ? N.nota(p) : '') + ')').join('\n') : '- (ninguno seleccionado)'
    ];
    if (extras.length) lines.push('', 'Extras:', extras.map(x => '- ' + x.n + ' (' + clp(x.p) + ')').join('\n'));
    lines.push('', 'Mantención: ' + (mant.p ? mant.n + ' (' + clp(mant.p) + ' al mes)' : 'sin mantención'),
      'Total, pago único: ' + clp(total) + ' (100% antes de empezar)',
      'Dominio .cl: aparte, $9.990 al año, a mi nombre.');
    const pie = N ? N.pie(packs) : '';
    if (pie) lines.push('', pie);
    lines.push('', 'Leí y acepto los Términos y Condiciones v' + TERMS_VERSION + ' de Puerta Abierta.');

    pintar(packs.length ? lines.join('\n') : 'Elige un pack y aquí verás el mensaje listo para enviar.', !!ev && /checkbox|radio/.test(ev.target.type) && !teclado);
    if (N) N.cotizador({ total, packs });

    const f = faltas(), ok = !f.length;
    const nom = conNombre(), conPack = packs.length > 0;
    $('ruta-cot').dataset.linea = conPack ? packs[0].id : '';
    $('fs-pack').classList.toggle('hecho', conPack);
    $('fs-neg').classList.toggle('hecho', nom);
    $('fs-extras').classList.toggle('hecho', ok);

    if (ok) {
      send.href = wa(prev.textContent);
      send.target = '_blank';
      intento = false;
    } else {
      send.href = '#cotizar';
      send.removeAttribute('target');
    }
    send.setAttribute('aria-disabled', String(!ok));

    const t = ok ? 'Todo listo para enviar por WhatsApp.' : 'Falta ' + f.map(x => x[0]).join(', ').replace(/, ([^,]*)$/, ' y $1') + '.';
    if (req.textContent !== t) req.textContent = t;
    req.classList.toggle('mal', intento && !ok);
    [$('fs-pack'), $('neg-nombre').parentNode].forEach(b => b.classList.toggle('mal', intento && f.some(x => x[2] === b)));
    $('err-pack').hidden = !$('fs-pack').classList.contains('mal');
    $('err-nombre').hidden = !$('neg-nombre').parentNode.classList.contains('mal');
    if (!packs.length) plegar(false);
    $('neg-nombre').setAttribute('aria-invalid', String(intento && f.some(x => x[1] === $('neg-nombre'))));

    try {
      sessionStorage.setItem(GUARDA, JSON.stringify({
        n: $('neg-nombre').value, c: $('neg-comuna').value, t: $('neg-tipo').value,
        tm: tipoManual, p: checked('pack'), e: checked('extra'), m: mant.id
      }));
    } catch (e) {}
  }

  function listo(e) {
    const f = faltas();
    if (!f.length) return true;
    e.preventDefault();
    intento = true;
    calc();
    f[0][1].focus({ preventScroll: true });
    f[0][2].scrollIntoView({ block: 'center', behavior: 'smooth' });
    return false;
  }

  form.addEventListener('submit', e => e.preventDefault());
  $('neg-tipo').addEventListener('input', () => { tipoManual = !!$('neg-tipo').value; });
  $('opt-packs').addEventListener('change', () => { packAuto = ''; });
  form.addEventListener('input', calc);
  form.addEventListener('change', calc);
  send.addEventListener('click', listo);
  copy.addEventListener('click', async e => {
    if (!listo(e)) return;
    try {
      await navigator.clipboard.writeText(prev.textContent);
      $('cot-copied').textContent = 'Mensaje copiado al portapapeles.';
      setTimeout(() => { $('cot-copied').textContent = ''; }, 2500);
    } catch (err) {
      $('cot-copied').textContent = 'No pudimos copiar. Selecciona el texto y copia a mano.';
    }
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('a[href="#cotizar"]');
    if (!b || b === send) return;
    const hay = checked('pack'), id = b.dataset.pack || (hay.length ? '' : rubroElegido);
    if (id && pk(id)) {
      marcar('pack', hay.filter(x => x !== packAuto).concat(id));
      if (!hay.includes(id) || packAuto === id) packAuto = id;
    }
    calc();
    plegar(checked('pack').length > 0);
  });

  try {
    const g = JSON.parse(sessionStorage.getItem(GUARDA));
    if (g) {
      $('neg-nombre').value = g.n || '';
      $('neg-comuna').value = g.c || '';
      $('neg-tipo').value = g.t || '';
      tipoManual = !!g.tm;
      marcar('pack', Array.isArray(g.p) ? g.p : []);
      marcar('extra', Array.isArray(g.e) ? g.e : []);
      if (g.m) marcar('mant', [g.m]);
      plegar(Array.isArray(g.p) && g.p.length > 0);
    }
  } catch (e) {}
  calc();

  /* ---------- Observers (barra móvil, nav activo, puerta) ---------- */
  if ('IntersectionObserver' in window) {
    const vis = new Set();
    const o = new IntersectionObserver(es => {
      es.forEach(x => x.isIntersecting ? vis.add(x.target) : vis.delete(x.target));
      $('barra').classList.toggle('fuera', vis.size > 0);
    });
    [document.querySelector('.hero-cta'), $('cotizar'), $('cierre')].filter(Boolean).forEach(x => o.observe(x));

    const m = new IntersectionObserver(es => {
      es.forEach(x => {
        const a = navLinks.querySelector('a[href="#' + x.target.id + '"]');
        if (a) {
          if (x.isIntersecting) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-38% 0px -56% 0px' });
    document.querySelectorAll('main > section[id]').forEach(x => m.observe(x));

    if (!quieto.matches) {
      const pEl = $('puerta');
      if (pEl && pEl.getBoundingClientRect().top > innerHeight) {
        pEl.classList.add('por-ver');
        const pv = new IntersectionObserver(es => {
          es.forEach(x => {
            if (x.isIntersecting) { pEl.classList.remove('por-ver'); pv.unobserve(pEl); }
          });
        }, { rootMargin: '0px 0px -15% 0px' });
        pv.observe(pEl);
      }
    }
  }

  /* ---------- Modal Términos ---------- */
  const dlg = $('dterms');
  document.addEventListener('click', e => { if (e.target.closest('[data-terms]')) { e.preventDefault(); dlg.showModal(); } });
  $('dterms-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();
