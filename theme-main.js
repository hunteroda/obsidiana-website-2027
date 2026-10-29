/* ===== OBSIDIANA TOKENBRIDGE — Main JS ===== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll effect ---
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile hamburger ---
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Scroll reveal ---
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});

/* Cookie Consent */
(function(){
  var COOKIE_KEY = 'cookie_consent';
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(COOKIE_KEY)); } catch(e){}
  if (saved && saved.decided) {
    applyConsent(saved);
    return;
  }
  buildBanner();

  function applyConsent(prefs) {
    if (prefs.analytics) enableAnalytics();
    if (prefs.marketing) enableMarketing();
  }

  function enableAnalytics() {
    var gaId = document.querySelector('meta[name="ga-id"]');
    if (!gaId) return;
    var id = gaId.getAttribute('content');
    if (!id || document.getElementById('ga-script')) return;
    var s = document.createElement('script');
    s.id = 'ga-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(s);
    var s2 = document.createElement('script');
    s2.textContent = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','" + id + "');";
    document.head.appendChild(s2);
  }

  function enableMarketing() {}

  function savePrefs(prefs) {
    prefs.decided = true;
    prefs.date = new Date().toISOString();
    localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
    applyConsent(prefs);
  }

  function buildBanner() {
    var overlay = document.createElement('div');
    overlay.className = 'cc-overlay';
    overlay.style.display = 'none';

    var banner = document.createElement('div');
    banner.className = 'cc-banner';
    banner.innerHTML =
      '<div class="cc-inner">' +
        '<div class="cc-text">' +
          '<h3 class="cc-title">Cookie Preferences</h3>' +
          '<p>We use cookies to enhance your experience, analyze site traffic, and for marketing purposes. You can manage your preferences below.</p>' +
        '</div>' +
        '<div class="cc-actions">' +
          '<button class="cc-btn cc-btn-accept" id="cc-accept">Accept All</button>' +
          '<button class="cc-btn cc-btn-decline" id="cc-decline">Decline All</button>' +
          '<button class="cc-btn cc-btn-manage" id="cc-manage">Manage Preferences</button>' +
        '</div>' +
      '</div>';

    var panel = document.createElement('div');
    panel.className = 'cc-panel';
    panel.style.display = 'none';
    panel.innerHTML =
      '<div class="cc-panel-inner">' +
        '<div class="cc-panel-header">' +
          '<h3>Manage Cookie Preferences</h3>' +
          '<button class="cc-panel-close" id="cc-panel-close">&times;</button>' +
        '</div>' +
        '<div class="cc-panel-body">' +
          '<div class="cc-category">' +
            '<div class="cc-cat-header">' +
              '<div><strong>Essential</strong><p>Required for the website to function. Cannot be disabled.</p></div>' +
              '<label class="cc-toggle cc-toggle-locked"><input type="checkbox" checked disabled><span class="cc-slider"></span></label>' +
            '</div>' +
          '</div>' +
          '<div class="cc-category">' +
            '<div class="cc-cat-header">' +
              '<div><strong>Analytics</strong><p>Help us understand how visitors interact with our website (e.g. Google Analytics).</p></div>' +
              '<label class="cc-toggle"><input type="checkbox" id="cc-pref-analytics"><span class="cc-slider"></span></label>' +
            '</div>' +
          '</div>' +
          '<div class="cc-category">' +
            '<div class="cc-cat-header">' +
              '<div><strong>Marketing</strong><p>Used to deliver relevant ads and track campaign performance.</p></div>' +
              '<label class="cc-toggle"><input type="checkbox" id="cc-pref-marketing"><span class="cc-slider"></span></label>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cc-panel-footer">' +
          '<button class="cc-btn cc-btn-accept" id="cc-save-prefs">Save Preferences</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    document.body.appendChild(banner);
    document.body.appendChild(panel);

    setTimeout(function(){ banner.classList.add('cc-show'); }, 800);

    document.getElementById('cc-accept').addEventListener('click', function(){
      savePrefs({ essential:true, analytics:true, marketing:true });
      closeBanner();
    });

    document.getElementById('cc-decline').addEventListener('click', function(){
      savePrefs({ essential:true, analytics:false, marketing:false });
      closeBanner();
    });

    document.getElementById('cc-manage').addEventListener('click', function(){
      panel.style.display = 'flex';
      overlay.style.display = 'block';
      setTimeout(function(){ panel.classList.add('cc-panel-show'); overlay.classList.add('cc-overlay-show'); }, 10);
    });

    document.getElementById('cc-panel-close').addEventListener('click', closePanel);
    overlay.addEventListener('click', closePanel);

    document.getElementById('cc-save-prefs').addEventListener('click', function(){
      savePrefs({
        essential: true,
        analytics: document.getElementById('cc-pref-analytics').checked,
        marketing: document.getElementById('cc-pref-marketing').checked
      });
      closePanel();
      closeBanner();
    });

    function closeBanner() {
      banner.classList.remove('cc-show');
      banner.classList.add('cc-hide');
      setTimeout(function(){ banner.remove(); }, 400);
    }

    function closePanel() {
      panel.classList.remove('cc-panel-show');
      overlay.classList.remove('cc-overlay-show');
      setTimeout(function(){ panel.style.display = 'none'; overlay.style.display = 'none'; }, 300);
    }
  }
})();
