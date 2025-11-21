/* GameVerse Store - basic interactivity for demo purposes
   - toggles mobile nav
   - injects demo product cards and carousel slides
   - simple cart using localStorage
   - carousel controls
   - smooth scroll and scroll-to-top
*/

document.addEventListener('DOMContentLoaded', function () {
  // ELEMENTS
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const productsGrid = document.getElementById('productsGrid');
  const carouselTrack = document.getElementById('carouselTrack');
  const cartCount = document.getElementById('cartCount');
  const scrollTopBtn = document.getElementById('scrollTop');

  // Mobile nav toggle
  hamburger && hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Demo product data (use real API in production)
  const products = [
    { id: 1, name: "RGB Pro Gaming Mouse", price: 49.99, img: "download.jpg" },
    { id: 2, name: "Comfort Foam Headset", price: 79.99, img: "download.1.jpg" },
    { id: 3, name: "Tactile Mech Keyboard", price: 119.00, img: "download.3.jpg" },
    { id: 4, name: "Pro Controller", price: 69.50, img: "download.4.jpg" },
  ];

  // Render products
  function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-thumb"><img src="${p.img}" alt="${p.name}"></div>
        <div class="product-info">
          <h4>${p.name}</h4>
          <p>Precision-engineered for maximum comfort & control</p>
          <div class="product-meta">
            <div class="price">$${p.price.toFixed(2)}</div>
            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      `;
      productsGrid.appendChild(card);
    });

    // attach add-to-cart handlers
    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        addToCart(id);
      });
    });
  }

  // Simple cart (localStorage)
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem('gv_cart')) || {};
    } catch (e) {
      return {};
    }
  }
  function saveCart(cart) {
    localStorage.setItem('gv_cart', JSON.stringify(cart));
    updateCartCount();
  }

  function addToCart(productId) {
    const cart = getCart();
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart(cart);
    // small feedback
    alert('Added to cart!');
  }

  function updateCartCount() {
    const cart = getCart();
    const total = Object.values(cart).reduce((s, v) => s + v, 0);
    cartCount.textContent = total;
  }

  // Carousel demo items
  const slides = [
    { id: 1, title: "Limited Edition Figure", img: "https://images.unsplash.com/photo-1620212239740-c4f0f3a9f45e?w=900&q=80&auto=format&fit=crop" },
    { id: 2, title: "Retro Console Mini", img: "https://images.unsplash.com/photo-1613470206062-9bfe8d7bb19e?w=900&q=80&auto=format&fit=crop" },
    { id: 3, title: "Collector Pin Set", img: "https://images.unsplash.com/photo-1616627455294-4781d5e0e2f0?w=900&q=80&auto=format&fit=crop" },
  ];

  function renderCarousel() {
    carouselTrack.innerHTML = '';
    slides.forEach(s => {
      const slide = document.createElement('div');
      slide.className = 'carousel-slide';
      slide.innerHTML = `<img src="${s.img}" alt="${s.title}"><h4>${s.title}</h4><p>Limited run. Add to your collection.</p>`;
      carouselTrack.appendChild(slide);
    });
  }

  // Carousel controls (simple manual scroll)
  document.querySelectorAll('.carousel-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir;
      const amount = carouselTrack.clientWidth / 1.8;
      if (dir === 'left') carouselTrack.scrollBy({ left: -amount, behavior: 'smooth' });
      else carouselTrack.scrollBy({ left: amount, behavior: 'smooth' });
    });
  });

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a, .btn').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav if open
        navLinks.classList.remove('open');
      }
    });
  });

  // Scroll to top visibility
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) scrollTopBtn.style.display = 'block';
    else scrollTopBtn.style.display = 'none';
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Initialize UI
  renderProducts();
  renderCarousel();
  updateCartCount();

  // Optional: simple parallax hero movement based on mouse
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (ev) => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const x = (ev.clientX - left) / width - 0.5;
      const y = (ev.clientY - top) / height - 0.5;
      const arts = document.querySelectorAll('.hero .floating');
      arts.forEach((el, i) => {
        const depth = (i + 1) * 6;
        el.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      document.querySelectorAll('.hero .floating').forEach(el => el.style.transform = '');
    });
  }

});
