/* RACETECH — CARGA DINÁMICA DE EVENTOS
   Datos embebidos (sin fetch) para evitar errores CORS al abrir como archivo local.
   Clasifica por fecha local y renderiza próximos vs. anteriores.
   Sin descripciones, sin organizador, sin carteles/imágenes. */

/* ===== DATOS DE EVENTOS ===== */
var eventsData = [
  { id: 1, name: "KORRUPT BERLIN SHOWCASE", date_start: "2026-12-05", date_end: null, time: null,
    venue: "Rote Flora, Hamburg",
    lineup: ["2F4RGONE (BLACK SWAN b2b H7)", "KISS b2b BENUA", "VARANASI", "SIN SONIK", "SKIN DIDI", "ZAIBAL (Warm Up)", "JESCKO"] },
  { id: 2, name: "NAVIDANCE – BÖSEBÄSSE", date_start: "2026-12-26", date_end: null, time: "22:00",
    venue: "Frühclub, Reeperbahn 19–21, Hamburg",
    lineup: ["Didi", "ZAIBAL", "Estebmos", "Racetech", "Aylu", "RAFF", "Jecsko"] },
  { id: 3, name: "Resilience Crowd", date_start: "2026-12-31", date_end: null, time: "07:30",
    venue: "Frühclub, Hamburg",
    lineup: [] }
];

var MONTHS = {
  en: ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],
  es: ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'],
  de: ['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ']
};

/* Traducción segura: usa t() de app.js si está disponible */
function tr(key) {
  try { return (typeof t === 'function') ? t(key) : key; } catch (e) { return key; }
}

function currentLang() {
  try { return (typeof language !== 'undefined' && ['en','es','de'].indexOf(language) >= 0) ? language : 'en'; }
  catch (e) { return 'en'; }
}

/* Convierte "YYYY-MM-DD" a una fecha LOCAL (evita el desfase UTC) */
function parseLocalDate(str) {
  if (!str) return null;
  var p = String(str).split('-');
  if (p.length !== 3) return null;
  return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* Clasifica próximos vs. pasados respecto a la fecha local de hoy */
function classifyEvents() {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var upcoming = [], past = [];

  eventsData.forEach(function (ev) {
    var start = parseLocalDate(ev.date_start);
    if (!start) { past.push(ev); return; }
    var ref = ev.date_end ? parseLocalDate(ev.date_end) : start;
    var refDay = new Date(ref.getTime());
    refDay.setHours(0, 0, 0, 0);
    if (refDay >= today) { upcoming.push(ev); } else { past.push(ev); }
  });

  upcoming.sort(function (a, b) { return parseLocalDate(a.date_start) - parseLocalDate(b.date_start); });
  past.sort(function (a, b) { return parseLocalDate(b.date_start) - parseLocalDate(a.date_start); });
  return { upcoming: upcoming, past: past };
}

/* Genera el HTML de una tarjeta de evento */
function generateEventCard(ev) {
  var start = parseLocalDate(ev.date_start);
  var day = start ? ('0' + start.getDate()).slice(-2) : '--';
  var month = start ? MONTHS[currentLang()][start.getMonth()] : '';
  var year = start ? start.getFullYear() : '';

  var dateHTML = '<strong>' + day + '</strong><span>' + month + '<br>' + year + '</span>';

  var nameHTML = escapeHtml(ev.name || '');
  var venueHTML = escapeHtml(ev.venue || '');
  var timeLine = ev.time ? '<small>' + escapeHtml(ev.time) + '</small>' : '';

  var lineupHTML = '';
  if (ev.lineup && ev.lineup.length) {
    lineupHTML = '<p class="event-performance">' + ev.lineup.map(escapeHtml).join(' · ') + '</p>';
  }

  var linkHTML = '<a class="event-arrow" href="mailto:techno.race17@gmail.com?subject=' +
    encodeURIComponent('Racetech — ' + (ev.name || '')) + '" aria-label="' + tr('book') + '">↗</a>';

  return '<article class="event-row">' +
    '<div class="event-date">' + dateHTML + '</div>' +
    '<div class="event-info">' +
      '<h3>' + nameHTML + '</h3>' +
      '<p>' + venueHTML + '</p>' +
      timeLine +
      lineupHTML +
    '</div>' +
    linkHTML +
    '</article>';
}

/* Renderiza próximos (visibles) y anteriores (ocultos tras el toggle) */
function renderEvents() {
  var grouped = classifyEvents();
  var container = document.getElementById('event-container');
  var archived = document.getElementById('event-container-archived');

  if (container) {
    container.innerHTML = grouped.upcoming.map(generateEventCard).join('');
  }
  if (archived) {
    archived.innerHTML = grouped.past.map(generateEventCard).join('');
  }
  var toggleWrap = document.querySelector('.event-history-toggle');
  if (toggleWrap) {
    toggleWrap.style.display = grouped.past.length ? '' : 'none';
  }
}

/* Alterna la visibilidad del archivo histórico */
function toggleArchived() {
  var archived = document.getElementById('event-container-archived');
  var btn = document.querySelector('.event-history-toggle button');
  if (!archived || !btn) return;
  var willShow = !!archived.hidden;
  archived.hidden = !willShow;
  btn.textContent = tr(willShow ? 'hideAllEvents' : 'showAllEvents');
}

document.addEventListener('DOMContentLoaded', function () {
  renderEvents();
  var btn = document.querySelector('.event-history-toggle button');
  if (btn) btn.addEventListener('click', toggleArchived);
});
