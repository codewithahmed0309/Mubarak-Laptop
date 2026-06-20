/* =========================================================
   MUBARAK LAPTOPS — APP LOGIC
========================================================= */
(function(){
  "use strict";

  const WHATSAPP_NUMBER = "918688876277"; // store WhatsApp number (country code + number, no +)

  /* ---------------------------------------------------
     PRODUCT DATA
  --------------------------------------------------- */
  const PRODUCTS = [
    {
      id: "mba-m2-256",
      name: "MacBook Air 13\u2033 M2",
      category: "air", chip: "m2",
      ram: "8GB", storage: "256GB SSD", display: "13.6\u2033 Liquid Retina",
      color: "Midnight",
      price: 99900, oldPrice: 114900,
      emi: "from \u20b94,995/mo",
      desc: "The everyday MacBook, reimagined. Strikingly thin, fanless, and fast enough for anything a workday throws at it.",
      features: ["Apple M2 chip with 8-core CPU / 8-core GPU","18-hour battery life","1080p FaceTime HD camera","MagSafe charging","Two Thunderbolt / USB 4 ports"]
    },
    {
      id: "mba-m2-512",
      name: "MacBook Air 13\u2033 M2",
      category: "air", chip: "m2",
      ram: "8GB", storage: "512GB SSD", display: "13.6\u2033 Liquid Retina",
      color: "Starlight",
      price: 119900, oldPrice: 134900,
      emi: "from \u20b95,995/mo",
      desc: "Same featherweight design, double the storage \u2014 ideal for creators who keep a heavier library on-device.",
      features: ["Apple M2 chip with 8-core CPU / 10-core GPU","18-hour battery life","1080p FaceTime HD camera","MagSafe charging","Two Thunderbolt / USB 4 ports"]
    },
    {
      id: "mba-m3-13-256",
      name: "MacBook Air 13\u2033 M3",
      category: "air", chip: "m3",
      ram: "8GB", storage: "256GB SSD", display: "13.6\u2033 Liquid Retina",
      color: "Sky Blue",
      price: 114900, oldPrice: 129900,
      emi: "from \u20b95,745/mo",
      desc: "A faster Air for a new generation \u2014 the M3 brings desktop-class performance to the lightest MacBook.",
      features: ["Apple M3 chip with 8-core CPU / 10-core GPU","Up to 18-hour battery life","Supports one external display at 6K","MagSafe charging","Wi-Fi 6E"]
    },
    {
      id: "mba-m3-15-512",
      name: "MacBook Air 15\u2033 M3",
      category: "air", chip: "m3",
      ram: "16GB", storage: "512GB SSD", display: "15.3\u2033 Liquid Retina",
      color: "Midnight",
      price: 154900, oldPrice: 174900,
      emi: "from \u20b97,745/mo",
      desc: "More screen, more room to think. The 15\u2033 Air keeps the silence and the stamina, just bigger.",
      features: ["Apple M3 chip with 8-core CPU / 10-core GPU","Six-speaker sound system","Up to 18-hour battery life","1080p FaceTime HD camera","Two Thunderbolt / USB 4 ports"]
    },
    {
      id: "mbp14-m3-512",
      name: "MacBook Pro 14\u2033 M3",
      category: "pro", chip: "m3",
      ram: "8GB", storage: "512GB SSD", display: "14.2\u2033 Liquid Retina XDR",
      color: "Space Black",
      price: 169900, oldPrice: 189900,
      emi: "from \u20b98,495/mo",
      desc: "Pro performance in its most compact form \u2014 built for code, photos, and everything that needs real headroom.",
      features: ["Apple M3 chip with 8-core CPU / 10-core GPU","Up to 22-hour battery life","ProMotion XDR display, 1000 nits sustained","Three Thunderbolt 4 ports, HDMI, SDXC","1080p camera with Center Stage"]
    },
    {
      id: "mbp14-m3pro-1tb",
      name: "MacBook Pro 14\u2033 M3 Pro",
      category: "pro", chip: "m3",
      ram: "18GB", storage: "1TB SSD", display: "14.2\u2033 Liquid Retina XDR",
      color: "Silver",
      price: 219900, oldPrice: 244900,
      emi: "from \u20b910,995/mo",
      desc: "For edits that can't wait. M3 Pro pushes more cores and more memory bandwidth into the same compact chassis.",
      features: ["Apple M3 Pro chip, 11-core CPU / 14-core GPU","Up to 18-hour battery life","Dynamic Caching GPU architecture","Three Thunderbolt 4 ports, HDMI, SDXC","Six-speaker sound system with Spatial Audio"]
    },
    {
      id: "mbp14-m3max-1tb",
      name: "MacBook Pro 14\u2033 M3 Max",
      category: "pro", chip: "m3",
      ram: "36GB", storage: "1TB SSD", display: "14.2\u2033 Liquid Retina XDR",
      color: "Space Black",
      price: 319900, oldPrice: 349900,
      emi: "from \u20b915,995/mo",
      desc: "Desktop-class power, MacBook-class portability \u2014 the Max chip exists for workloads most laptops can't touch.",
      features: ["Apple M3 Max chip, 14-core CPU / 30-core GPU","Hardware-accelerated AV1 decode","Up to 22-hour battery life","128GB unified memory configurable","Studio-quality three-mic array"]
    },
    {
      id: "mbp16-m3pro-512",
      name: "MacBook Pro 16\u2033 M3 Pro",
      category: "pro", chip: "m3",
      ram: "18GB", storage: "512GB SSD", display: "16.2\u2033 Liquid Retina XDR",
      color: "Space Black",
      price: 249900, oldPrice: 274900,
      emi: "from \u20b912,495/mo",
      desc: "The biggest canvas in the lineup \u2014 built for timelines, multi-track sessions, and split-screen everything.",
      features: ["Apple M3 Pro chip, 12-core CPU / 18-core GPU","Up to 22-hour battery life","Six-speaker sound system, force-cancelling woofers","Three Thunderbolt 4 ports, HDMI, SDXC","1080p camera with Center Stage"]
    },
    {
      id: "mbp16-m3max-1tb",
      name: "MacBook Pro 16\u2033 M3 Max",
      category: "pro", chip: "m3",
      ram: "48GB", storage: "1TB SSD", display: "16.2\u2033 Liquid Retina XDR",
      color: "Silver",
      price: 379900, oldPrice: 419900,
      emi: "from \u20b918,995/mo",
      desc: "The most capable MacBook Apple makes. For 8K timelines, large language models, and render queues that never end.",
      features: ["Apple M3 Max chip, 16-core CPU / 40-core GPU","Up to 22-hour battery life","128GB unified memory configurable","HDMI port supports 8K external display","Magnetic MagSafe 3 charging"]
    },
    {
      id: "mbp13-m2pro-512",
      name: "MacBook Pro 13\u2033 M2",
      category: "pro", chip: "m2",
      ram: "16GB", storage: "512GB SSD", display: "13.3\u2033 Retina",
      color: "Space Gray",
      price: 139900, oldPrice: 154900,
      emi: "from \u20b96,995/mo",
      desc: "A familiar, beloved shape with the Touch Bar and the battery life that made this line a classic.",
      features: ["Apple M2 chip with 8-core CPU / 10-core GPU","Up to 20-hour battery life","Touch Bar and Touch ID","Studio-quality mics","Stereo speakers with wide stereo sound"]
    },
    {
      id: "mba-m2-15-256",
      name: "MacBook Air 15\u2033 M2",
      category: "air", chip: "m2",
      ram: "8GB", storage: "256GB SSD", display: "15.3\u2033 Liquid Retina",
      color: "Starlight",
      price: 134900, oldPrice: 149900,
      emi: "from \u20b96,745/mo",
      desc: "Apple's first 15\u2033 Air \u2014 the same calm, silent design philosophy stretched across a roomier display.",
      features: ["Apple M2 chip with 8-core CPU / 10-core GPU","Six-speaker sound system","Up to 18-hour battery life","MagSafe charging","Two Thunderbolt / USB 4 ports"]
    },
    {
      id: "mbp14-m3-1tb-blk",
      name: "MacBook Pro 14\u2033 M3",
      category: "pro", chip: "m3",
      ram: "16GB", storage: "1TB SSD", display: "14.2\u2033 Liquid Retina XDR",
      color: "Space Black",
      price: 199900, oldPrice: 219900,
      emi: "from \u20b99,995/mo",
      desc: "The entry point into Pro, configured for people who want extra memory and storage without stepping up a chip tier.",
      features: ["Apple M3 chip with 8-core CPU / 10-core GPU","Up to 22-hour battery life","Liquid Retina XDR, 1000 nits sustained brightness","Three Thunderbolt 4 ports, HDMI, SDXC","1080p camera with Center Stage"]
    }
  ];

  // Stock studio photography (Unsplash, free-to-use license) — used as realistic
  // product imagery. Round-robined across the catalog. If a URL ever fails to
  // load (offline, blocked domain, link rot), the CSS laptop illustration
  // underneath is shown automatically instead — see onerror handlers below.
const AIR_IMAGES = [
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
];

const PRO_IMAGES = [
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
];

PRODUCTS.forEach((p) => {
  const pool = p.category === "air" ? AIR_IMAGES : PRO_IMAGES;

  p.images = [
    pool[0],
    pool[1]
  ];
});

  const TESTIMONIALS = [
    { name:"Rahul Sharma", loc:"Kurnool", text:"Bought my MacBook Air here on EMI \u2014 zero pressure, honest pricing, and they showed me the box seal before I paid. Exactly how it should be.", rating:5 },
    { name:"Fathima Begum", loc:"Nandyal", text:"The team explained M3 vs M2 in plain language instead of just upselling. Ended up with the right machine for video editing, not the priciest one.", rating:5 },
    { name:"Srinivas Reddy", loc:"Kurnool", text:"Warranty claim was handled locally, no need to travel to Hyderabad. That alone makes Mubarak Laptops worth it.", rating:5 },
    { name:"Ayesha Khan", loc:"Adoni", text:"Exchanged my old Windows laptop and got a fair valuation instantly. The MacBook Pro 14 has been flawless for college work.", rating:4 },
    { name:"Vamsi Krishna", loc:"Kurnool", text:"Ordered over WhatsApp, got delivery within two days, fully genuine with all accessories sealed.", rating:5 },
    { name:"Imran Pasha", loc:"Kurnool", text:"Good EMI options and they actually pick up the phone when you call after the sale. Rare these days.", rating:5 }
  ];

  const FILTER_LABELS = { air: "MacBook Air", pro: "MacBook Pro" };

  let cart = [];
  let wishlist = new Set();
  let activeFilter = "all";
  let activeProduct = null;
  let activeImageIndex = 0;

  /* ---------------------------------------------------
     HELPERS
  --------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const inr = n => "\u20b9" + Number(n).toLocaleString("en-IN");
  const discountPct = (price, oldPrice) => Math.round(((oldPrice - price) / oldPrice) * 100);

  function laptopMarkup(){
    return `<div class="laptop">
      <div class="laptop-screen"><div class="laptop-screen-glow"></div><div class="laptop-cam"></div></div>
      <div class="laptop-hinge"></div>
      <div class="laptop-base"><div class="laptop-trackpad"></div></div>
    </div>`;
  }

  // Renders a real product photo with a graceful fallback to the illustrated
  // laptop if the image fails to load (network blocked, offline, link rot).
  function productImageMarkup(url, alt, extraClass){
    const cls = extraClass ? " " + extraClass : "";
    return `<img class="product-img${cls}" src="${url}&auto=format&fit=crop&w=900&q=80" alt="${alt}" loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.classList.add('show');">
            <div class="thumb-fallback"><div class="thumb-laptop">${laptopMarkup()}</div></div>`;
  }

  function showToast(msg){
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------------------------------------------------
     LOADER
  --------------------------------------------------- */
  window.addEventListener("load", () => {
    setTimeout(() => $("#loader").classList.add("hidden"), 500);
  });
  // safety: never trap the user behind the loader
  setTimeout(() => $("#loader") && $("#loader").classList.add("hidden"), 3000);

  /* ---------------------------------------------------
     THEME TOGGLE
  --------------------------------------------------- */
  function initTheme(){
    const saved = localStorageSafeGet("ml-theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    $("#themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorageSafeSet("ml-theme", next);
    });
  }
  // Artifacts/sandboxes can block localStorage — fail soft.
  function localStorageSafeGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function localStorageSafeSet(k,v){ try { localStorage.setItem(k,v); } catch(e){ /* ignore */ } }

  /* ---------------------------------------------------
     NAVBAR / MOBILE MENU
  --------------------------------------------------- */
  function initNav(){
    const hamburger = $("#hamburger");
    const mobileMenu = $("#mobileMenu");
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open");
    });
    $$(".mobile-menu .nav-link, .nav-links .nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
        if (link.dataset.filter){
          setFilter(link.dataset.filter);
        }
        $$(".nav-links .nav-link").forEach(l => l.classList.remove("active"));
        const match = $(`.nav-links .nav-link[href="${link.getAttribute("href")}"]`);
        if (match) match.classList.add("active");
      });
    });
    $$(".footer-col a[data-filter]").forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        document.getElementById("shop-air").scrollIntoView({behavior:"smooth"});
        setFilter(link.dataset.filter);
      });
    });
  }

  /* ---------------------------------------------------
     PRODUCT RENDERING
  --------------------------------------------------- */
  function renderProducts(){
    const grid = $("#productGrid");
    grid.innerHTML = PRODUCTS.map(p => {
      const off = discountPct(p.price, p.oldPrice);
      const wished = wishlist.has(p.id);
      return `
      <article class="product-card" data-id="${p.id}" data-cat="${p.category}" data-chip="${p.chip}">
        <span class="product-badge">${off}% OFF</span>
        <button class="product-wish ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7.5-4.6-10-9.1C.5 8.4 2.3 5 5.8 5c2 0 3.4 1.1 4.2 2.2C10.8 6.1 12.2 5 14.2 5c3.5 0 5.3 3.4 3.8 6.9C19.5 16.4 12 21 12 21z"/></svg>
        </button>
       <div class="product-thumb">
  <img 
    src="${p.images?.[0]}" 
    alt="${p.name}"
    loading="lazy"
    onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
  />
  <div class="thumb-laptop" style="display:none">${laptopMarkup()}</div>
</div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-meta">${p.ram} \u00b7 ${p.storage} \u00b7 ${p.color}</p>
        <div class="product-price-row">
          <span class="price-now">${inr(p.price)}</span>
          <span class="price-old">${inr(p.oldPrice)}</span>
          <span class="price-off">${off}% off</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-ghost" data-quickview="${p.id}">Quick View</button>
          <button class="btn btn-primary" data-details="${p.id}">View Details</button>
        </div>
      </article>`;
    }).join("");

    grid.querySelectorAll("[data-quickview], [data-details]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const id = btn.dataset.quickview || btn.dataset.details;
        openProductModal(id);
      });
    });
    grid.querySelectorAll(".product-card").forEach(card => {
      card.addEventListener("click", () => openProductModal(card.dataset.id));
    });
    grid.querySelectorAll("[data-wish]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wish);
      });
    });

    applyFilter();
  }

  function setFilter(filter){
    activeFilter = filter;
    $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.filter === filter));
    applyFilter();
  }

  function applyFilter(){
    const term = $("#searchInput").value.trim().toLowerCase();
    $$(".product-card").forEach(card => {
      const cat = card.dataset.cat, chip = card.dataset.chip;
      const matchesFilter = activeFilter === "all" || cat === activeFilter || chip === activeFilter;
      const matchesSearch = !term || card.querySelector(".product-title").textContent.toLowerCase().includes(term);
      card.classList.toggle("hide", !(matchesFilter && matchesSearch));
    });
  }

  function initFilters(){
    $$(".chip").forEach(chip => {
      chip.addEventListener("click", () => setFilter(chip.dataset.filter));
    });
  }

  /* ---------------------------------------------------
     SEARCH
  --------------------------------------------------- */
  function initSearch(){
    const input = $("#searchInput");
    const results = $("#searchResults");

    input.addEventListener("input", () => {
      const term = input.value.trim().toLowerCase();
      applyFilter();
      if (!term){ results.classList.remove("open"); results.innerHTML = ""; return; }
      const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(term)).slice(0,6);
      results.innerHTML = matches.length
        ? matches.map(p => `
          <div class="search-result-item" data-id="${p.id}">
            <div class="sr-thumb"></div>
            <span class="sr-name">${p.name}</span>
            <span class="sr-price">${inr(p.price)}</span>
          </div>`).join("")
        : `<div class="search-empty">No MacBooks match "${input.value}"</div>`;
      results.classList.add("open");
      results.querySelectorAll("[data-id]").forEach(item => {
        item.addEventListener("click", () => {
          openProductModal(item.dataset.id);
          results.classList.remove("open");
          input.value = "";
          applyFilter();
        });
      });
    });

    document.addEventListener("click", e => {
      if (!e.target.closest(".nav-search")) results.classList.remove("open");
    });
  }

  /* ---------------------------------------------------
     WISHLIST / CART COUNTS
  --------------------------------------------------- */
  function toggleWishlist(id){
    if (wishlist.has(id)) wishlist.delete(id); else wishlist.add(id);
    updateBadges();
    renderProducts();
    showToast(wishlist.has(id) ? "Added to wishlist" : "Removed from wishlist");
  }

  function updateBadges(){
    const wb = $("#wishlistCount"), cb = $("#cartCount");
    wb.textContent = wishlist.size;
    wb.classList.toggle("show", wishlist.size > 0);
    cb.textContent = cart.length;
    cb.classList.toggle("show", cart.length > 0);
  }

  /* ---------------------------------------------------
     PRODUCT MODAL
  --------------------------------------------------- */
  function openProductModal(id){
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    activeProduct = p;
    activeImageIndex = 0;

    const off = discountPct(p.price, p.oldPrice);
    const body = $("#productModalBody");
    body.innerHTML = `
      <div class="pm-gallery">
        <div class="pm-gallery-main">${productImageMarkup(p.images[0], p.name, "pm-main-img")}</div>
        <div class="pm-thumbs">
          ${p.images.map((img, i) => `<button class="pm-thumb ${i===0?"active":""}" data-thumb="${i}" data-src="${img}" style="background-image:url('${img}&auto=format&fit=crop&w=200&q=70')" aria-label="View image ${i+1}"></button>`).join("")}
        </div>
      </div>
      <div class="pm-info">
        <p class="product-meta">${p.display}</p>
        <h2>${p.name}</h2>
        <div class="pm-price-row">
          <span class="price-now">${inr(p.price)}</span>
          <span class="price-old">${inr(p.oldPrice)}</span>
        </div>
        <p class="pm-emi">${off}% off \u00b7 EMI ${p.emi} \u00b7 No-cost EMI available</p>

        <div class="pm-specs">
          <div class="pm-spec"><span>Chip</span><strong>Apple ${p.chip.toUpperCase()}</strong></div>
          <div class="pm-spec"><span>Memory</span><strong>${p.ram}</strong></div>
          <div class="pm-spec"><span>Storage</span><strong>${p.storage}</strong></div>
          <div class="pm-spec"><span>Color</span><strong>${p.color}</strong></div>
        </div>

        <p class="pm-section-label">Description</p>
        <p class="pm-desc">${p.desc}</p>

        <p class="pm-section-label">Features</p>
        <ul class="pm-features">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>

        <div class="pm-trust">
          <span><svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>Genuine Apple product</span>
          <span><svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.6 8.4-8 10-4.4-1.6-8-5-8-10V6z"/></svg>1-year warranty</span>
          <span><svg viewBox="0 0 24 24"><path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6"/></svg>Free shipping</span>
        </div>

        <button class="btn btn-primary btn-block" id="buyNowBtn"><span>Buy Now</span><i class="btn-arrow"></i></button>
      </div>`;

    body.querySelectorAll("[data-thumb]").forEach(btn => {
      btn.addEventListener("click", () => {
        body.querySelectorAll("[data-thumb]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeImageIndex = Number(btn.dataset.thumb);
        const mainImg = body.querySelector(".pm-main-img");
        const fallback = body.querySelector(".pm-gallery-main .thumb-fallback");
        if (mainImg){
          mainImg.style.display = "";
          if (fallback) fallback.classList.remove("show");
          mainImg.src = `${btn.dataset.src}&auto=format&fit=crop&w=900&q=80`;
        }
      });
    });
    $("#buyNowBtn").addEventListener("click", () => {
      closeModal($("#productModal"));
      openCheckoutModal(p);
    });

    openModal($("#productModal"));
  }

  /* ---------------------------------------------------
     CHECKOUT MODAL + WHATSAPP
  --------------------------------------------------- */
  function openCheckoutModal(p){
    $("#checkoutProductName").textContent = p.name;
    $("#checkoutProductPrice").textContent = `${inr(p.price)} \u00b7 ${p.ram} / ${p.storage}`;
    $("#checkoutForm").dataset.productId = p.id;
    $("#checkoutForm").reset();
    openModal($("#checkoutModal"));
  }

  function initCheckoutForm(){
    $("#checkoutForm").addEventListener("submit", e => {
      e.preventDefault();
      const form = e.target;
      const p = PRODUCTS.find(x => x.id === form.dataset.productId) || activeProduct;
      if (!p) return;

      const data = new FormData(form);
      const fullName = data.get("fullName").trim();
      const mobile = data.get("mobile").trim();
      const email = data.get("email").trim();
      const address = data.get("address").trim();
      const city = data.get("city").trim();
      const state = data.get("state").trim();
      const pincode = data.get("pincode").trim();

      const message =
`New Order Request

Customer Name: ${fullName}
Phone: ${mobile}
Email: ${email}

Product: ${p.name} (${p.ram} / ${p.storage}, ${p.color})
Price: ${inr(p.price)}

Address: ${address}, ${city}, ${state} - ${pincode}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");

      cart.push(p.id);
      updateBadges();
      closeModal($("#checkoutModal"));
      showToast("Order details sent \u2014 opening WhatsApp\u2026");
      form.reset();
    });
  }

  /* ---------------------------------------------------
     MODAL HELPERS
  --------------------------------------------------- */
  function openModal(modal){
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeModal(modal){
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  function initModals(){
    $("#closeProductModal").addEventListener("click", () => closeModal($("#productModal")));
    $("#closeCheckoutModal").addEventListener("click", () => closeModal($("#checkoutModal")));
    [$("#productModal"), $("#checkoutModal")].forEach(overlay => {
      overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(overlay); });
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape"){
        closeModal($("#productModal"));
        closeModal($("#checkoutModal"));
      }
    });
  }

  /* ---------------------------------------------------
     TESTIMONIALS
  --------------------------------------------------- */
  function starSVG(){
    return `<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.3L18.5 21 12 16.5 5.5 21l2-7.7L2 9h7z"/></svg>`;
  }
  function renderTestimonials(){
    $("#testimonialGrid").innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-card" data-reveal>
        <div class="stars">${Array.from({length:5}).map((_,i) => i < t.rating ? starSVG() : "").join("")}</div>
        <p>\u201c${t.text}\u201d</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.name.charAt(0)}</div>
          <div>
            <div class="author-name">${t.name}</div>
            <div class="author-loc">${t.loc}</div>
          </div>
        </div>
      </div>`).join("");
    observeReveals();
  }

  /* ---------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------- */
  let revealObserver;
  function observeReveals(){
    if (!revealObserver){
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting){
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
    }
    $$("[data-reveal]:not(.in-view)").forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------
     ANIMATED COUNTERS
  --------------------------------------------------- */
  function initCounters(){
    const counters = $$(".stat-num");
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }
  function animateCounter(el){
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString("en-IN") + "+";
    }
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------
     PARALLAX (hero laptop)
  --------------------------------------------------- */
  function initParallax(){
    const stage = $("#parallaxStage");
    if (!stage || window.matchMedia("(pointer: coarse)").matches) return;
    window.addEventListener("mousemove", e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      stage.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ---------------------------------------------------
     BACK TO TOP + NAVBAR SHADOW
  --------------------------------------------------- */
  function initScrollUX(){
    const backTop = $("#backToTop");
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 500);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------------------------------------------------
     WHATSAPP LINKS (floating + contact)
  --------------------------------------------------- */
  function initWhatsappLinks(){
    const baseMsg = encodeURIComponent("Hi Mubarak Laptops, I'd like to know more about your MacBooks.");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${baseMsg}`;
    $("#floatWhatsapp").href = url;
    $("#contactWhatsapp").href = url;
    const locationWa = $("#locationWhatsapp");
    if (locationWa) locationWa.href = url;
  }

  /* ---------------------------------------------------
     INIT
  --------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();
    initTheme();
    initNav();
    renderProducts();
    initFilters();
    initSearch();
    initModals();
    initCheckoutForm();
    renderTestimonials();
    initCounters();
    initParallax();
    initScrollUX();
    initWhatsappLinks();
    updateBadges();
    observeReveals();
  });

})();