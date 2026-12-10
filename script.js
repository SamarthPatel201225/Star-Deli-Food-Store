// ----- Product catalog -----
// Edit this list to change what shows on the site.
// category: chips | cereal | drinks | candy | everyday
const products = [
  { id: "lays-classic",   name: "Lay's Classic",            size: "2.625 oz bag", price: 2.50, category: "chips",    color: "#e8b923" },
  { id: "lays-bbq",       name: "Lay's Barbecue",           size: "2.625 oz bag", price: 2.50, category: "chips",    color: "#c4512d" },
  { id: "lays-sco",       name: "Lay's Sour Cream & Onion", size: "2.625 oz bag", price: 2.50, category: "chips",    color: "#3f8f5a" },
  { id: "popcorn",        name: "Popcorn",                  size: "Butter, 3 oz", price: 2.00, category: "chips",    color: "#d9a441" },
  { id: "pretzels",       name: "Mini Pretzels",            size: "4 oz bag",     price: 2.29, category: "chips",    color: "#a5652c" },

  { id: "corn-flakes",    name: "Corn Flakes",              size: "12 oz box",    price: 4.49, category: "cereal",   color: "#d98b2b" },
  { id: "frosted-o",      name: "Frosted O's",              size: "10.8 oz box",  price: 4.79, category: "cereal",   color: "#b8433a" },
  { id: "oat-rings",      name: "Honey Oat Rings",          size: "14 oz box",    price: 5.19, category: "cereal",   color: "#c99a3b" },

  { id: "lemonade",       name: "Classic Lemonade",         size: "20 oz bottle", price: 1.75, category: "drinks",   color: "#e6c84a" },
  { id: "sprite",         name: "Sprite",                   size: "20 oz bottle", price: 1.75, category: "drinks",   color: "#3c9a5f" },
  { id: "milk",           name: "Whole Milk",               size: "1/2 gallon",   price: 3.99, category: "drinks",   color: "#8aa6b8" },
  { id: "water",          name: "Spring Water",             size: "16.9 oz",      price: 1.25, category: "drinks",   color: "#5b8fb0" },
  { id: "sweet-tea",      name: "Sweet Tea",                size: "18.5 oz",      price: 1.89, category: "drinks",   color: "#8a4f2a" },

  { id: "choc-bar",       name: "Milk Chocolate Bar",       size: "1.55 oz",      price: 1.59, category: "candy",    color: "#6b3a2a" },
  { id: "gummy-bears",    name: "Gummy Bears",              size: "5 oz bag",     price: 1.99, category: "candy",    color: "#d2453b" },
  { id: "sour-straws",    name: "Sour Straws",              size: "3 oz",         price: 1.49, category: "candy",    color: "#7aa83a" },

  { id: "bread",          name: "White Bread",              size: "20 oz loaf",   price: 3.29, category: "everyday", color: "#c79a5b" },
  { id: "eggs",           name: "Large Eggs",               size: "Dozen",        price: 3.79, category: "everyday", color: "#d8c39a" },
  { id: "paper-towels",   name: "Paper Towels",             size: "2 rolls",      price: 4.29, category: "everyday", color: "#7b93a8" },
  { id: "batteries",      name: "AA Batteries",             size: "4 pack",       price: 5.49, category: "everyday", color: "#2f4f3e" }
];

const aisles = [
  { id: "all",      label: "Everything" },
  { id: "chips",    label: "Chips & Snacks" },
  { id: "cereal",   label: "Cereal" },
  { id: "drinks",   label: "Drinks" },
  { id: "candy",    label: "Candy" },
  { id: "everyday", label: "Everyday" }
];

// ----- Product art (simple inline SVG shapes, no images needed) -----
function productArt(p) {
  const c = p.color;
  const shapes = {
    chips:
      `<path d="M22 14h56l-4 8 4 8-4 46 4 10H22l4-10-4-46 4-8z" fill="${c}"/>` +
      `<path d="M22 14h56l-4 8H26z" fill="rgba(0,0,0,.15)"/>` +
      `<ellipse cx="50" cy="52" rx="17" ry="13" fill="rgba(255,250,235,.85)"/>`,
    cereal:
      `<rect x="24" y="12" width="52" height="76" rx="3" fill="${c}"/>` +
      `<rect x="24" y="12" width="52" height="14" fill="rgba(0,0,0,.14)"/>` +
      `<circle cx="42" cy="58" r="8" fill="none" stroke="rgba(255,250,235,.85)" stroke-width="5"/>` +
      `<circle cx="58" cy="50" r="7" fill="none" stroke="rgba(255,250,235,.85)" stroke-width="5"/>` +
      `<circle cx="55" cy="68" r="6" fill="none" stroke="rgba(255,250,235,.85)" stroke-width="4"/>`,
    drinks:
      `<rect x="43" y="8" width="14" height="9" rx="2" fill="rgba(0,0,0,.35)"/>` +
      `<path d="M43 17h14l6 14v52a5 5 0 0 1-5 5H42a5 5 0 0 1-5-5V31z" fill="${c}"/>` +
      `<rect x="37" y="44" width="26" height="22" fill="rgba(255,250,235,.85)"/>`,
    candy:
      `<path d="M14 40l14 10-14 10zM86 40L72 50l14 10z" fill="${c}" opacity=".75"/>` +
      `<rect x="26" y="36" width="48" height="28" rx="6" fill="${c}"/>` +
      `<rect x="34" y="44" width="32" height="12" rx="3" fill="rgba(255,250,235,.85)"/>`,
    everyday:
      `<rect x="20" y="26" width="60" height="58" rx="6" fill="${c}"/>` +
      `<path d="M36 26v-6a14 14 0 0 1 28 0v6" fill="none" stroke="${c}" stroke-width="5"/>` +
      `<rect x="32" y="46" width="36" height="18" rx="3" fill="rgba(255,250,235,.85)"/>`
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${shapes[p.category]}</svg>`;
}

// ----- State -----
const CART_KEY = "star-deli-cart";
let cart = loadCart();           // { productId: quantity }
let activeAisle = "all";
let query = "";

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (saved && typeof saved === "object") {
      // Drop anything no longer in the catalog
      return Object.fromEntries(Object.entries(saved).filter(([id, q]) => findProduct(id) && q > 0));
    }
  } catch (e) { /* ignore */ }
  return {};
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
}
function findProduct(id) { return products.find((p) => p.id === id); }
function money(n) { return n.toFixed(2); }

// ----- Elements -----
const $ = (id) => document.getElementById(id);
const productsEl = $("products");
const aislesEl = $("aisles");
const emptyEl = $("empty");
const cartEl = $("cart");
const scrim = $("scrim");
const cartToggle = $("cart-toggle");

// ----- Aisles -----
aisles.forEach((a) => {
  const b = document.createElement("button");
  b.className = "aisle";
  b.type = "button";
  b.setAttribute("role", "tab");
  b.dataset.aisle = a.id;
  b.textContent = a.label;
  b.addEventListener("click", () => {
    activeAisle = a.id;
    renderAisles();
    renderProducts();
  });
  aislesEl.appendChild(b);
});
function renderAisles() {
  aislesEl.querySelectorAll(".aisle").forEach((b) => {
    const on = b.dataset.aisle === activeAisle;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
  });
}

$("search").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  renderProducts();
});

// ----- Products -----
function renderProducts() {
  const list = products.filter((p) =>
    (activeAisle === "all" || p.category === activeAisle) &&
    (!query || p.name.toLowerCase().includes(query) || p.category.includes(query))
  );

  productsEl.innerHTML = "";
  emptyEl.hidden = list.length > 0;

  list.forEach((p, i) => {
    const qty = cart[p.id] || 0;
    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--d", `${Math.min(i, 12) * 40}ms`);
    card.style.setProperty("--tint", p.color);
    card.innerHTML = `
      <div class="card-art">${productArt(p)}</div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="size">${p.size}</p>
      </div>
      <div class="shelf-tag">
        <span class="price"><sup>$</sup>${money(p.price)}</span>
        <div class="card-action"></div>
      </div>`;
    const action = card.querySelector(".card-action");
    if (qty === 0) {
      const add = document.createElement("button");
      add.className = "add-btn";
      add.type = "button";
      add.textContent = "Add";
      add.setAttribute("aria-label", `Add ${p.name} to cart`);
      add.addEventListener("click", () => changeQty(p.id, 1, true));
      action.appendChild(add);
    } else {
      action.appendChild(stepper(p, qty));
    }
    productsEl.appendChild(card);
  });
}

function stepper(p, qty) {
  const wrap = document.createElement("div");
  wrap.className = "stepper";
  wrap.innerHTML = `
    <button type="button" aria-label="Remove one ${p.name}">&minus;</button>
    <span aria-live="polite">${qty}</span>
    <button type="button" aria-label="Add one more ${p.name}">+</button>`;
  const [minus, plus] = wrap.querySelectorAll("button");
  minus.addEventListener("click", () => changeQty(p.id, -1));
  plus.addEventListener("click", () => changeQty(p.id, 1));
  return wrap;
}

// ----- Cart -----
function changeQty(id, delta, announce) {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = Math.min(next, 99);
  saveCart();
  renderProducts();
  renderCart();
  if (announce) {
    toast(`${findProduct(id).name} added to cart`);
    bump();
  }
}

function renderCart() {
  const itemsEl = $("cart-items");
  itemsEl.innerHTML = "";
  let total = 0;
  let count = 0;

  Object.entries(cart).forEach(([id, qty]) => {
    const p = findProduct(id);
    if (!p) return;
    total += p.price * qty;
    count += qty;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div class="cart-art">${productArt(p)}</div>
      <div class="cart-info">
        <p class="cart-name">${p.name}</p>
        <p class="cart-price">$${money(p.price)} each</p>
      </div>
      <div class="cart-right">
        <span class="line-total">$${money(p.price * qty)}</span>
      </div>`;
    const right = li.querySelector(".cart-right");
    right.prepend(stepper(p, qty));
    itemsEl.appendChild(li);
  });

  $("total").textContent = money(total);
  $("cart-count").textContent = count;
  $("cart-count").classList.toggle("has-items", count > 0);
  $("cart-empty").hidden = count > 0;
  $("checkout").disabled = count === 0;
}

function bump() {
  cartToggle.classList.remove("bump");
  void cartToggle.offsetWidth; // restart animation
  cartToggle.classList.add("bump");
}

function openCart() {
  cartEl.classList.add("is-open");
  cartEl.setAttribute("aria-hidden", "false");
  cartToggle.setAttribute("aria-expanded", "true");
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add("is-on"));
  $("cart-close").focus();
}
function closeCart() {
  cartEl.classList.remove("is-open");
  cartEl.setAttribute("aria-hidden", "true");
  cartToggle.setAttribute("aria-expanded", "false");
  scrim.classList.remove("is-on");
  setTimeout(() => { scrim.hidden = true; }, 250);
  cartToggle.focus();
}
cartToggle.addEventListener("click", openCart);
$("cart-close").addEventListener("click", closeCart);
scrim.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cartEl.classList.contains("is-open")) closeCart();
});

$("checkout").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) return;
  cart = {};
  saveCart();
  renderProducts();
  renderCart();
  closeCart();
  toast("Thanks! This is a prototype, so no real purchase was made.", 4200);
});

// ----- Toast -----
let toastTimer;
function toast(msg, ms = 2200) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), ms);
}

// ----- Init -----
$("year").textContent = new Date().getFullYear();
renderAisles();
renderProducts();
renderCart();
