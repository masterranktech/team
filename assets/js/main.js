/* ==========================================================================
   اسکریپت اصلی وب‌سایت تیم
   بدون نیاز به کتابخانه یا CDN خارجی
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initIcons();
  initMobileMenu();
  initScrollEffects();
  initRevealAnimations();
  initCardInteractions();
  initPortfolioManager();
  initCopyButtons();
  initPlaceholderLinks();
});

/**
 * فعال‌سازی آیکون‌های Lucide
 * ابتدا فایل محلی assets/js/lucide.min.js اجرا می‌شود.
 * سپس هر آیکونی که در نسخه محلی lucide وجود نداشته باشد (مثل آیکون‌های برند مانند instagram)
 * یا اگر فایل lucide بارگذاری نشده باشد، به صورت خودکار با SVG داخلی جایگزین می‌شود.
 */
function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  var remaining = document.querySelectorAll('i[data-lucide]');
  if (!remaining.length) return;

  var fallbackIcons = {
    'code-2': '<polyline points="18 16 22 12 18 8"></polyline><polyline points="6 8 2 12 6 16"></polyline><line x1="14.5" y1="4" x2="9.5" y2="20"></line>',
    'menu': '<line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>',
    'arrow-down-left': '<path d="M17 7 7 17"></path><path d="M17 17H7V7"></path>',
    'arrow-up': '<path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path>',
    'sparkles': '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"></path>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path>',
    'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>',
    'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
    'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>',
    'user-round': '<circle cx="12" cy="8" r="5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path>',
    'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>',
    'cpu': '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path>',
    'smartphone': '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line>',
    'gauge': '<path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path>',
    'life-buoy': '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"></line><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"></line><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"></line><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"></line>',
    'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>',
    'external-link': '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
    'send': '<path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>',
    'instagram': '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>',
    'plus': '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'
  };

  remaining.forEach(function (el) {
    var name = el.getAttribute('data-lucide');
    var paths = fallbackIcons[name];
    if (!paths) return;

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    el.replaceWith(svg);
  });
}

/**
 * منوی موبایل جزیره‌ای
 */
function initMobileMenu() {
  var toggleBtn = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', function () {
    var isOpen = drawer.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * افکت‌های پویا هنگام اسکرول:
 * ۱) نوار پیشرفت بالای صفحه
 * ۲) حرکت پارالاکس گوی‌های نوری پس‌زمینه و بخش هیرو
 * ۳) اسلایدر متحرک لینک فعال در جزیره ناوبری
 */
function initScrollEffects() {
  var progressBar = document.getElementById('scrollProgress');
  var header = document.getElementById('headerIslands');
  var heroContent = document.getElementById('heroContent');
  var orb1 = document.getElementById('orb1');
  var orb2 = document.getElementById('orb2');
  var orb3 = document.getElementById('orb3');

  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#islandNav .nav-link'));
  var indicator = document.getElementById('navPillIndicator');

  function moveIndicator(activeLink) {
    if (!indicator || !activeLink) return;
    var parentRect = activeLink.parentElement.getBoundingClientRect();
    var linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;
    indicator.style.left = (linkRect.left - parentRect.left) + 'px';
    indicator.style.width = linkRect.width + 'px';
    indicator.style.opacity = '1';
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = pct + '%';
      }

      if (header) {
        header.classList.toggle('scrolled', y > 30);
      }

      // پارالاکس نرم گوی‌های نوری
      if (orb1) orb1.style.transform = 'translate3d(0, ' + (y * 0.14) + 'px, 0)';
      if (orb2) orb2.style.transform = 'translate3d(0, ' + (y * -0.1) + 'px, 0)';
      if (orb3) orb3.style.transform = 'translate3d(0, ' + (y * 0.08) + 'px, 0)';

      // افکت عمق نرم برای هیرو هنگام خروج به بالا
      if (heroContent && y < 650) {
        var fade = Math.max(0.25, 1 - y / 580);
        heroContent.style.transform = 'translate3d(0, ' + (y * 0.12) + 'px, 0)';
        heroContent.style.opacity = String(fade);
      }

      // تشخیص بخش فعال برای جزیره ناوبری
      var scrollPos = y + 190;
      var currentId = '';
      sections.forEach(function (sec) {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          currentId = sec.getAttribute('id');
        }
      });

      var matchedLink = null;
      navLinks.forEach(function (link) {
        var isActive = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('active', isActive);
        if (isActive) matchedLink = link;
      });

      if (matchedLink) {
        moveIndicator(matchedLink);
      } else if (indicator) {
        indicator.style.opacity = '0';
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    var active = document.querySelector('#islandNav .nav-link.active');
    if (active) moveIndicator(active);
  });

  onScroll();
}

/**
 * ظاهرشدن پله‌ای و سینمایی کارت‌ها هنگام اسکرول
 */
function initRevealAnimations() {
  var elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  elements.forEach(function (el) { observer.observe(el); });
}

/**
 * افکت نور دنبال‌کننده موس + کج‌شدن سه‌بعدی ظریف روی کارت‌های شیشه‌ای
 */
function initCardInteractions() {
  var cards = document.querySelectorAll('.glass-interactive');
  var isTouch = window.matchMedia('(hover: none)').matches;

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');

      if (!isTouch) {
        var rx = ((y / rect.height) - 0.5) * -6;
        var ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-4px)';
      }
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
}

/**
 * مدیریت مقیاس‌پذیر نمونه‌کارها (آماده برای ۲۰ نمونه‌کار و بیشتر)
 * - فیلتر دسته‌بندی خودکار
 * - نمایش ۶ کارت اول و دکمه «نمایش بیشتر» به محض زیادشدن تعداد کارت‌ها
 */
function initPortfolioManager() {
  var grid = document.getElementById('portfolioGrid');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var loadMoreBtn = document.getElementById('portfolioMoreBtn');
  var loadMoreWrap = document.getElementById('portfolioMoreWrap');
  var emptyState = document.getElementById('portfolioEmpty');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.project-card'));
  var PAGE_SIZE = 6;
  var currentFilter = 'all';
  var visibleLimit = PAGE_SIZE;

  function render() {
    var matched = cards.filter(function (card) {
      var cat = card.getAttribute('data-category') || 'other';
      return currentFilter === 'all' || cat === currentFilter;
    });

    cards.forEach(function (card) {
      card.classList.add('is-hidden');
    });

    matched.forEach(function (card, index) {
      if (index < visibleLimit) {
        card.classList.remove('is-hidden');
      }
    });

    // اگر فقط ۱ کارت قابل مشاهده باشد، در مرکز چیده می‌شود
    grid.classList.toggle('single-item', matched.length === 1);

    if (emptyState) {
      emptyState.style.display = matched.length === 0 ? 'block' : 'none';
    }

    if (loadMoreWrap && loadMoreBtn) {
      if (matched.length > visibleLimit) {
        loadMoreWrap.style.display = 'block';
        loadMoreBtn.querySelector('span').textContent = 'نمایش نمونه‌کارهای بیشتر (' + (matched.length - visibleLimit) + ' مورد دیگر)';
      } else {
        loadMoreWrap.style.display = 'none';
      }
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter') || 'all';
      visibleLimit = PAGE_SIZE;
      render();
    });
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      visibleLimit += PAGE_SIZE;
      render();
    });
  }

  render();
}

/**
 * دکمه کپی آیدی و شماره تماس
 */
function initCopyButtons() {
  var buttons = document.querySelectorAll('.copy-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (!value) return;

      copyText(value).then(function () {
        showToast('کپی شد: ' + value);
      });
    });
  });
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(function () {
      fallbackCopy(text);
    });
  }
  fallbackCopy(text);
  return Promise.resolve();
}

function fallbackCopy(text) {
  var textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } catch (e) {
    // نادیده گرفتن خطا در محیط‌های محدود
  }
  document.body.removeChild(textarea);
}

/**
 * جلوگیری از باز شدن لینک‌های نمونه قبل از جایگذاری آدرس واقعی
 */
function initPlaceholderLinks() {
  document.querySelectorAll('a[data-placeholder="true"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href') || '';
      if (
        href.indexOf('USERNAME_') !== -1 ||
        href.indexOf('09XXXXXXXXX') !== -1 ||
        href.indexOf('YOUR_PROJECT_URL') !== -1
      ) {
        e.preventDefault();
        showToast('این لینک نمونه است؛ آدرس واقعی خودتان را در index.html جایگزین کنید.');
      }
    });
  });
}

var toastTimer = null;
function showToast(message) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2600);
}