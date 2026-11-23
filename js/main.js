/**
 * مشروع باكية | Pakya - منظومة المواقف الذكية لمحافظة الإسكندرية
 * المشغل البرمجي المشترك للموقع v1.0.0
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarScroll();
  initReadingProgress();
  initNavActivePill();
  initMobileDrawer();
  initPrintButton();
  init3DLogoTilt();
  renderSvgLogos();
});

/* ==========================================================================
   1. إدارة الوضع الفاتح والداكن (Dual-Theme Engine)
   ========================================================================== */
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  const storedTheme = localStorage.getItem('pakya-theme');
  
  // الوضع الافتراضي هو الداكن التقني (dark)، إلا إذا كان المستخدم اختار الفاتح
  if (storedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    updateThemeIcons('light');
  } else {
    document.documentElement.removeAttribute('data-theme');
    updateThemeIcons('dark');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('pakya-theme', 'dark');
        updateThemeIcons('dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('pakya-theme', 'light');
        updateThemeIcons('light');
      }
      // Re-render chart if charts exist on page
      if (window.onPakyaThemeChange) {
        window.onPakyaThemeChange();
      }
    });
  });
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('.theme-icon');
  icons.forEach(icon => {
    if (theme === 'light') {
      // إيقونة القمر للعودة للداكن
      icon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      icon.setAttribute('title', 'التبديل إلى الوضع الداكن التقني');
    } else {
      // إيقونة الشمس للذهاب للفاتح
      icon.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      icon.setAttribute('title', 'التبديل إلى الوضع الفاتح الرسمي');
    }
  });
}

/* ==========================================================================
   2. شريط التنقل والتمرير (Navbar Scroll & Reading Progress)
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initReadingProgress() {
  const progressBar = document.querySelector('.reading-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  }, { passive: true });
}

/* ==========================================================================
   3. المؤشر النشط المنزلق (Sliding Active Pill)
   ========================================================================== */
function initNavActivePill() {
  const navLinksContainer = document.querySelector('.nav-links');
  const pill = document.querySelector('.nav-active-pill');
  if (!navLinksContainer || !pill) return;

  const activeLink = navLinksContainer.querySelector('.nav-link.active');
  const links = navLinksContainer.querySelectorAll('.nav-link');

  function movePillTo(element) {
    if (!element) {
      pill.style.opacity = '0';
      return;
    }
    const containerRect = navLinksContainer.getBoundingClientRect();
    const elemRect = element.getBoundingClientRect();

    // RTL positioning: calculate offset from right
    const offsetRight = containerRect.right - elemRect.right;
    pill.style.width = `${elemRect.width}px`;
    pill.style.transform = `translateX(-${offsetRight}px)`;
    pill.style.opacity = '1';
  }

  // Initial positioning
  if (activeLink) {
    setTimeout(() => movePillTo(activeLink), 100);
  } else {
    pill.style.opacity = '0';
  }

  // Hover animations
  links.forEach(link => {
    link.addEventListener('mouseenter', () => movePillTo(link));
  });

  navLinksContainer.addEventListener('mouseleave', () => {
    if (activeLink) {
      movePillTo(activeLink);
    } else {
      pill.style.opacity = '0';
    }
  });

  window.addEventListener('resize', () => {
    if (activeLink) movePillTo(activeLink);
  });
}

/* ==========================================================================
   4. القائمة الجانبية للموبايل (Mobile Drawer)
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.btn-mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer-overlay');
  const closeBtn = document.querySelector('.btn-drawer-close');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   5. زر الطباعة والحفظ كـ PDF
   ========================================================================== */
function initPrintButton() {
  const printBtns = document.querySelectorAll('.btn-print');
  printBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });
}

/* ==========================================================================
   6. التفاعل ثلاثي الأبعاد مع الشعار (3D Logo Tilt Interaction)
   ========================================================================== */
function init3DLogoTilt() {
  const scenes = document.querySelectorAll('.pakya-3d-scene');

  scenes.forEach(scene => {
    const logo = scene.querySelector('.pakya-3d-logo');
    if (!logo) return;

    scene.addEventListener('mousemove', (e) => {
      logo.classList.remove('auto-float');
      const rect = scene.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const rotateY = (x / (rect.width / 2)) * 25; // max 25 deg
      const rotateX = -(y / (rect.height / 2)) * 25;

      logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.06, 1.06, 1.06)`;
    });

    scene.addEventListener('mouseleave', () => {
      logo.style.transform = '';
      logo.classList.add('auto-float');
    });
  });
}

/* ==========================================================================
   7. توليد SVG الـ 3D لشعار [ P ] متعدد الطبقات
   ========================================================================== */
function renderSvgLogos() {
  const logoHolders = document.querySelectorAll('.pakya-p-svg-container');

  const svgMarkup = `
    <svg class="p-svg" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00E599" />
          <stop offset="100%" stop-color="#38BDF8" />
        </linearGradient>
        <linearGradient id="pMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#D97706" />
          <stop offset="50%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#0D9488" />
        </linearGradient>
        <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <!-- Geometric Parking Bay Slot Indicator Line -->
      <path class="p-beam" d="M20 10 L80 10" stroke-dasharray="4 4" />
      <!-- Central Geometric P Shape -->
      <path class="p-outline" d="M 28 20 L 62 20 C 78 20 86 32 86 46 C 86 60 78 72 62 72 L 48 72 L 48 102 L 28 102 Z" />
      <path class="p-fill" d="M 46 36 L 60 36 C 68 36 72 41 72 46 C 72 52 68 57 60 57 L 46 57 Z" opacity="0.9" />
      <!-- Base Slot Anchor -->
      <path class="p-beam" d="M20 110 L80 110" stroke-dasharray="4 4" />
    </svg>
  `;

  logoHolders.forEach(holder => {
    holder.innerHTML = svgMarkup;
  });
}
