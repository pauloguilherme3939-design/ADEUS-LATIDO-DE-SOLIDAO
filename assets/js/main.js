/* ═══════════════════════════════════════
   ADEUS LATIDO DE SOLIDÃO — Main JS
   ═══════════════════════════════════════ */

/* ── COUNTDOWN (persiste 24h via localStorage) ── */
(function () {
  var KEY = 'als_deadline';

  function getDeadline() {
    var v = localStorage.getItem(KEY);
    if (!v) {
      v = new Date(Date.now() + 86400000).toISOString();
      localStorage.setItem(KEY, v);
    }
    return new Date(v);
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    var diff = Math.max(0, getDeadline() - Date.now());
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);

    var barEl = document.getElementById('bar-cd');
    var hEl   = document.getElementById('cdH');
    var mEl   = document.getElementById('cdM');
    var sEl   = document.getElementById('cdS');

    if (barEl) barEl.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
    if (hEl)   hEl.textContent = pad(h);
    if (mEl)   mEl.textContent = pad(m);
    if (sEl)   sEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();


/* ── FAQ ACCORDION ── */
function faq(btn) {
  btn.closest('.faq-item').classList.toggle('open');
}


/* ── SCROLL REVEAL ── */
(function () {
  var els = document.querySelectorAll('.rv');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function (el) { io.observe(el); });
})();
