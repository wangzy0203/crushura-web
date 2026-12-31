'use strict';
(() => {
  const isProdHost = location.hostname === 'crushura.com' || location.hostname === 'www.crushura.com';
  if (!isProdHost || location.protocol !== 'https:') return;

  const id = document.currentScript.dataset.measurementId;
  const clarityId = document.currentScript.dataset.clarityId;
  const page = document.body.dataset.page;
  const url = new URL(document.querySelector('meta[property="og:url"]').content);
  const source = url.pathname;
  // Enhanced search and history listeners can also inspect location directly.
  if (location.search || location.hash) {
    const clean = new URL(location.pathname, location.origin);
    const incoming = new URLSearchParams(location.search);
    if (page === 'products') {
      for (const key of ['cat','line']) {
        const value = incoming.get(key);
        if (/^0[1-6]$/.test(value)) clean.searchParams.set(key, value);
      }
    }
    if (/^#(?:top|line-[1-3]|material-[1-5])$/.test(location.hash)) clean.hash = location.hash;
    if (clean.href !== location.href) history.replaceState(null, '', clean);
  }
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // Only a canonical URL may enter a page view. Keep free text out of site search.
  gtag('js', new Date());
  gtag('config', id, {
    send_page_view: true,
    page_location: url.href,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    page_title: document.title,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  const contacts = new Map([
    ['mailto:sales@crushura.com', 'email'],
    ['tel:+8617503996333', 'phone'],
    ['https://wa.me/8617503996333', 'whatsapp']
  ]);
  function trackLink(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const a = event.target.closest?.('a[href]');
    if (!a) return;
    const method = contacts.get(a.href);
    const file = CATALOG.pdfs.find(name => a.getAttribute('href') === '/downloads/' + name);
    if (!method && !file) return;

    // Own these clicks before enhanced measurement sees them. Do not cancel
    // native navigation, downloads or keyboard activation.
    event.stopImmediatePropagation();
    if (file) {
      gtag('event', 'file_download', {
        file_name: file, file_extension: 'pdf',
        link_url: '/downloads/' + file, source_page: source
      });
    } else {
      const placement = a.closest('footer') ? 'footer' : a.closest('header') ? 'header'
        : a.closest('.mobile-bar') ? 'mobile_bar' : page === 'contact' ? 'contact_page'
        : page === 'part' ? 'part_page' : 'hero';
      gtag('event', 'contact_click', {
        contact_method: method, placement, source_page: source
      });
    }
  }
  window.addEventListener('click', trackLink, true);
  window.addEventListener('auxclick', trackLink, true);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.append(script);

  if (clarityId) {
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    const clarityScript = document.createElement('script');
    clarityScript.async = true;
    clarityScript.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(clarityId);
    document.head.append(clarityScript);
  }
})();
