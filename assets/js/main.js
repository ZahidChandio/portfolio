// zahidchandio.com — tiny progressive enhancement, no framework.
// Year, reveal-on-scroll, mobile nav, active nav state. Nothing here is
// needed to read the page; without JS the nav links are still plain links.
document.getElementById('y').textContent = new Date().getFullYear();
// Reveal-on-scroll, progressive enhancement: the page is fully visible
// without JS. Only when JS runs do we hide .reveal elements first and
// fade them in — so a failed observer can never leave content invisible.
document.documentElement.classList.add('js');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}
// Active nav link: only the /services and /work sections get an active
// state, matched by path. Homepage anchor links (/#stack etc.) are NOT
// marked active on load — marking all of them active was a bug.
(function () {
  var path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('nav ul a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var url;
    try { url = new URL(href, window.location.origin); } catch (e) { return; }
    var linkPath = url.pathname.replace(/\/$/, '') || '/';
    if ((linkPath === '/services' || linkPath === '/work') &&
        (path === linkPath || path.indexOf(linkPath + '/') === 0)) {
      a.classList.add('active'); a.setAttribute('aria-current', 'page');
    }
  });
})();
const nav = document.querySelector('nav');
const toggle = document.querySelector('.nav-toggle');
if (nav && toggle) {
  var backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  backdrop.hidden = true;
  backdrop.addEventListener('click', closeNav);
  document.body.appendChild(backdrop);
  function closeNav() {
    nav.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    backdrop.hidden = true;
  }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    backdrop.hidden = !open;
  });
  nav.querySelectorAll('ul a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('nav-open')) { closeNav(); toggle.focus(); }
  });
}
