const products = [
  { id: 1, name: 'iPhone 16 Pro Max', category: 'iPhone', price: 149999, originalPrice: 159999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80', rating: 4.8, reviews: 342, specs: 'A18 Pro • 256GB • 48MP', badge: 'New' },
  { id: 2, name: 'Samsung Galaxy S25 Ultra', category: 'Samsung', price: 134999, originalPrice: 144999, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80', rating: 4.7, reviews: 289, specs: 'Snapdragon 8 Gen 4 • 256GB • 200MP', badge: 'Best Seller' },
  { id: 3, name: 'iPhone 16 Pro', category: 'iPhone', price: 119999, originalPrice: 129999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80', rating: 4.8, reviews: 198, specs: 'A18 Pro • 128GB • 48MP' },
  { id: 4, name: 'Samsung Galaxy S25', category: 'Samsung', price: 89999, originalPrice: 94999, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80', rating: 4.6, reviews: 156, specs: 'Exynos 2500 • 128GB • 50MP' },
  { id: 5, name: 'Xiaomi 15 Pro', category: 'Xiaomi', price: 79999, originalPrice: 84999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80', rating: 4.5, reviews: 124, specs: 'Snapdragon 8 Gen 4 • 256GB • 50MP' },
  { id: 6, name: 'Xiaomi 15', category: 'Xiaomi', price: 64999, originalPrice: 69999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80', rating: 4.4, reviews: 98, specs: 'Snapdragon 8 Gen 4 • 128GB • 50MP' },
  { id: 7, name: 'Oppo Find X8 Pro', category: 'Oppo', price: 84999, originalPrice: 89999, image: 'https://images.unsplash.com/photo-1616348436168-de43ad0a179a?w=400&q=80', rating: 4.5, reviews: 87, specs: 'Dimensity 9400 • 256GB • 50MP' },
  { id: 8, name: 'Oppo Find X8', category: 'Oppo', price: 69999, originalPrice: 74999, image: 'https://images.unsplash.com/photo-1616348436168-de43ad0a179a?w=400&q=80', rating: 4.3, reviews: 65, specs: 'Dimensity 9400 • 128GB • 50MP' },
  { id: 9, name: 'Realme GT 8 Pro', category: 'Realme', price: 54999, originalPrice: 59999, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', rating: 4.4, reviews: 112, specs: 'Snapdragon 8 Gen 3 • 256GB • 64MP' },
  { id: 10, name: 'Realme GT 8', category: 'Realme', price: 44999, originalPrice: 49999, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', rating: 4.2, reviews: 78, specs: 'Snapdragon 8 Gen 3 • 128GB • 50MP' },
  { id: 11, name: 'iPhone 16', category: 'iPhone', price: 89999, originalPrice: 94999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80', rating: 4.6, reviews: 167, specs: 'A18 • 128GB • 48MP' },
  { id: 12, name: 'Samsung Galaxy S25+', category: 'Samsung', price: 109999, originalPrice: 114999, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80', rating: 4.7, reviews: 134, specs: 'Exynos 2500 • 256GB • 50MP' },
  { id: 13, name: 'iPhone 16 Pro Max 1TB', category: 'iPhone', price: 189999, originalPrice: 199999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80', rating: 4.9, reviews: 89, specs: 'A18 Pro • 1TB • 48MP', badge: 'Premium' },
  { id: 14, name: 'Samsung Galaxy S25 Ultra 1TB', category: 'Samsung', price: 174999, originalPrice: 184999, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80', rating: 4.8, reviews: 76, specs: 'Snapdragon 8 Gen 4 • 1TB • 200MP', badge: 'Premium' },
  { id: 15, name: 'Xiaomi 15 Ultra', category: 'Xiaomi', price: 99999, originalPrice: 104999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80', rating: 4.6, reviews: 54, specs: 'Snapdragon 8 Gen 4 • 256GB • 200MP' },
  { id: 16, name: 'Oppo Find N5', category: 'Oppo', price: 129999, originalPrice: 139999, image: 'https://images.unsplash.com/photo-1616348436168-de43ad0a179a?w=400&q=80', rating: 4.5, reviews: 43, specs: 'Snapdragon 8 Gen 4 • 256GB • Foldable' },
];

const reviews = [
  { name: 'Sarah Johnson', location: 'New York, USA', avatar: 'SJ', rating: 5, text: 'Absolutely love my new iPhone 16 Pro Max! The camera quality is outstanding and the battery life easily lasts me two full days.' },
  { name: 'Rahul Sharma', location: 'Mumbai, India', avatar: 'RS', rating: 5, text: "Best online store for smartphones! Got my Galaxy S25 Ultra at an amazing price. Delivery was super fast and the phone was well-packaged." },
  { name: 'Emily Chen', location: 'Tokyo, Japan', avatar: 'EC', rating: 4, text: 'Great selection of phones. I bought the Xiaomi 15 Pro and it exceeded my expectations. The display is gorgeous and performance is snappy.' },
  { name: 'James Wilson', location: 'London, UK', avatar: 'JW', rating: 5, text: 'Premium shopping experience from start to finish. The website is beautiful and easy to navigate. Will definitely shop here again.' },
  { name: 'Priya Patel', location: 'Dubai, UAE', avatar: 'PP', rating: 4, text: 'Found the Oppo Find X8 Pro at the best price online. Customer service was helpful and responsive. Highly recommended!' },
  { name: 'Michael Brown', location: 'Sydney, Australia', avatar: 'MB', rating: 5, text: "This is my go-to store for all gadgets. The Realme GT 8 Pro I purchased is a beast for gaming. Fast shipping too!" },
];

let cart = JSON.parse(localStorage.getItem('phoneStoreCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('phoneStoreWishlist')) || [];
let currentTheme = localStorage.getItem('phoneStoreTheme') || 'dark';

function init() {
  loadTheme();
  renderProducts();
  renderReviews();
  updateCartCount();
  updateWishlistCount();
  initNavigation();
  initThemeToggle();
  initCartSidebar();
  initWishlistSidebar();
  initScrollAnimations();
  initNewsletter();
  initContactForm();
  initShopPage();
  initProductDetail();
  updateUI();
}

function loadTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
}

function saveTheme() {
  localStorage.setItem('phoneStoreTheme', currentTheme);
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  loadTheme();
  saveTheme();
  const icon = document.querySelector('.theme-toggle i');
  if (icon) {
    icon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

function initThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', toggleTheme);
    const icon = toggle.querySelector('i');
    if (icon) {
      icon.className = currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
  }
}

function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-mobile-overlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      overlay.classList.toggle('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      overlay.classList.remove('active');
    });
  }

  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  document.querySelectorAll('.nav-links a, .footer-col a[href]').forEach(link => {
    link.addEventListener('click', (e) => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
    });
  });
}

function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

function getDiscountPercent(original, current) {
  return Math.round(((original - current) / original) * 100);
}

function renderProducts(filteredProducts) {
  const grids = document.querySelectorAll('.products-grid');
  const data = filteredProducts || products;

  grids.forEach(grid => {
    grid.innerHTML = data.map(product => `
      <div class="product-card" data-id="${product.id}" data-category="${product.category}" data-price="${product.price}">
        ${product.badge ? `<div class="product-badge" style="position:absolute;top:16px;left:16px;padding:6px 14px;border-radius:50px;background:var(--accent-gradient);font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;z-index:2;color:#fff">${product.badge}</div>` : ''}
        <div class="product-category" style="display:none">${product.category}</div>
        <a href="product.html?id=${product.id}" class="product-image-link">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </div>
        </a>
        <div class="product-actions">
          <button onclick="event.preventDefault(); toggleWishlist(${product.id})" title="Add to Wishlist">
            <i class="fas ${wishlist.includes(product.id) ? 'fa-heart' : 'fa-heart'}"></i>
          </button>
          <button onclick="event.preventDefault(); addToCart(${product.id})" title="Add to Cart">
            <i class="fas fa-shopping-bag"></i>
          </button>
        </div>
        <div class="product-body">
          <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <p class="product-spec">${product.specs}</p>
          <div class="product-rating">
            <div class="stars">${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : ''}</div>
            <span>(${product.reviews})</span>
          </div>
          <div class="product-price">
            ${formatPrice(product.price)}
            ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span><span class="discount">${getDiscountPercent(product.originalPrice, product.price)}% OFF</span>` : ''}
          </div>
        </div>
        <div class="product-footer">
          <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
            <i class="fas fa-shopping-bag"></i> Add to Cart
          </button>
        </div>
      </div>
    `).join('');
  });
}

function renderReviews() {
  const grid = document.querySelector('.reviews-grid');
  if (!grid) return;

  grid.innerHTML = reviews.map(review => `
    <div class="review-card fade-in">
      <div class="review-header">
        <div class="review-avatar">${review.avatar}</div>
        <div class="review-info">
          <h4>${review.name}</h4>
          <p>${review.location}</p>
        </div>
      </div>
      <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(review.rating)}${'<i class="far fa-star"></i>'.repeat(5 - review.rating)}</div>
      <p class="review-text">"${review.text}"</p>
    </div>
  `).join('');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
  renderCartItems();
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartCount();
  renderCartItems();
}

function updateCartQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  renderCartItems();
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('phoneStoreCart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function updateWishlistCount() {
  document.querySelectorAll('.wishlist-count').forEach(el => {
    el.textContent = wishlist.length;
    el.style.display = wishlist.length > 0 ? 'flex' : 'none';
  });
}

function toggleWishlist(id) {
  const index = wishlist.indexOf(id);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(id);
    const product = products.find(p => p.id === id);
    showToast(`${product ? product.name : 'Item'} added to wishlist!`, 'success');
  }
  localStorage.setItem('phoneStoreWishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  renderWishlistItems();
  renderProducts();
  updateUI();
}

function initCartSidebar() {
  const cartBtn = document.querySelector('[data-action="cart"]');
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const closeBtn = sidebar ? sidebar.querySelector('.close-sidebar') : null;

  if (cartBtn) {
    cartBtn.addEventListener('click', () => openSidebar('cart'));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeSidebar('cart'));
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      closeSidebar('cart');
      closeSidebar('wishlist');
    });
  }
}

function initWishlistSidebar() {
  const wishlistBtn = document.querySelector('[data-action="wishlist"]');
  const sidebar = document.getElementById('wishlistSidebar');
  const closeBtn = sidebar ? sidebar.querySelector('.close-sidebar') : null;

  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => openSidebar('wishlist'));
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeSidebar('wishlist'));
  }
}

function openSidebar(type) {
  const sidebar = document.getElementById(`${type}Sidebar`);
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.add('active');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (type === 'cart') renderCartItems();
  if (type === 'wishlist') renderWishlistItems();
}

function closeSidebar(type) {
  const sidebar = document.getElementById(`${type}Sidebar`);
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.remove('active');
  if (!document.querySelector('.sidebar.active')) {
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderCartItems() {
  const body = document.querySelector('#cartSidebar .sidebar-body');
  const footer = document.querySelector('#cartSidebar .sidebar-footer');
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="sidebar-empty">
        <i class="fas fa-shopping-bag"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';

  body.innerHTML = cart.map(item => `
    <div class="sidebar-item">
      <div class="item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="item-info">
        <h4>${item.name}</h4>
        <div class="item-price">${formatPrice(item.price)}</div>
        <div class="item-quantity">
          <button onclick="updateCartQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
          <span>${item.quantity}</span>
          <button onclick="updateCartQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-times"></i></button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalEl = footer ? footer.querySelector('.cart-total span:last-child') : null;
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function renderWishlistItems() {
  const body = document.querySelector('#wishlistSidebar .sidebar-body');
  if (!body) return;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    body.innerHTML = `
      <div class="sidebar-empty">
        <i class="fas fa-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Save your favorite items here.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = wishlistProducts.map(product => `
    <div class="sidebar-item">
      <div class="item-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="item-info">
        <h4>${product.name}</h4>
        <div class="item-price">${formatPrice(product.price)}</div>
      </div>
      <button class="remove-item" onclick="toggleWishlist(${product.id})" title="Remove">
        <i class="fas fa-heart" style="color:var(--accent-1)"></i>
      </button>
    </div>
  `).join('');
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale').forEach(el => observer.observe(el));
}

function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      showToast('Successfully subscribed to newsletter!', 'success');
      input.value = '';
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
    form.reset();
  });
}

function initShopPage() {
  const searchInput = document.getElementById('shopSearch');
  const categoryBtns = document.querySelectorAll('.shop-categories button');

  function filterProducts() {
    const searchTerm = (searchInput ? searchInput.value : '').toLowerCase();
    const activeCategory = document.querySelector('.shop-categories button.active');
    const category = activeCategory ? activeCategory.dataset.category : 'all';

    let filtered = products;

    if (category !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.specs.toLowerCase().includes(searchTerm)
      );
    }

    renderProducts(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts();
    });
  });
}

function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const container = document.getElementById('productDetailContent');

  if (!container || !id) return;

  const product = products.find(p => p.id === id);
  if (!product) {
    container.innerHTML = '<div style="text-align:center;padding:100px 0"><h2>Product not found</h2></div>';
    return;
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  container.innerHTML = `
    <div class="product-detail-content">
      <div class="product-detail-gallery fade-in-left">
        <div class="product-detail-main-image">
          <img src="${product.image}" alt="${product.name}" id="mainProductImage">
        </div>
        <div class="product-detail-thumbnails">
          <button class="active"><img src="${product.image}" alt=""></button>
          <button><img src="${product.image}" alt=""></button>
          <button><img src="${product.image}" alt=""></button>
          <button><img src="${product.image}" alt=""></button>
        </div>
      </div>
      <div class="product-detail-info fade-in-right">
        <div class="product-breadcrumb">
          <a href="index.html">Home</a> <span>/</span>
          <a href="shop.html">Shop</a> <span>/</span>
          <span>${product.name}</span>
        </div>
        <h1>${product.name}</h1>
        <div class="product-rating-large">
          <div class="stars">${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : ''}</div>
          <span>${product.rating} (${product.reviews} reviews)</span>
        </div>
        <p class="product-description">Experience the pinnacle of smartphone technology with the ${product.name}. Featuring cutting-edge performance, a stunning display, and a professional-grade camera system, this device redefines what's possible in a smartphone.</p>
        <div class="product-price-large">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-specs">
          <div class="product-spec"><div class="spec-label">Processor</div><div class="spec-value">${product.specs.split(' • ')[0]}</div></div>
          <div class="product-spec"><div class="spec-label">Storage</div><div class="spec-value">${product.specs.split(' • ')[1] || '128GB'}</div></div>
          <div class="product-spec"><div class="spec-label">Camera</div><div class="spec-value">${product.specs.split(' • ')[2] || '48MP'}</div></div>
          <div class="product-spec"><div class="spec-label">Display</div><div class="spec-value">6.9" Super Retina XDR</div></div>
          <div class="product-spec"><div class="spec-label">Battery</div><div class="spec-value">4685 mAh</div></div>
          <div class="product-spec"><div class="spec-label">Warranty</div><div class="spec-value">1 Year</div></div>
        </div>
        <div class="product-detail-actions">
          <button class="btn btn-primary" onclick="addToCart(${product.id})"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
          <button class="btn btn-secondary btn-wishlist" onclick="toggleWishlist(${product.id})"><i class="fas fa-heart"></i></button>
        </div>
      </div>
    </div>
    ${related.length ? `
    <div style="margin-top:80px">
      <h2 class="section-title" style="margin-bottom:30px">Related Products</h2>
      <div class="products-grid" id="relatedProducts">${renderRelatedProducts(related)}</div>
    </div>` : ''}
  `;

  document.querySelectorAll('.product-detail-thumbnails button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.product-detail-thumbnails button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const img = document.getElementById('mainProductImage');
      if (img) img.src = btn.querySelector('img').src;
    });
  });

  initScrollAnimations();
}

function renderRelatedProducts(products) {
  return products.map(product => `
    <div class="product-card" data-id="${product.id}">
      <a href="product.html?id=${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
      </a>
      <div class="product-body">
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-spec">${product.specs}</p>
        <div class="product-rating">
          <div class="stars">${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}</div>
          <span>(${product.reviews})</span>
        </div>
        <div class="product-price">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

function updateUI() {
  document.querySelectorAll('.product-card .product-actions .fa-heart').forEach((icon) => {
    const card = icon.closest('.product-card');
    if (card) {
      const id = parseInt(card.dataset.id);
      icon.style.color = wishlist.includes(id) ? '#ef4444' : '';
    }
  });
  document.querySelectorAll('.product-card .product-category').forEach(el => {
    el.style.display = 'none';
  });
}

document.addEventListener('DOMContentLoaded', init);
