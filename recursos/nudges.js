/* Configuración de precios de lanzamiento y referido.
   Todo lo que aparece aquí es verdadero mientras estos números sean los que de verdad se cobran:
   el precio de lanzamiento termina solo en la fecha puesta y, después, la página muestra el precio regular.
   Cambiar SOLO en este bloque. */
(function(){
  "use strict";
  const CONFIG = {
    hasta: new Date('2027-01-31T23:59:59-03:00'),
    regular: { base: 99000, emprende: 119000 },
    recomendado: 'emprende',
    reservaDias: 7,
    referido: 10000,
    meses: 36,
    terms: '1.4'
  };

  const $ = (id) => document.getElementById(id);
  const clp = (n) => '$' + Number(n).toLocaleString('es-CL');
  const PACKS_TXT = { base: 'Página Base', emprende: 'Pack Emprende' };
  const vigente = () => Date.now() <= CONFIG.hasta.getTime();
  const enLanz = (p) => !!CONFIG.regular[p.id];
  const fecha = CONFIG.hasta.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', timeZone: 'America/Santiago' });
  const dias = () => Math.max(0, Math.ceil((CONFIG.hasta.getTime() - Date.now()) / 86400000));
  const txtDias = () => { const d = dias(); return d <= 1 ? 'último día' : 'quedan ' + d + ' días'; };

  const precio = (p) => enLanz(p) && !vigente() ? CONFIG.regular[p.id] : p.p;
  const ahorro = (p) => enLanz(p) && vigente() ? CONFIG.regular[p.id] - p.p : 0;

  window.NUDGES = {
    terms: CONFIG.terms,
    meses: CONFIG.meses,
    recomendado: CONFIG.recomendado,
    fecha,
    vigente,
    enLanz,
    regular: (id) => CONFIG.regular[id] || 0,
    precio,
    ahorro,

    hero(p) {
      const activo = enLanz(p) && vigente();
      const tach = $('h-tachado');
      if (tach) {
        tach.hidden = !activo;
        if (activo) tach.textContent = clp(CONFIG.regular[p.id]);
      }
      const lanz = $('h-lanz');
      if (lanz) lanz.hidden = !activo;
    },

    nota(p) {
      return enLanz(p) && vigente() ? ', precio de lanzamiento; regular ' + clp(CONFIG.regular[p.id]) : '';
    },

    pie(packs) {
      if (!vigente() || !packs.some(enLanz)) return '';
      return 'Precio de lanzamiento vigente hasta el ' + fecha + (CONFIG.reservaDias ? '; entiendo que se me mantiene ' + CONFIG.reservaDias + ' días desde que envío esta cotización.' : '.');
    },

    packs(PACKS) {
      if (!vigente()) return;
      const ids = Object.keys(CONFIG.regular);
      const lista = (f) => ids.map(id => PACKS_TXT[id] + ' ' + clp(f(PACKS.find(p => p.id === id)))).join(' · ');
      const anL = $('an-lista'), anR = $('an-regular');
      if (anL) anL.textContent = lista(p => p.p);
      if (anR) anR.textContent = lista(p => CONFIG.regular[p.id]);
    },

    cotizador({ total, packs }) {
      const a = packs.reduce((s, p) => s + ahorro(p), 0);
      const ah = $('cot-ahorro');
      if (ah) {
        ah.hidden = !a;
        ah.textContent = a ? 'Ahorras ' + clp(a) + ' con precio de lanzamiento' : '';
      }
      const mes = Math.round(total / CONFIG.meses / 10) * 10;
      const cm = $('cot-mes');
      if (cm) {
        cm.hidden = !total;
        cm.textContent = total ? 'Equivale a ' + clp(mes) + '/mes si la usas ' + (CONFIG.meses / 12) + ' años.' : '';
      }
      const cr = $('c-reserva');
      if (cr) cr.hidden = !(CONFIG.reservaDias && vigente() && packs.some(enLanz));
    }
  };

  const lleno = (id, t) => { const n = $(id); if (n) n.textContent = t; };
  const activo = vigente();
  const anuncio = $('anuncio');
  if (anuncio) anuncio.hidden = !activo;
  if (activo) {
    lleno('an-fecha', fecha);
    lleno('an-dias', txtDias());
    lleno('h-lanz', 'Precio de lanzamiento vigente hasta el ' + fecha + '.');
  }
  const ref = $('referido');
  if (ref) ref.hidden = !CONFIG.referido;
  lleno('referido-v', clp(CONFIG.referido));
  lleno('c-reserva-d', String(CONFIG.reservaDias));
  lleno('t-referido', clp(CONFIG.referido));
  lleno('t-fecha', fecha);
})();
