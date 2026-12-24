'use strict';

// Konfigurasi utama pemesanan WhatsApp (ganti dengan nomor asli Jingga Coffee)
const CONFIG = {
  whatsappNumber: '6281200000000',
  brandName: 'Jingga Coffee',
};

// Data katalog resmi Jingga Coffee (dipisahkan dari HTML agar mudah dikelola)
const CATALOG_DATA = [
  // Kategori KOPI
  {
    id: 'aren',
    name: 'Aren',
    category: 'Kopi',
    price: 15000,
    description: 'Perpaduan espresso, susu segar, dan manis legit gula aren pilihan yang pas untuk menemani aktivitas.',
    ingredients: ['Espresso', 'Susu Segar', 'Gula Aren', 'Es Batu'],
    colors: { top: '#5A331C', mid: '#A86E3E', bottom: '#EED6B8' },
  },
  {
    id: 'cappuccino-ice',
    name: 'Cappuccino Ice',
    category: 'Kopi',
    price: 15000,
    description: 'Racikan kopi klasik dengan karakter rasa espresso yang lebih tegas dan tekstur susu yang seimbang.',
    ingredients: ['Espresso', 'Susu Segar', 'Busa Susu', 'Es Batu'],
    colors: { top: '#4E2A15', mid: '#8F5A36', bottom: '#F2E5D5' },
  },
  {
    id: 'latte',
    name: 'Latte',
    category: 'Kopi',
    price: 15000,
    description: 'Es kopi susu dengan dominasi rasa susu yang lembut dan creamy, nyaman dinikmati kapan saja.',
    ingredients: ['Espresso', 'Susu Segar', 'Es Batu'],
    colors: { top: '#78482A', mid: '#C59A72', bottom: '#F6EDE1' },
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Kopi',
    price: 13000,
    description: 'Kopi hitam dingin yang ringan dan bersih, cocok untuk penikmat rasa kopi murni tanpa tambahan susu.',
    ingredients: ['Espresso', 'Air Mineral', 'Es Batu'],
    colors: { top: '#2E180C', mid: '#4A2815', bottom: '#683C21' },
  },
  {
    id: 'butterscotch',
    name: 'Butterscotch',
    category: 'Kopi',
    price: 18000,
    description: 'Es kopi susu dengan aroma karamel mentega yang hangat, manis, dan kaya rasa.',
    ingredients: ['Espresso', 'Susu Segar', 'Sirup Butterscotch', 'Es Batu'],
    colors: { top: '#5F351A', mid: '#C47B34', bottom: '#F5DFC0' },
  },
  {
    id: 'kolem',
    name: 'Kolem',
    category: 'Kopi',
    price: 15000,
    description: 'Kopi susu dengan sentuhan lemon yang segar, menghadirkan kombinasi pahit kopi dan asam citrus yang unik.',
    ingredients: ['Espresso', 'Susu', 'Perisa Lemon', 'Es Batu'],
    colors: { top: '#4D2B16', mid: '#C69749', bottom: '#F5EAC2' },
  },
  {
    id: 'hazelnut',
    name: 'Hazelnut',
    category: 'Kopi',
    price: 18000,
    description: 'Kombinasi espresso dan susu yang dipadukan dengan aroma kacang hazelnut panggang yang lembut.',
    ingredients: ['Espresso', 'Susu Segar', 'Sirup Hazelnut', 'Es Batu'],
    colors: { top: '#5B341C', mid: '#A57249', bottom: '#EBD9C3' },
  },
  {
    id: 'salted-caramel',
    name: 'Salted Caramel',
    category: 'Kopi',
    price: 18000,
    description: 'Manis karamel yang berpadu dengan sentuhan gurih ringan, memberi dimensi rasa yang seimbang pada kopi susu.',
    ingredients: ['Espresso', 'Susu Segar', 'Saus Salted Caramel', 'Es Batu'],
    colors: { top: '#593118', mid: '#C77A38', bottom: '#F3DEC3' },
  },
  {
    id: 'beryano',
    name: 'Beryano',
    category: 'Kopi',
    price: 15000,
    description: 'Racikan kopi dingin dengan sentuhan rasa buah beri yang menyegarkan dan ringan di tenggorokan.',
    ingredients: ['Espresso', 'Sari Buah Beri', 'Air', 'Es Batu'],
    colors: { top: '#3D1D14', mid: '#7E2B3A', bottom: '#B84A5E' },
  },

  // Kategori NON-KOPI
  {
    id: 'strobery-jump',
    name: 'Strobery Jump',
    category: 'Non-Kopi',
    price: 18000,
    description: 'Minuman non-kopi rasa stroberi yang manis, segar, dan penuh energi untuk menemani hari yang cerah.',
    ingredients: ['Perisa Stroberi', 'Susu / Soda Segar', 'Es Batu'],
    colors: { top: '#D9435A', mid: '#F07C8D', bottom: '#FCE2E6' },
  },
  {
    id: 'mixberry',
    name: 'Mixberry',
    category: 'Non-Kopi',
    price: 18000,
    description: 'Perpaduan rasa aneka buah beri dengan keseimbangan manis dan asam yang menyegarkan.',
    ingredients: ['Campuran Sari Beri', 'Susu / Air', 'Es Batu'],
    colors: { top: '#7A2458', mid: '#B44577', bottom: '#F2C6D8' },
  },
  {
    id: 'jingga',
    name: 'Jingga',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Minuman signature non-kopi Jingga dengan karakter citrus yang cerah, segar, dan mudah disukai.',
    ingredients: ['Racikan Signature Jingga', 'Jeruk Segar', 'Es Batu'],
    colors: { top: '#FC6801', mid: '#FF9240', bottom: '#FFE3C6' },
  },
  {
    id: 'taro',
    name: 'Taro',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Minuman susu rasa talas ungu dengan tekstur lembut dan rasa manis yang ringan.',
    ingredients: ['Bubuk Taro', 'Susu Segar', 'Es Batu'],
    colors: { top: '#835FA8', mid: '#AD8EC9', bottom: '#EFE6F7' },
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Perpaduan rasa cokelat lembut khas red velvet dan susu dingin yang creamy.',
    ingredients: ['Bubuk Red Velvet', 'Susu Segar', 'Es Batu'],
    colors: { top: '#9E2A3B', mid: '#C85666', bottom: '#F7E0E3' },
  },
  {
    id: 'matcha-ori',
    name: 'Matcha Ori',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Racikan teh hijau matcha dengan aroma khas dan rasa susu yang seimbang.',
    ingredients: ['Bubuk Matcha', 'Susu Segar', 'Es Batu'],
    colors: { top: '#3D6B44', mid: '#6E9B6E', bottom: '#E5EFE2' },
  },
  {
    id: 'cokelat',
    name: 'Cokelat',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Minuman cokelat dingin klasik dengan rasa pekat dan tekstur lembut yang disukai semua kalangan.',
    ingredients: ['Cokelat Bubuk', 'Susu Segar', 'Es Batu'],
    colors: { top: '#472617', mid: '#78462E', bottom: '#DECBBF' },
  },
  {
    id: 'yamon',
    name: 'Yamon',
    category: 'Non-Kopi',
    price: 18000,
    description: 'Minuman non-kopi dengan perpaduan rasa asam manis yang menyegarkan untuk cuaca panas.',
    ingredients: ['Racikan Yamon', 'Perisa Lemon', 'Es Batu'],
    colors: { top: '#D99B26', mid: '#F2C55C', bottom: '#FDF3D2' },
  },
  {
    id: 'beriya',
    name: 'Beriya',
    category: 'Non-Kopi',
    price: 18000,
    description: 'Racikan segar berbasis buah beri tanpa kopi dengan sensasi ringan dan menyegarkan.',
    ingredients: ['Sari Buah Beri', 'Air / Soda Segar', 'Es Batu'],
    colors: { top: '#B53352', mid: '#DE637F', bottom: '#FADAE2' },
  },
  {
    id: 'matcha-caramel',
    name: 'Matcha Caramel',
    category: 'Non-Kopi',
    price: 15000,
    description: 'Teh hijau matcha yang berpadu dengan manis karamel lembut, memberi sentuhan hangat di setiap tegukan.',
    ingredients: ['Bubuk Matcha', 'Susu Segar', 'Saus Karamel', 'Es Batu'],
    colors: { top: '#3D6B44', mid: '#B77E43', bottom: '#F2E5CF' },
  },
];

const formatRupiah = (amount) =>
  `Rp${Number(amount).toLocaleString('id-ID')}`;

const buildWhatsAppUrl = (message) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

const getProductImage = (product) => {
  const map = {
    aren: 'assets/drink-kopi-susu.png',
    'cappuccino-ice': 'assets/drink-cappuccino.png',
    latte: 'assets/hero-cup.png',
    americano: 'assets/drink-americano.png',
    butterscotch: 'assets/drink-kopi-susu.png',
    kolem: 'assets/drink-citrus.png',
    hazelnut: 'assets/drink-kopi-susu.png',
    'salted-caramel': 'assets/drink-kopi-susu.png',
    beryano: 'assets/drink-berry.png',
    'strobery-jump': 'assets/drink-berry.png',
    mixberry: 'assets/drink-berry.png',
    jingga: 'assets/drink-citrus.png',
    taro: 'assets/drink-taro.png',
    'red-velvet': 'assets/drink-red-velvet.png',
    'matcha-ori': 'assets/drink-matcha.png',
    cokelat: 'assets/drink-chocolate.png',
    yamon: 'assets/drink-citrus.png',
    beriya: 'assets/drink-berry.png',
    'matcha-caramel': 'assets/drink-matcha.png',
  };
  return map[product.id] || 'assets/drink-kopi-susu.png';
};

const createCupVisual = (product, isModal = false) => {
  const src = getProductImage(product);
  const loadingAttr = isModal ? '' : 'loading="lazy"';
  return `
    <img
      src="${src}"
      alt="${product.name}"
      class="drink-mini-cup"
      width="240"
      height="260"
      ${loadingAttr}
    >
  `;
};

const initApp = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  // Sinkronisasi link WhatsApp statis ke CONFIG
  const staticWaLinks = [
    { id: 'hero-wa-btn', text: `Halo ${CONFIG.brandName}, saya ingin memesan minuman. Menu apa saja yang tersedia hari ini?` },
    { id: 'mobile-wa-btn', text: `Halo ${CONFIG.brandName}, saya ingin memesan minuman.` },
    { id: 'contact-wa-btn', text: `Halo ${CONFIG.brandName}, saya ingin tanya menu yang tersedia hari ini.` },
  ];
  staticWaLinks.forEach(({ id, text }) => {
    const el = document.getElementById(id);
    if (el) el.href = buildWhatsAppUrl(text);
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 1. Render Katalog lebih dulu agar selalu tampil meski library animasi gagal dimuat
  const catalogGrid = document.getElementById('catalog-grid');
  const catalogStatus = document.getElementById('catalog-status');
  const resetFilterBtn = document.getElementById('reset-filter-btn');
  const filterBtns = document.querySelectorAll('.filter-btn');

  const allCountEl = document.querySelector('[data-count="all"]');
  const kopiCountEl = document.querySelector('[data-count="Kopi"]');
  const nonKopiCountEl = document.querySelector('[data-count="Non-Kopi"]');
  if (allCountEl) allCountEl.textContent = String(CATALOG_DATA.length);
  if (kopiCountEl) kopiCountEl.textContent = String(CATALOG_DATA.filter((i) => i.category === 'Kopi').length);
  if (nonKopiCountEl) nonKopiCountEl.textContent = String(CATALOG_DATA.filter((i) => i.category === 'Non-Kopi').length);

  const animateCardsEntrance = () => {
    if (!hasGsap || prefersReducedMotion) return;
    try {
      window.gsap.fromTo(
        '.product-card',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.035, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    } catch (_) {}
  };

  const renderCatalog = (category, shouldAnimate = false) => {
    if (!catalogGrid) return;

    const items = category === 'all'
      ? CATALOG_DATA
      : CATALOG_DATA.filter((item) => item.category === category);

    if (items.length === 0) {
      catalogGrid.innerHTML = '';
      if (catalogStatus) catalogStatus.hidden = false;
      return;
    }

    if (catalogStatus) catalogStatus.hidden = true;

    catalogGrid.innerHTML = items
      .map((item, idx) => {
        const number = String(idx + 1).padStart(2, '0');
        return `
          <button
            type="button"
            class="product-card"
            data-product-id="${item.id}"
            aria-label="Lihat detail ${item.name}, kategori ${item.category}, harga ${formatRupiah(item.price)}"
          >
            <span class="product-card__top">
              <span class="product-card__index">${number}</span>
              <span class="product-card__category">${item.category}</span>
            </span>
            <span class="product-card__visual">
              ${createCupVisual(item, false)}
            </span>
            <span class="product-card__info">
              <span class="product-card__name">${item.name}</span>
              <span class="product-card__footer">
                <span class="product-card__price">${formatRupiah(item.price)}</span>
                <span class="product-card__cue">Detail</span>
              </span>
            </span>
          </button>
        `;
      })
      .join('');

    if (shouldAnimate) {
      animateCardsEntrance();
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderCatalog(selected, true);
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn) allBtn.click();
    });
  }

  renderCatalog('all', false);

  // 2. Lenis Smooth Scroll + GSAP ScrollTrigger Sync
  let lenis = null;
  try {
    if (hasGsap && hasScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    if (hasLenis && !prefersReducedMotion) {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      if (hasGsap && hasScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }
  } catch (_) {
    lenis = null;
  }

  // Smooth anchor scrolling via Lenis when available
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      if (lenis) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -20 });
      }
    });
  });

  // 2. Floating Pill Navbar & Mobile Drawer
  const header = document.getElementById('top');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.pill-nav__link');
  const mobileLinks = document.querySelectorAll('.mobile-drawer__link');

  const setDrawerOpen = (isOpen) => {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileDrawer.hidden = !isOpen;
  };

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  const sectionIds = ['home', 'menu', 'about', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === activeId);
          });
          mobileLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.mobileNav === activeId);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  const handleScrollHeader = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 32);
    }
  };
  window.addEventListener('scroll', handleScrollHeader, { passive: true });
  handleScrollHeader();

  // 3. GSAP Hero Entrance + ScrollTrigger Choreography
  const cupScene = document.getElementById('cup-scene');

  if (hasGsap && !prefersReducedMotion) {
    const gsap = window.gsap;

    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.hero__kicker', { y: 18, opacity: 0, duration: 0.55 })
      .from('.hero__giant-word span', { y: 48, opacity: 0, stagger: 0.045, duration: 0.7 }, '-=0.35')
      .from('#cup-scene', { y: 40, scale: 0.9, opacity: 0, duration: 0.85 }, '-=0.55')
      .from('.hero__glass-pill', { y: 18, opacity: 0, duration: 0.55 }, '-=0.45')
      .from('.hero__copy, .hero__meta-right', { y: 22, opacity: 0, stagger: 0.1, duration: 0.6 }, '-=0.4');

    if (hasScrollTrigger) {
      gsap.to('.hero__giant-word', {
        yPercent: -24,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('#cup-scene', {
        y: -55,
        rotation: -3,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.from('.story-band__inner > *', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-band',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.about__intro, .pillar', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.contact__card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact',
          start: 'top 82%',
          once: true,
        },
      });
    }
  }

  // Hero Mouse Parallax (desktop)
  if (cupScene && !prefersReducedMotion) {
    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;
    let rafId = null;

    const updateParallax = () => {
      currentMx += (targetMx - currentMx) * 0.12;
      currentMy += (targetMy - currentMy) * 0.12;
      cupScene.style.setProperty('--mx', currentMx.toFixed(3));
      cupScene.style.setProperty('--my', currentMy.toFixed(3));

      if (Math.abs(targetMx - currentMx) > 0.002 || Math.abs(targetMy - currentMy) > 0.002) {
        rafId = requestAnimationFrame(updateParallax);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
        if (!rafId) rafId = requestAnimationFrame(updateParallax);
      },
      { passive: true }
    );
  }

  // 4. ScrollTrigger untuk kartu katalog (jika GSAP tersedia)

  if (hasGsap && hasScrollTrigger && !prefersReducedMotion) {
    window.gsap.from('.product-card', {
      y: 32,
      opacity: 0,
      stagger: 0.04,
      duration: 0.55,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '#catalog-grid',
        start: 'top 84%',
        once: true,
      },
    });
  }

  // 5. Product Detail Modal + FLIP Expansion
  const modal = document.getElementById('product-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalDialog = document.getElementById('modal-dialog');
  const modalClose = document.getElementById('modal-close');
  const modalVisual = document.getElementById('modal-visual');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalIngredients = document.getElementById('modal-ingredients');
  const modalWaBtn = document.getElementById('modal-wa-btn');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const qtyVal = document.getElementById('qty-val');

  let activeProduct = null;
  let activeTrigger = null;
  let activeQty = 1;
  let isAnimating = false;

  const updateModalOrderLink = () => {
    if (!activeProduct || !modalWaBtn || !qtyVal) return;
    qtyVal.textContent = String(activeQty);
    if (qtyMinus) qtyMinus.disabled = activeQty <= 1;
    if (qtyPlus) qtyPlus.disabled = activeQty >= 20;

    const total = activeProduct.price * activeQty;
    const msg =
      `Halo ${CONFIG.brandName}, saya ingin memesan:\n` +
      `- Menu: ${activeProduct.name} (${activeProduct.category})\n` +
      `- Jumlah: ${activeQty} gelas\n` +
      `- Harga satuan: ${formatRupiah(activeProduct.price)}\n` +
      `- Estimasi total: ${formatRupiah(total)}\n\n` +
      `Apakah menu ini tersedia sekarang?`;
    modalWaBtn.href = buildWhatsAppUrl(msg);
  };

  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      if (activeQty > 1) {
        activeQty -= 1;
        updateModalOrderLink();
      }
    });
  }

  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      if (activeQty < 20) {
        activeQty += 1;
        updateModalOrderLink();
      }
    });
  }

  const openProductModal = (product, triggerEl) => {
    if (!modal || !modalDialog || isAnimating) return;
    isAnimating = true;
    activeProduct = product;
    activeTrigger = triggerEl;
    activeQty = 1;

    if (modalVisual) modalVisual.innerHTML = createCupVisual(product, true);
    if (modalCategory) modalCategory.textContent = product.category;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = formatRupiah(product.price);
    if (modalDesc) modalDesc.textContent = product.description;
    if (modalIngredients) {
      modalIngredients.innerHTML = product.ingredients.map((ing) => `<li>${ing}</li>`).join('');
    }
    updateModalOrderLink();

    const firstRect = triggerEl.getBoundingClientRect();

    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (lenis) lenis.stop();

    const lastRect = modalDialog.getBoundingClientRect();

    if (prefersReducedMotion) {
      modal.classList.add('is-open');
      modalDialog.focus();
      isAnimating = false;
      return;
    }

    const dx = firstRect.left + firstRect.width / 2 - (lastRect.left + lastRect.width / 2);
    const dy = firstRect.top + firstRect.height / 2 - (lastRect.top + lastRect.height / 2);
    const sx = Math.max(0.25, firstRect.width / lastRect.width);
    const sy = Math.max(0.25, firstRect.height / lastRect.height);

    modal.classList.add('is-open');

    if (hasGsap) {
      window.gsap.fromTo(
        modalDialog,
        { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.45 },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            modalDialog.focus();
            isAnimating = false;
          },
        }
      );
    } else {
      modalDialog.focus();
      isAnimating = false;
    }
  };

  const closeProductModal = () => {
    if (!modal || !modalDialog || modal.hidden || isAnimating) return;
    isAnimating = true;

    const finishClose = () => {
      modal.hidden = true;
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      if (lenis) lenis.start();
      isAnimating = false;
      if (activeTrigger && document.contains(activeTrigger)) {
        activeTrigger.focus();
      }
      activeProduct = null;
      activeTrigger = null;
    };

    if (prefersReducedMotion || !activeTrigger || !document.contains(activeTrigger) || !hasGsap) {
      finishClose();
      return;
    }

    const targetRect = activeTrigger.getBoundingClientRect();
    const currentRect = modalDialog.getBoundingClientRect();
    const dx = targetRect.left + targetRect.width / 2 - (currentRect.left + currentRect.width / 2);
    const dy = targetRect.top + targetRect.height / 2 - (currentRect.top + currentRect.height / 2);
    const sx = Math.max(0.25, targetRect.width / currentRect.width);
    const sy = Math.max(0.25, targetRect.height / currentRect.height);

    modal.classList.remove('is-open');
    window.gsap.to(modalDialog, {
      x: dx,
      y: dy,
      scaleX: sx,
      scaleY: sy,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      clearProps: 'transform,opacity',
      onComplete: finishClose,
    });
  };

  if (catalogGrid) {
    catalogGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if (!card) return;
      const product = CATALOG_DATA.find((item) => item.id === card.dataset.productId);
      if (product) openProductModal(product, card);
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeProductModal();
      } else if (navToggle && navToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        navToggle.focus();
      }
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
