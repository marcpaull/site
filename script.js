// Marc Paull — pure vanilla JS, no libraries.
(function () {
  'use strict';

  // Live clock: the visitor's own time AND Marc Paull's time (New York, ET),
  // so the visitor always sees both time zones and that they differ.
  function fmtTime(tz) {
    try {
      return new Date().toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
    } catch (e) { return ''; }
  }
  function tick() {
    var visitorTz = 'America/New_York';
    try { visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || visitorTz; } catch (e) {}
    var visitor = fmtTime(visitorTz);
    var ours = fmtTime('America/New_York');
    [['headerVisitorTime', visitor], ['footerVisitorTime', visitor],
     ['headerTime', ours], ['footerTime', ours]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.textContent = pair[1];
    });
  }
  tick();
  setInterval(tick, 30000);

  // Menu overlay — smooth: fade + slide, 280ms (see style.css).
  // scrollbar-gutter:stable on <html> keeps the page width fixed while
  // the menu is open, so nothing jumps when the scrollbar hides.
  var overlay = document.getElementById('menuOverlay');
  var openBtn = document.getElementById('menuBtn');
  var closeBtn = document.getElementById('menuClose');
  function openMenu() {
    if (!overlay) return;
    overlay.hidden = false;
    // Force a frame so the transition runs instead of snapping in.
    void overlay.offsetWidth;
    overlay.classList.add('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!overlay || !overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    // Hide only after the 280ms slide-out finishes.
    setTimeout(function () { overlay.hidden = true; }, 280);
  }
  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) {
    overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeMenu(); });
    overlay.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeMenu(); });

  // Services accordion — only one open at a time. The animation itself
  // is pure CSS (.s-desc + .s-plus transitions); JS only flips
  // aria-expanded, so opening/closing stays smooth, never instant.
  var serviceRows = document.querySelectorAll('.service-row');
  serviceRows.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      serviceRows.forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) btn.setAttribute('aria-expanded', 'true');
    });
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // Contact form — sends WITHOUT a server, straight to email.
  // How it works: FormSubmit (free) forwards the form to
  // contact@marcpaull.com. First time only, FormSubmit sends an
  // activation email to that inbox — click it once and every
  // submission after that arrives automatically.
  // To use a webhook instead, paste its URL in WEBHOOK_URL below
  // and the form will POST there instead of FormSubmit.
  var WEBHOOK_URL = '';
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/contact@marcpaull.com';
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var payload = {
        name: data.get('name'),
        email: data.get('email'),
        package: data.get('package'),
        message: data.get('message'),
        _subject: 'New project — ' + (data.get('package') || 'Marc Paull'),
        _template: 'table'
      };
      var url = WEBHOOK_URL || FORM_ENDPOINT;
      if (note) note.textContent = 'Sending…';
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('send failed');
        form.reset();
        if (note) note.textContent = 'Sent! I’ll reply within one business day.';
      }).catch(function () {
        // Fallback: open the visitor's email app with the brief ready.
        var subject = 'New project — ' + (payload.package || 'Marc Paull');
        var body = 'Name: ' + payload.name + '\nEmail: ' + payload.email +
          '\nPackage: ' + payload.package + '\n\n' + payload.message;
        window.location.href = 'mailto:contact@marcpaull.com?subject=' +
          encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        if (note) note.textContent = 'Couldn’t send automatically — opening your email app instead.';
      });
    });
  }
})();
