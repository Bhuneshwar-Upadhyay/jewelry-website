/* ===== AURUM — Main Script ===== */

// ===== DATA =====
const products = [
  { id:1, name:'Eternal Radiance Ring', price:4850, category:'rings', material:'diamond', rating:5, image:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', badge:'Bestseller' },
  { id:2, name:'Golden Embrace Necklace', price:3200, category:'necklaces', material:'gold', rating:5, image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', badge:'New' },
  { id:3, name:'Celestial Drop Earrings', price:2100, category:'earrings', material:'diamond', rating:4, image:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', badge:'' },
  { id:4, name:'Serpentine Bangle', price:1850, category:'bracelets', material:'gold', rating:5, image:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', badge:'' },
  { id:5, name:'Moonlit Pearl Ring', price:1600, category:'rings', material:'silver', rating:4, image:'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80', badge:'' },
  { id:6, name:'Aurora Diamond Pendant', price:5800, category:'necklaces', material:'diamond', rating:5, image:'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&q=80', badge:'Exclusive' },
  { id:7, name:'Infinity Platinum Band', price:3400, category:'rings', material:'platinum', rating:5, image:'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80', badge:'' },
  { id:8, name:'Sapphire Cascade Earrings', price:4200, category:'earrings', material:'platinum', rating:4, image:'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=600&q=80', badge:'New' },
  { id:9, name:'Royal Heritage Bracelet', price:7200, category:'bracelets', material:'diamond', rating:5, image:'https://images.unsplash.com/photo-1515562141589-67f0d932b7f6?w=600&q=80', badge:'Luxury' },
  { id:10, name:'Whisper Gold Chain', price:1200, category:'necklaces', material:'gold', rating:4, image:'https://images.unsplash.com/photo-1600721391776-b5cd0e0048f5?w=600&q=80', badge:'' },
  { id:11, name:'Diamond Stud Classics', price:2800, category:'earrings', material:'diamond', rating:5, image:'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80', badge:'Bestseller' },
  { id:12, name:'Velvet Rose Ring', price:1950, category:'rings', material:'gold', rating:4, image:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', badge:'' },
];

// ===== CART & WISHLIST (localStorage) =====
let cart = JSON.parse(localStorage.getItem('aurum_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('aurum_wishlist') || '[]');

function saveCart() { localStorage.setItem('aurum_cart', JSON.stringify(cart)); updateCartUI(); }
function saveWishlist() { localStorage.setItem('aurum_wishlist', JSON.stringify(wishlist)); }

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) { existing.qty++; } else { cart.push({ ...product, qty: 1 }); }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
  }
  saveCart();
}

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) wishlist.splice(idx, 1);
  else wishlist.push(id);
  saveWishlist();
  const wc = document.getElementById('wishlistCount');
  if (wc) { wc.textContent = wishlist.length; wc.classList.toggle('hidden', wishlist.length === 0); }
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!countEl) return;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = count;
  countEl.classList.toggle('hidden', count === 0);

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="text-center opacity-40 py-12">Your bag is empty</p>';
    footerEl.classList.add('hidden');
  } else {
    footerEl.classList.remove('hidden');
    totalEl.textContent = '$' + total.toLocaleString();
    itemsEl.innerHTML = cart.map(i => `
      <div class="flex gap-4 mb-6 pb-6 border-b border-gold-500/10">
        <img src="${i.image}" alt="${i.name}" class="w-20 h-20 object-cover shrink-0">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium truncate">${i.name}</p>
          <p class="text-sm text-gold-500 mt-1">$${i.price.toLocaleString()}</p>
          <div class="flex items-center gap-3 mt-2">
            <button onclick="updateCartQty(${i.id},-1)" class="w-7 h-7 border border-gold-500/20 flex items-center justify-center text-xs hover:border-gold-500 transition">−</button>
            <span class="text-sm">${i.qty}</span>
            <button onclick="updateCartQty(${i.id},1)" class="w-7 h-7 border border-gold-500/20 flex items-center justify-center text-xs hover:border-gold-500 transition">+</button>
          </div>
        </div>
        <button onclick="removeFromCart(${i.id})" class="text-xs opacity-40 hover:opacity-100 transition self-start">✕</button>
      </div>
    `).join('');
  }
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  if (!t || !m) return;
  m.textContent = msg;
  t.style.opacity = '1';
  t.style.pointerEvents = 'auto';
  t.style.transform = 'translate(-50%, 0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.pointerEvents = 'none';
    t.style.transform = 'translate(-50%, 10px)';
  }, 2500);
}

// ===== THEME =====
function initTheme() {
  const saved = localStorage.getItem('aurum_theme');
  const isDark = saved === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  updateThemeIcons(isDark);
}

function updateThemeIcons(isDark) {
  const sun = document.getElementById('sunIcon');
  const moon = document.getElementById('moonIcon');
  if (sun && moon) {
    sun.classList.toggle('hidden', !isDark);
    moon.classList.toggle('hidden', isDark);
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('aurum_theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartUI();

  // Wishlist count
  const wc = document.getElementById('wishlistCount');
  if (wc && wishlist.length > 0) { wc.textContent = wishlist.length; wc.classList.remove('hidden'); }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Mobile menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      document.querySelector('nav').classList.toggle('menu-open');
    });
  }

  // Cart drawer
  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const closeCart = document.getElementById('closeCart');
  function openCart() {
    cartDrawer.style.transform = 'translateX(0)';
    cartOverlay.style.opacity = '1';
    cartOverlay.style.pointerEvents = 'auto';
  }
  function closeCartFn() {
    cartDrawer.style.transform = 'translateX(100%)';
    cartOverlay.style.opacity = '0';
    cartOverlay.style.pointerEvents = 'none';
  }
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCart) closeCart.addEventListener('click', closeCartFn);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartFn);

  // Back to top
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) { btt.style.opacity = '1'; btt.style.pointerEvents = 'auto'; }
      else { btt.style.opacity = '0'; btt.style.pointerEvents = 'none'; }
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Navbar scroll
  const nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('navbar-scrolled', window.scrollY > 50);
    });
  }

  // ===== LOADER (index only) =====
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      gsap.to(loader, { opacity: 0, duration: 0.5, onComplete: () => { loader.style.display = 'none'; } });
    }, 2200);
  }

  // ===== GSAP ANIMATIONS =====
  gsap.registerPlugin(ScrollTrigger);

  // Hero animations (index)
  const heroSub = document.querySelector('.hero-subtitle');
  if (heroSub) {
    const tl = gsap.timeline({ delay: 2.4 });
    tl.from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.hero-title-line', { y: 80, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }, '-=0.4')
      .from('.hero-desc', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .from('.hero-cta', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.hero-circle', { scale: 0, opacity: 0, duration: 1.2, ease: 'power2.out' }, '-=0.8')
      .from('.hero-circle-2', { scale: 0, opacity: 0, duration: 1.2, ease: 'power2.out' }, '-=1');
  }

  // Scroll reveal
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    const delay = parseFloat(getComputedStyle(el).getPropertyValue('--delay')) || 0;
    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      delay: delay,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Parallax on brand story image
  const storyImg = document.querySelector('.scroll-reveal img[alt="Jewelry craftsmanship"]');
  if (storyImg) {
    gsap.to(storyImg, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: { trigger: storyImg, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  }

  // ===== BESTSELLERS (index) =====
  const bestsellersGrid = document.getElementById('bestsellers');
  if (bestsellersGrid) {
    const best = products.filter(p => p.rating === 5).slice(0, 4);
    bestsellersGrid.innerHTML = best.map(p => productCardHTML(p)).join('');
    bestsellersGrid.querySelectorAll('.product-card').forEach((card, i) => {
      gsap.from(card, {
        y: 40, opacity: 0, duration: 0.6, delay: i * 0.1,
        scrollTrigger: { trigger: card, start: 'top 85%' }
      });
    });
  }

  // ===== PRODUCT LISTING PAGE =====
  const productGrid = document.getElementById('productGrid');
  if (productGrid) {
    let minRating = 0;

    function getFilters() {
      const cats = [...document.querySelectorAll('.filter-cat:checked')].map(c => c.value);
      const mats = [...document.querySelectorAll('.filter-mat:checked')].map(c => c.value);
      const maxPrice = parseInt(document.getElementById('priceRange')?.value || 10000);
      const sort = document.getElementById('sortSelect')?.value || 'popular';
      return { cats, mats, maxPrice, minRating, sort };
    }

    function renderProducts() {
      const { cats, mats, maxPrice, minRating: mr, sort } = getFilters();
      let filtered = products.filter(p =>
        cats.includes(p.category) && mats.includes(p.material) && p.price <= maxPrice && p.rating >= mr
      );
      if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (sort === 'latest') filtered.sort((a, b) => b.id - a.id);

      document.getElementById('prodCount').textContent = filtered.length;
      productGrid.innerHTML = filtered.length ? filtered.map(p => productCardHTML(p)).join('') :
        '<p class="col-span-full text-center py-12 opacity-40">No products match your filters</p>';

      // Animate in
      productGrid.querySelectorAll('.product-card').forEach((card, i) => {
        gsap.from(card, { y: 30, opacity: 0, duration: 0.4, delay: i * 0.05 });
      });
    }

    // Filter events
    document.querySelectorAll('.filter-cat, .filter-mat').forEach(cb => cb.addEventListener('change', renderProducts));
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
      priceRange.addEventListener('input', () => {
        document.getElementById('priceVal').textContent = '$' + parseInt(priceRange.value).toLocaleString();
        renderProducts();
      });
    }
    document.getElementById('sortSelect')?.addEventListener('change', renderProducts);

    // Rating filter
    document.querySelectorAll('.rating-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        minRating = parseInt(btn.dataset.r);
        document.querySelectorAll('.rating-btn').forEach((b, i) => {
          b.classList.toggle('text-gold-500', i < minRating);
          b.classList.toggle('text-gold-500/30', i >= minRating);
        });
        renderProducts();
      });
    });

    // Filter toggle mobile
    const filterToggle = document.getElementById('filterToggle');
    const filterPanel = document.getElementById('filterPanel');
    if (filterToggle && filterPanel) {
      filterToggle.addEventListener('click', () => filterPanel.classList.toggle('hidden'));
    }

    renderProducts();
  }

  // ===== PRODUCT DETAIL =====
  // Thumbnail gallery
  document.querySelectorAll('.thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mainImg = document.getElementById('mainImage');
      if (mainImg && btn.dataset.img) {
        gsap.to(mainImg, { opacity: 0, duration: 0.2, onComplete: () => {
          mainImg.src = btn.dataset.img;
          gsap.to(mainImg, { opacity: 1, duration: 0.3 });
        }});
        document.querySelectorAll('.thumb-btn').forEach(b => {
          b.classList.remove('active');
          b.style.borderColor = 'transparent';
          b.style.opacity = '0.6';
        });
        btn.classList.add('active');
        btn.style.borderColor = '#D4AF37';
        btn.style.opacity = '1';
      }
    });
  });

  // Size buttons
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Material buttons
  document.querySelectorAll('.mat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ===== BLOG CATEGORY FILTER =====
  document.querySelectorAll('.blog-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.blog-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Simple filter animation
      const cards = document.querySelectorAll('#blogGrid > a');
      cards.forEach(card => {
        gsap.to(card, { opacity: 0, y: 20, duration: 0.2, onComplete: () => {
          gsap.to(card, { opacity: 1, y: 0, duration: 0.3 });
        }});
      });
    });
  });

  // Blog search
  const blogSearch = document.getElementById('blogSearch');
  if (blogSearch) {
    blogSearch.addEventListener('input', () => {
      const q = blogSearch.value.toLowerCase();
      document.querySelectorAll('#blogGrid > a').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // ===== QUICK VIEW =====
  const qvOverlay = document.getElementById('quickViewOverlay');
  const qvModal = document.getElementById('quickViewModal');
  const qvContent = document.getElementById('quickViewContent');
  const closeQV = document.getElementById('closeQuickView');

  window.openQuickView = function(id) {
    const p = products.find(x => x.id === id);
    if (!p || !qvContent || !qvModal || !qvOverlay) return;
    qvContent.innerHTML = `
      <div class="aspect-square"><img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover"></div>
      <div class="p-8 flex flex-col justify-center">
        <p class="text-gold-500 tracking-[0.3em] text-xs uppercase mb-2">${p.category}</p>
        <h3 class="font-playfair text-2xl mb-2">${p.name}</h3>
        <div class="flex gap-0.5 text-gold-500 text-sm mb-3">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
        <p class="font-playfair text-2xl text-gold-500 mb-4">$${p.price.toLocaleString()}</p>
        <p class="text-sm opacity-50 mb-6">Material: ${p.material.charAt(0).toUpperCase()+p.material.slice(1)}</p>
        <div class="flex gap-3">
          <button onclick="addToCart({id:${p.id},name:'${p.name.replace(/'/g,"\\'")}',price:${p.price},image:'${p.image}'});showToast('Added to bag!')" class="flex-1 py-3 bg-gold-500 text-luxury-dark font-semibold text-sm tracking-[0.1em] uppercase hover:bg-gold-400 transition">Add to Bag</button>
          <button onclick="toggleWishlist(${p.id});showToast('Wishlist updated!')" class="w-12 h-12 border border-gold-500/20 flex items-center justify-center hover:bg-gold-500/10 transition">♡</button>
        </div>
        <a href="product-detail.html" class="mt-4 text-center text-sm text-gold-500 hover:underline">View Full Details →</a>
      </div>
    `;
    qvOverlay.style.opacity = '1'; qvOverlay.style.pointerEvents = 'auto';
    qvModal.style.opacity = '1'; qvModal.style.pointerEvents = 'auto'; qvModal.style.transform = qvModal.style.transform.replace('scale(0.95)','scale(1)');
    gsap.fromTo(qvModal, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
  };

  function closeQuickView() {
    if (!qvOverlay || !qvModal) return;
    gsap.to(qvModal, { scale: 0.95, opacity: 0, duration: 0.2, onComplete: () => {
      qvModal.style.pointerEvents = 'none';
    }});
    qvOverlay.style.opacity = '0'; qvOverlay.style.pointerEvents = 'none';
  }
  if (closeQV) closeQV.addEventListener('click', closeQuickView);
  if (qvOverlay) qvOverlay.addEventListener('click', closeQuickView);
});

// ===== PRODUCT CARD HTML =====
function productCardHTML(p) {
  const inWishlist = wishlist.includes(p.id);
  return `
    <div class="product-card group">
      <div class="relative aspect-[3/4] overflow-hidden bg-luxury-beige/20 dark:bg-luxury-charcoal/20 mb-3">
        <img src="${p.image}" alt="${p.name}" class="card-img w-full h-full object-cover" loading="lazy">
        ${p.badge ? `<span class="absolute top-3 left-3 bg-gold-500 text-luxury-dark text-[10px] font-semibold tracking-[0.1em] uppercase px-3 py-1">${p.badge}</span>` : ''}
        <div class="card-actions absolute bottom-3 left-3 right-3 flex gap-2">
          <button onclick="event.preventDefault();addToCart({id:${p.id},name:'${p.name.replace(/'/g,"\\'")}',price:${p.price},image:'${p.image}'});showToast('Added to bag!')" class="flex-1 py-2.5 bg-luxury-dark/90 dark:bg-luxury-cream/90 text-white dark:text-luxury-dark text-xs font-semibold tracking-[0.1em] uppercase backdrop-blur-sm hover:bg-gold-500 hover:text-luxury-dark transition">Add to Bag</button>
          <button onclick="event.preventDefault();openQuickView(${p.id})" class="w-10 h-10 bg-luxury-dark/90 dark:bg-luxury-cream/90 text-white dark:text-luxury-dark flex items-center justify-center backdrop-blur-sm hover:bg-gold-500 hover:text-luxury-dark transition" title="Quick View">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </button>
        </div>
        <button onclick="event.preventDefault();toggleWishlist(${p.id});showToast('Wishlist updated!')" class="absolute top-3 right-3 w-8 h-8 bg-white/80 dark:bg-luxury-dark/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-gold-500/20">
          <svg class="w-4 h-4 ${inWishlist ? 'text-gold-500 fill-gold-500' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
      </div>
      <a href="product-detail.html" class="block">
        <p class="text-[10px] tracking-[0.2em] uppercase text-gold-500/60 mb-1">${p.category}</p>
        <h3 class="text-sm font-medium mb-1 group-hover:text-gold-500 transition truncate">${p.name}</h3>
        <p class="text-sm text-gold-500 font-semibold">$${p.price.toLocaleString()}</p>
        <div class="flex gap-0.5 text-gold-500/60 text-[10px] mt-1">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
      </a>
    </div>
  `;
}
