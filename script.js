/* =====================================================================
   VIGOHOME 营销站 · 交互脚本
   图标库 / 配置渲染 / 移动导航 / 询价表单(→WhatsApp / 邮件)
   ===================================================================== */

/* ---------- 内联 SVG 图标库（fill = 品牌图标 / stroke = UI 图标） ---------- */
var ICONS = {
  /* 品牌 · fill */
  whatsapp:  '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>',
  instagram:  '<path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>',
  facebook:   '<path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>',
  youtube:    '<path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
  tiktok:     '<path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
  linkedin:   '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
  twitter:    '<path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>',
  pinterest:  '<path fill="currentColor" d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12Z"/>',

  /* UI · stroke */
  'arrow-right': '<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></g>',
  'arrow-up-right': '<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></g>',
  'phone': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></g>',
  'mail': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></g>',
  'map-pin': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></g>',
  'clock': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></g>',
  'check': '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></g>',
  'menu': '<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></g>',
  'close': '<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></g>',
  'send': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></g>',
  'play': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></g>',
  'calendar': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></g>',
  'globe': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></g>',
  'message': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></g>',
  'users': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></g>',
  'package': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></g>',
  'shield': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></g>',
  'truck': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></g>',
  'building': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="8" y1="6" x2="8" y2="6.01"/><line x1="12" y1="6" x2="12" y2="6.01"/><line x1="16" y1="6" x2="16" y2="6.01"/></g>',
  'layers': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></g>',
  'zap': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></g>',
  'target': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></g>',
  'ruler': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 8.7 15.3 2.7a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0l11.2-11.2a1 1 0 0 0 0-1.4z"/><line x1="7.5" y1="10.5" x2="13.5" y2="16.5"/><line x1="10.5" y1="7.5" x2="16.5" y2="13.5"/></g>',
  'home': '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></g>'
};

function icon(name, cls) {
  var inner = ICONS[name] || ICONS['package'];
  var svg = '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</svg>';
  return svg;
}

/* ---------- 工具 ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function waLink(text) {
  return 'https://wa.me/' + VIGO.contact.whatsappNumber + '?text=' + encodeURIComponent(text || '');
}
function contactLines() {
  var c = VIGO.contact;
  return c.phones.join(' / ') + ' · ' + c.email + ' · ' + c.whatsappDisplay;
}

/* ---------- 渲染函数 ---------- */
function renderStats() {
  document.querySelectorAll('[data-render="stats"]').forEach(function (el) {
    el.innerHTML = VIGO.stats.map(function (s) {
      return '<div class="hero__stat"><b>' + esc(s.n) + '</b><span>' + esc(s.l) + '</span></div>';
    }).join('');
  });
}

function renderSocial() {
  document.querySelectorAll('[data-render="social"]').forEach(function (el) {
    el.innerHTML = VIGO.social.map(function (s) {
      return '<a class="social-card card" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        '<span class="brand-ico bg-' + esc(s.icon) + '">' + icon(s.icon) + '</span>' +
        '<span class="meta"><span class="name">' + esc(s.name) +
        '<span class="handle">' + esc(s.handle) + '</span></span>' +
        '<span class="note">' + esc(s.note) + '</span></span>' +
        '<span class="arrow">' + icon('arrow-up-right') + '</span></a>';
    }).join('');
  });
}

function renderFooterSocial() {
  document.querySelectorAll('[data-render="footer-social"]').forEach(function (el) {
    el.innerHTML = VIGO.social.map(function (s) {
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '">' + icon(s.icon) + '</a>';
    }).join('');
  });
}

function renderLive() {
  document.querySelectorAll('[data-render="live"]').forEach(function (el) {
    el.innerHTML = VIGO.live.map(function (l) {
      return '<a class="card social-card" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        '<span class="brand-ico bg-' + esc(l.icon) + '">' + icon(l.icon) + '</span>' +
        '<span class="meta"><span class="name">' + esc(l.name) + ' <span class="badge badge--check">' + esc(l.tag) + '</span></span>' +
        '<span class="note">' + esc(l.desc) + '</span></span>' +
        '<span class="arrow">' + icon('play') + '</span></a>';
    }).join('');
  });
}

function renderCategories() {
  document.querySelectorAll('[data-render="categories"]').forEach(function (el) {
    el.innerHTML = VIGO.categories.map(function (g) {
      var items = g.items.map(function (it) {
        return '<a class="card cat-card" href="quote.html?category=' + encodeURIComponent(it.name) + '">' +
          '<span class="cat-img"><img src="' + esc(it.img) + '" alt="' + esc(it.name) + '" loading="lazy"></span>' +
          '<h3>' + esc(it.name) + '</h3>' +
          '<p>' + esc(it.desc) + '</p>' +
          '<span class="link">Get a quote ' + icon('arrow-right') + '</span>' +
        '</a>';
      }).join('');
      return '<div class="cat-group"><h3>' + esc(g.cate) + '</h3><div class="grid g4">' + items + '</div></div>';
    }).join('');
  });
}

function renderProjects() {
  document.querySelectorAll('[data-render="projects"]').forEach(function (el) {
    el.innerHTML = VIGO.projects.map(function (p) {
      return '<a class="card project-card" href="quote.html?type=' + encodeURIComponent(p.type) + '">' +
        '<span class="project-img"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<span class="project-type">' + esc(p.type) + '</span></span>' +
        '<span class="project-body"><h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<span class="link">Get a quote ' + icon('arrow-right') + '</span></span>' +
      '</a>';
    }).join('');
  });
}

function renderClients() {
  document.querySelectorAll('[data-render="clients"]').forEach(function (el) {
    el.innerHTML = VIGO.clients.map(function (c) {
      return '<div class="card client-card">' +
        '<span class="client-img"><img src="' + esc(c.img) + '" alt="' + esc(c.name) + '" loading="lazy">' +
        '<span class="client-place">' + esc(c.place) + '</span></span>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<p class="quote">' + esc(c.quote) + '</p>' +
      '</div>';
    }).join('');
  });
}

function renderBuyers() {
  document.querySelectorAll('[data-render="buyers"]').forEach(function (el) {
    el.innerHTML = VIGO.buyers.map(function (b) {
      return '<img src="' + esc(b) + '" alt="International buyers touring the VIGOHOME showroom" loading="lazy">';
    }).join('');
  });
}

function renderTestimonials() {
  document.querySelectorAll('[data-render="testimonials"]').forEach(function (el) {
    el.innerHTML = VIGO.testimonials.map(function (t) {
      return '<div class="card quote-card"><p>' + esc(t.text) + '</p>' +
        '<div class="who">' + esc(t.who) + '</div><div class="where">' + esc(t.where) + '</div></div>';
    }).join('');
  });
}

function renderProjectTypes() {
  document.querySelectorAll('[data-render="project-types"]').forEach(function (el) {
    el.innerHTML = '<option value="">Select project type…</option>' + VIGO.projectTypes.map(function (p) {
      return '<option value="' + esc(p) + '">' + esc(p) + '</option>';
    }).join('');
  });
}

function renderCategoryOptions() {
  document.querySelectorAll('[data-render="category-options"]').forEach(function (el) {
    var opts = ['<option value="">Select category (optional)…</option>'];
    VIGO.categories.forEach(function (g) {
      opts.push('<optgroup label="' + esc(g.cate) + '">');
      g.items.forEach(function (it) {
        opts.push('<option value="' + esc(it.name) + '">' + esc(it.name) + '</option>');
      });
      opts.push('</optgroup>');
    });
    opts.push('<option value="Other">Other / Custom material</option>');
    el.innerHTML = opts.join('');
  });
}

/* 填充联系方式（文本 / href） */
function fillContact() {
  var c = VIGO.contact;
  var map = {
    'phone': c.phones[0],
    'phone2': c.phones[1] || c.phones[0],
    'email': c.email,
    'email-href': 'mailto:' + c.email,
    'whatsapp': c.whatsappDisplay,
    'whatsapp-link': waLink(''),
    'address-hq': c.hq,
    'address-showroom': c.showroom,
    'hours': c.hours,
    'year': String(new Date().getFullYear())
  };
  Object.keys(map).forEach(function (k) {
    document.querySelectorAll('[data-fill="' + k + '"]').forEach(function (el) {
      if (k.indexOf('-href') > -1 || k.indexOf('-link') > -1 || k === 'email-href') {
        el.setAttribute('href', map[k]);
      } else if (k === 'whatsapp-link') {
        el.setAttribute('href', map[k]);
      } else {
        el.textContent = map[k];
      }
    });
  });
}

/* ---------- 询价表单 → WhatsApp + 邮件 ---------- */
function initQuoteForm() {
  var form = document.getElementById('quoteForm');
  if (!form) return;

  // 从 URL 预填品类 / 项目类型
  var qs = new URLSearchParams(window.location.search);
  var cat = qs.get('category');
  if (cat) {
    var sel = form.querySelector('[name="category"]');
    if (sel && Array.prototype.some.call(sel.options, function (o) { return o.value === cat; })) sel.value = cat;
  }
  var typ = qs.get('type');
  if (typ) {
    var tsel = form.querySelector('[name="projectType"]');
    if (tsel && Array.prototype.some.call(tsel.options, function (o) { return o.value === typ; })) tsel.value = typ;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var g = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
    var name = g('name'), email = g('email'), phone = g('phone'), country = g('country'),
        type = g('projectType'), cat_ = g('category'), qty = g('quantity'), budget = g('budget'), msg = g('message');

    if (!name || !email) {
      showResult('Please fill in at least your Name and Email.', false);
      return;
    }

    var lines = [];
    lines.push('*VIGOHOME Quote Request*');
    lines.push('Name: ' + name);
    if (email) lines.push('Email: ' + email);
    if (phone) lines.push('Phone/WhatsApp: ' + phone);
    if (country) lines.push('Country: ' + country);
    if (type) lines.push('Project type: ' + type);
    if (cat_) lines.push('Interested in: ' + cat_);
    if (qty) lines.push('Quantity: ' + qty);
    if (budget) lines.push('Budget: ' + budget);
    if (msg) lines.push('Message: ' + msg);
    var text = lines.join('\n');

    var mailHref = 'mailto:' + VIGO.contact.email + '?subject=' + encodeURIComponent('VIGOHOME Quote Request from ' + name) +
      '&body=' + encodeURIComponent(text);

    var box = document.getElementById('formResult');
    box.className = 'form__result ok';
    box.innerHTML = '<strong>✓ Request ready!</strong> We opened WhatsApp for you to send it. If it didn\'t open, use the buttons below.<br><br>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<a class="btn btn--wa btn--sm" href="' + waLink(text) + '" target="_blank" rel="noopener">' + icon('whatsapp') + 'Send via WhatsApp</a>' +
      '<a class="btn btn--outline btn--sm" href="' + mailHref + '">' + icon('mail') + 'Send via Email</a>' +
      '</div>';

    window.open(waLink(text), '_blank', 'noopener');
  });
}

function showResult(msg, ok) {
  var box = document.getElementById('formResult');
  if (!box) return;
  box.className = 'form__result ' + (ok ? 'ok' : 'err');
  box.textContent = msg;
}

/* 直播预约表单 */
function initNotifyForm() {
  var form = document.getElementById('notifyForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.querySelector('[name="email"]');
    var box = document.getElementById('notifyResult');
    if (!email || !email.value || email.value.indexOf('@') < 0) {
      if (box) { box.className = 'form__result err'; box.textContent = 'Please enter a valid email.'; }
      return;
    }
    var text = '*VIGOHOME Live Alert*\nNotify me of the next live: ' + email.value;
    if (box) {
      box.className = 'form__result ok';
      box.innerHTML = '✓ You\'re on the list. We\'ll email you before the next live. You can also <a href="' + waLink(text) + '" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700">tell our team directly</a>.';
    }
  });
}

/* ---------- 导航 ---------- */
function initNav() {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.innerHTML = icon(open ? 'close' : 'menu');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // 高亮当前页
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page === '') page = 'index.html';
  document.querySelectorAll('.nav-links a[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav').toLowerCase() === page) a.classList.add('active');
  });
}

/* ---------- 启动 ---------- */
document.addEventListener('DOMContentLoaded', function () {
  if (!window.VIGO) return;
  renderStats();
  renderSocial();
  renderFooterSocial();
  renderLive();
  renderCategories();
  renderProjects();
  renderClients();
  renderBuyers();
  renderTestimonials();
  renderProjectTypes();
  renderCategoryOptions();
  fillContact();
  initNav();
  initQuoteForm();
  initNotifyForm();
});
