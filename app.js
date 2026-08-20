// Warda Babywears Interactive Application Logic

const PRODUCTS = [
  {
    id: 1,
    name: 'Floral Organic Cotton Romper',
    category: 'rompers',
    price: 34.00,
    rating: 4.9,
    reviews: 28,
    image: 'WhatsApp Image 2026-07-10 at 3.43.49 PM.jpeg',
    badge: 'Bestseller',
    description: 'Delicately handcrafted with 100% organic breathable cotton, featuring expandable neckline and nickel-free snaps for effortless dressing.'
  },
  {
    id: 2,
    name: 'Warda Embroidered Cotton Suit',
    category: 'sets',
    price: 42.00,
    rating: 5.0,
    reviews: 45,
    image: 'WhatsApp Image 2026-07-10 at 4.00.45 PM.jpeg',
    badge: 'New Arrival',
    description: 'Charming two-piece heirloom quality outfit with custom botanical embroidery and ultra-soft elastic waistband.'
  },
  {
    id: 3,
    name: 'Pastel Deluxe Knit Sweater Set',
    category: 'sweaters',
    price: 48.00,
    rating: 4.8,
    reviews: 32,
    image: 'd.jpeg',
    badge: 'Organic',
    description: 'Cozy knitted cardigan and matching pants set made from non-allergenic GOTS-certified organic cotton threads.'
  },
  {
    id: 4,
    name: 'Sage Essential Infant Bodysuit',
    category: 'rompers',
    price: 26.00,
    rating: 4.9,
    reviews: 19,
    image: 'k.jpeg',
    badge: 'Popular',
    description: 'Silky smooth ribbed infant bodysuit in earth-tone sage green. Gentle against newborn skin.'
  },
  {
    id: 5,
    name: 'Luxe Newborn Welcome Set',
    category: 'sets',
    price: 58.00,
    rating: 5.0,
    reviews: 64,
    image: 'o.jpeg',
    badge: 'Gift Box',
    description: 'Premium 4-piece gift set including swaddle blanket, beanie hat, onesie, and plush wooden teether accessory.'
  },
  {
    id: 6,
    name: 'Organic Honeycomb Sleepsuit',
    category: 'sleepwear',
    price: 38.00,
    rating: 4.7,
    reviews: 14,
    image: 'Stitch - Projects_files/unnamed(1).jpg',
    badge: 'Soft Cotton',
    description: 'Thermal honeycomb weave sleepsuit with full double zip for easy midnight diaper changes.'
  },
  {
    id: 7,
    name: 'Warm Terracotta Knit Cardigan',
    category: 'sweaters',
    price: 36.00,
    rating: 4.9,
    reviews: 23,
    image: 'Stitch - Projects_files/unnamed(2).jpg',
    badge: 'Cozy Pick',
    description: 'Natural wooden button cardigan made with breathable, chemical-free cotton yarn.'
  },
  {
    id: 8,
    name: 'Botanical Newborn Beanie & Booties',
    category: 'accessories',
    price: 22.00,
    rating: 4.8,
    reviews: 41,
    image: 'Stitch - Projects_files/unnamed(4).jpg',
    badge: 'Essential',
    description: 'Adorable matching knot beanie and flexible booties designed to keep tiny toes and ears snug.'
  }
];

let cart = [
  { product: PRODUCTS[0], quantity: 1, size: '3-6M' },
  { product: PRODUCTS[1], quantity: 1, size: '6-9M' }
];

let currentFilter = 'all';
let activeQuickViewProduct = null;
let selectedQuickViewSize = '3-6M';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initHeaderScroll();
  renderProducts();
  updateCartUI();
});

// Scroll Reveal
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// Glassmorphism Header Scroll
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered = currentFilter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === currentFilter);

  grid.innerHTML = filtered.map((product, index) => `
    <div class="product-card reveal-on-scroll visible group" style="animation-delay: ${index * 0.1}s">
      <div class="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
        <img 
          src="${product.image}" 
          alt="${product.name}" 
          class="w-full h-full object-cover"
          onerror="this.src='WhatsApp Image 2026-07-10 at 3.43.49 PM.jpeg'"
        />
        <div class="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-secondary shadow-sm">
          ${product.badge}
        </div>
        
        <!-- Quick Actions Floating Overlay -->
        <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent flex gap-2 justify-center quick-add-btn">
          <button 
            onclick="openQuickView(${product.id})" 
            class="bg-white/90 hover:bg-white text-on-surface text-xs font-semibold px-4 py-2.5 rounded-full shadow-md backdrop-blur-sm transition-all hover:scale-105 flex items-center gap-1.5"
          >
            <span class="material-symbols-outlined text-sm">visibility</span> Quick View
          </button>
          <button 
            onclick="addToCart(${product.id})" 
            class="bg-primary hover:bg-primary-light text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-md transition-all hover:scale-105 flex items-center gap-1.5"
          >
            <span class="material-symbols-outlined text-sm">shopping_bag</span> Add
          </button>
        </div>
      </div>

      <div class="p-5">
        <div class="flex items-center justify-between text-xs text-on-surface-muted mb-1.5">
          <span class="capitalize tracking-wider">${product.category}</span>
          <span class="flex items-center gap-1 text-amber-600 font-medium">
            <span class="material-symbols-outlined text-sm text-amber-500 fill-current">star</span> ${product.rating} (${product.reviews})
          </span>
        </div>
        <h3 class="font-display font-semibold text-lg text-on-surface mb-2 group-hover:text-primary transition-colors">
          ${product.name}
        </h3>
        <div class="flex items-center justify-between mt-3">
          <span class="text-xl font-bold text-primary">$${product.price.toFixed(2)}</span>
          <button 
            onclick="addToCart(${product.id})"
            class="w-9 h-9 rounded-full bg-primary-container hover:bg-primary hover:text-white text-primary flex items-center justify-center transition-all hover:rotate-90"
            title="Add to Cart"
          >
            <span class="material-symbols-outlined text-sm">add</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Category Filter Switcher
function filterProducts(category, btn) {
  currentFilter = category;
  document.querySelectorAll('.category-pill').forEach(el => el.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

// Cart Management
function addToCart(productId, size = '3-6M') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.product.id === productId && item.size === size);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ product, quantity: 1, size });
  }

  updateCartUI();
  showToast(`Added "${product.name}" to cart!`);
  
  // Trigger cart icon badge animation
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.classList.remove('cart-badge-pop');
    void badge.offsetWidth; // trigger reflow
    badge.classList.add('cart-badge-pop');
  }
}

function updateCartQuantity(index, delta) {
  if (cart[index]) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const cartList = document.getElementById('cart-items-list');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  const shippingProgress = document.getElementById('free-shipping-progress');
  const shippingMessage = document.getElementById('free-shipping-message');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingThreshold = 75.00;

  if (cartCountBadge) {
    cartCountBadge.textContent = totalItems;
  }

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;

  // Free shipping calculation
  if (shippingProgress && shippingMessage) {
    const percent = Math.min(100, (subtotal / shippingThreshold) * 100);
    shippingProgress.style.width = `${percent}%`;
    if (subtotal >= shippingThreshold) {
      shippingMessage.innerHTML = '🎉 You unlocked <strong>FREE Express Shipping</strong>!';
    } else {
      const remaining = shippingThreshold - subtotal;
      shippingMessage.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more to get <strong>FREE Express Shipping</strong>!`;
    }
  }

  if (!cartList) return;

  if (cart.length === 0) {
    cartList.innerHTML = `
      <div class="text-center py-16 px-4">
        <div class="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center mx-auto mb-4 animate-bounce">
          <span class="material-symbols-outlined text-3xl">shopping_bag</span>
        </div>
        <h4 class="font-display font-bold text-lg mb-1">Your cart is empty</h4>
        <p class="text-sm text-on-surface-muted mb-6">Discover soft organic outfits for your baby.</p>
        <button onclick="toggleCartDrawer(false)" class="bg-primary text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-primary-light transition-all">
          Explore Collection
        </button>
      </div>
    `;
    return;
  }

  cartList.innerHTML = cart.map((item, index) => `
    <div class="flex gap-4 items-center p-3 bg-surface-container-low rounded-xl border border-outline-variant/20 hover:border-primary/40 transition-colors">
      <img src="${item.product.image}" alt="${item.product.name}" class="w-16 h-16 rounded-lg object-cover bg-white" />
      <div class="flex-grow">
        <h4 class="font-display font-semibold text-sm text-on-surface line-clamp-1">${item.product.name}</h4>
        <div class="text-xs text-on-surface-muted mt-0.5">Size: <span class="font-semibold text-primary">${item.size}</span></div>
        <div class="text-sm font-bold text-primary mt-1">$${(item.product.price * item.quantity).toFixed(2)}</div>
      </div>
      <div class="flex flex-col items-end gap-2">
        <button onclick="removeFromCart(${index})" class="text-on-surface-muted hover:text-red-500 transition-colors" title="Remove">
          <span class="material-symbols-outlined text-base">close</span>
        </button>
        <div class="flex items-center gap-1.5 bg-white px-2 py-1 rounded-full border border-outline-variant/40 shadow-xs">
          <button onclick="updateCartQuantity(${index}, -1)" class="w-5 h-5 rounded-full hover:bg-gray-100 flex items-center justify-center text-xs font-bold">-</button>
          <span class="text-xs font-semibold px-1">${item.quantity}</span>
          <button onclick="updateCartQuantity(${index}, 1)" class="w-5 h-5 rounded-full hover:bg-gray-100 flex items-center justify-center text-xs font-bold">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Drawer Toggles
function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('drawer-overlay');
  if (open) {
    drawer.classList.add('open');
    overlay.classList.add('active');
  } else {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
  }
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  activeQuickViewProduct = product;
  selectedQuickViewSize = '3-6M';

  const modal = document.getElementById('quick-view-modal');
  const modalContent = document.getElementById('quick-view-content');
  const overlay = document.getElementById('modal-overlay');

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
      <div class="relative rounded-2xl overflow-hidden bg-surface-container-low aspect-[4/5]">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" />
        <span class="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          ${product.badge}
        </span>
      </div>
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-secondary uppercase tracking-widest">${product.category}</span>
            <div class="flex items-center gap-1 text-amber-500 text-sm font-semibold">
              <span class="material-symbols-outlined text-base fill-current">star</span> ${product.rating} (${product.reviews} reviews)
            </div>
          </div>
          <h2 class="font-display text-2xl font-bold text-on-surface mb-3">${product.name}</h2>
          <div class="text-3xl font-bold text-primary mb-4">$${product.price.toFixed(2)}</div>
          <p class="text-sm text-on-surface-muted leading-relaxed mb-6">${product.description}</p>
          
          <!-- Size Selector -->
          <div class="mb-6">
            <label class="block text-xs font-bold text-on-surface mb-2 uppercase tracking-wider">Select Size</label>
            <div class="flex flex-wrap gap-2.5">
              ${['0-3M', '3-6M', '6-9M', '9-12M', '12-18M'].map(size => `
                <button 
                  onclick="selectModalSize('${size}', this)" 
                  class="px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${size === selectedQuickViewSize ? 'bg-primary text-white border-primary shadow-sm' : 'border-outline-variant text-on-surface hover:border-primary'}"
                >
                  ${size}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Organic Guarantee -->
          <div class="p-3.5 bg-primary-container/40 rounded-xl flex items-center gap-3 text-xs text-primary mb-6">
            <span class="material-symbols-outlined text-xl">eco</span>
            <span>Made from 100% Certified Organic Cotton & Eco-Friendly Dyes.</span>
          </div>
        </div>

        <div class="flex gap-4">
          <button 
            onclick="addToCart(${product.id}, selectedQuickViewSize); closeQuickView();" 
            class="flex-1 bg-primary hover:bg-primary-light text-white font-semibold py-3.5 px-6 rounded-full shadow-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <span class="material-symbols-outlined">shopping_bag</span> Add to Cart
          </button>
          <button 
            onclick="closeQuickView()" 
            class="p-3.5 rounded-full border border-outline-variant hover:bg-surface-container text-on-surface transition-colors"
          >
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  overlay.classList.add('active');
}

function selectModalSize(size, btn) {
  selectedQuickViewSize = size;
  btn.parentElement.querySelectorAll('button').forEach(b => {
    b.className = 'px-4 py-2 rounded-xl text-xs font-semibold border transition-all border-outline-variant text-on-surface hover:border-primary';
  });
  btn.className = 'px-4 py-2 rounded-xl text-xs font-semibold border transition-all bg-primary text-white border-primary shadow-sm';
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  const overlay = document.getElementById('modal-overlay');
  modal.classList.add('hidden');
  overlay.classList.remove('active');
}

// Toast Notifications
function showToast(message) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast bg-on-surface text-surface px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 text-xs font-semibold pointer-events-auto backdrop-blur-md border border-white/10';
  toast.innerHTML = `
    <span class="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">✓</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Checkout Trigger Modal
function triggerCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }

  toggleCartDrawer(false);

  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('quick-view-modal');
  const modalContent = document.getElementById('quick-view-content');

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  modalContent.innerHTML = `
    <div class="text-center p-8 md:p-12">
      <div class="w-20 h-20 rounded-full bg-primary-container text-primary flex items-center justify-center mx-auto mb-6 animate-pulse">
        <span class="material-symbols-outlined text-4xl">check_circle</span>
      </div>
      <h2 class="font-display text-3xl font-bold text-on-surface mb-2">Order Confirmed!</h2>
      <p class="text-sm text-on-surface-muted mb-6">Thank you for shopping with <strong>Warda Babywears</strong>. Total paid: <strong class="text-primary">$${total.toFixed(2)}</strong></p>
      
      <div class="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/30 max-w-sm mx-auto text-left text-xs space-y-2 mb-8">
        <div class="flex justify-between"><span>Estimated Delivery:</span> <span class="font-bold text-primary">2 - 4 Business Days</span></div>
        <div class="flex justify-between"><span>Carrier:</span> <span class="font-semibold">EcoExpress Premium</span></div>
        <div class="flex justify-between"><span>Order Reference:</span> <span class="font-mono text-secondary">#WB-${Math.floor(100000 + Math.random() * 900000)}</span></div>
      </div>

      <button 
        onclick="cart = []; updateCartUI(); closeQuickView(); showToast('Thank you for your order!');" 
        class="bg-primary hover:bg-primary-light text-white font-semibold py-3.5 px-8 rounded-full shadow-lg transition-all"
      >
        Continue Shopping
      </button>
    </div>
  `;

  modal.classList.remove('hidden');
  overlay.classList.add('active');
}
