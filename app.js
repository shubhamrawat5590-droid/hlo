// ── DATA ──
const products = [
  { id:1, name:"Tulsi (Holy Basil)", emoji:"🌿", tag:"Medicinal", cat:"medicinal", price:149, desc:"Sacred herb revered for immunity, stress relief, and respiratory health. A staple in every Indian kitchen.", fullDesc:"Tulsi (Ocimum sanctum) is the queen of herbs in Ayurveda. Rich in antioxidants, it boosts immunity, reduces stress, fights infections, and promotes respiratory health. Our Tulsi is sun-dried and stone-ground to retain maximum potency." },
  { id:2, name:"Ashwagandha Root", emoji:"🍂", tag:"Ayurvedic", cat:"ayurvedic", price:299, desc:"Ancient adaptogen for stress relief, energy boost, and hormonal balance.", fullDesc:"Ashwagandha (Withania somnifera) is one of Ayurveda's most powerful rejuvenating herbs. It helps the body adapt to stress, boosts stamina, balances hormones, and promotes deep restful sleep." },
  { id:3, name:"Neem Leaf Powder", emoji:"🌱", tag:"Organic", cat:"organic", price:199, desc:"Nature's antibiotic. Purifies blood, improves skin, and strengthens immunity.", fullDesc:"Neem (Azadirachta indica) has been used for centuries as nature's pharmacy. Its antibacterial, antifungal, and anti-inflammatory properties make it ideal for skin health, blood purification, and immune support." },
  { id:4, name:"Aloe Vera Gel", emoji:"🪴", tag:"Organic", cat:"organic", price:179, desc:"Soothing gel for skin hydration, digestion, and overall wellness.", fullDesc:"Our pure Aloe Vera gel is extracted from organically grown leaves. It soothes skin inflammation, aids digestion, supports gut health, and provides deep skin hydration with no artificial additives." },
  { id:5, name:"Brahmi Powder", emoji:"🍃", tag:"Ayurvedic", cat:"ayurvedic", price:249, desc:"Brain tonic that sharpens memory, focus, and cognitive function.", fullDesc:"Brahmi (Bacopa monnieri) is the classic Ayurvedic brain tonic. It enhances memory, reduces anxiety, improves concentration, and supports overall neurological health." },
  { id:6, name:"Giloy Stem Powder", emoji:"🌾", tag:"Medicinal", cat:"medicinal", price:219, desc:"Powerful immunity booster and fever reducer used in Ayurveda for centuries.", fullDesc:"Giloy (Tinospora cordifolia) is called 'Amrita' — the root of immortality. It's a powerful immunomodulator, anti-inflammatory, and detoxifier used extensively in Ayurvedic medicine." },
  { id:7, name:"Moringa Leaf", emoji:"🌿", tag:"Organic", cat:"organic", price:189, desc:"Nutrient powerhouse with 90+ vitamins, minerals, and amino acids.", fullDesc:"Moringa (Moringa oleifera) is the most nutrient-dense plant known to science. Packed with vitamins A, C, calcium, iron, and complete protein, it provides comprehensive nutritional support." },
  { id:8, name:"Haritaki Powder", emoji:"🫚", tag:"Ayurvedic", cat:"ayurvedic", price:169, desc:"Digestive tonic that cleanses the gut and promotes healthy bowel movement.", fullDesc:"Haritaki (Terminalia chebula) is one of three fruits in Triphala, Ayurveda's legendary formulation. It gently cleanses the colon, improves digestion, and is revered as a digestive and longevity herb." },
];

let cart = JSON.parse(localStorage.getItem('tulsiCart') || '[]');
let currentFilter = 'all';

// ── PAGES ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo(0, 0);
  document.getElementById('navLinks').classList.remove('open');
  if(id==='cart') renderCart();
  if(id==='checkout') renderCheckoutSummary();
  if(id==='login') renderAuthForm('login');
}

// ── DARK MODE ──
const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? '' : 'dark');
  darkToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('tulsiTheme', isDark ? '' : 'dark');
});
if(localStorage.getItem('tulsiTheme')==='dark') {
  document.body.setAttribute('data-theme','dark');
  darkToggle.textContent='☀️';
}

// ── HAMBURGER ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ── TOAST ──
function showToast(msg, type='success') {
  const tc = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  tc.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ── CART ──
function updateCartCount() {
  const total = cart.reduce((s,i) => s+i.qty, 0);
  document.getElementById('cartCount').textContent = total;
  localStorage.setItem('tulsiCart', JSON.stringify(cart));
}

function addToCart(id) {
  const p = products.find(x => x.id===id);
  const existing = cart.find(x => x.id===id);
  if(existing) existing.qty++;
  else cart.push({ ...p, qty:1 });
  updateCartCount();
  showToast(`${p.name} added to cart`);
}

function updateQty(id, delta) {
  const item = cart.find(x => x.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id!==id);
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id!==id);
  updateCartCount();
  renderCart();
}

function getTotal() {
  return cart.reduce((s,i) => s + i.price*i.qty, 0);
}

function renderCart() {
  const cc = document.getElementById('cartContent');
  if(cart.length===0) {
    cc.innerHTML = `<div class="empty-cart"><div class="icon">🛒</div><h3>Your cart is empty</h3><p>Add some herbs to get started!</p><button class="checkout-btn" style="max-width:200px;margin:auto" onclick="showPage('shop')">Browse Products</button></div>`;
    return;
  }
  const items = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} each</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${item.id},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${item.id},1)">+</button>
      </div>
      <div style="text-align:right;min-width:70px">
        <div style="font-weight:700;color:var(--green-mid)">₹${item.price*item.qty}</div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>`).join('');
  const total = getTotal();
  const shipping = total > 499 ? 0 : 49;
  cc.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items-wrap">
        <h2 style="font-family:'Playfair Display',serif;font-size:1.3rem;margin-bottom:4px">Items (${cart.reduce((s,i)=>s+i.qty,0)})</h2>
        ${items}
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>₹${total}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping===0?'Free':'₹'+shipping}</span></div>
        ${shipping>0?'<div style="font-size:.78rem;color:var(--green-light);margin-bottom:8px">Add ₹'+(500-total)+' more for free shipping!</div>':''}
        <div class="summary-row total"><span>Total</span><span>₹${total+shipping}</span></div>
        <button class="checkout-btn" onclick="showPage('checkout')">Proceed to Checkout →</button>
      </div>
    </div>`;
}

// ── CHECKOUT ──
function renderCheckoutSummary() {
  const total = getTotal();
  const shipping = total > 499 ? 0 : 49;
  document.getElementById('checkoutSummary').innerHTML = `
    ${cart.map(i=>`<div class="summary-row"><span>${i.name} ×${i.qty}</span><span>₹${i.price*i.qty}</span></div>`).join('')}
    <div class="summary-row"><span>Shipping</span><span>${shipping===0?'Free':'₹'+shipping}</span></div>
    <div class="summary-row total"><span>Total</span><span>₹${total+shipping}</span></div>`;
}

function placeOrder() {
  const name = document.getElementById('chkName').value.trim();
  const phone = document.getElementById('chkPhone').value.trim();
  const address = document.getElementById('chkAddress').value.trim();
  if(!name||!phone||!address) { showToast('Please fill in all required fields',''); return; }
  cart = [];
  updateCartCount();
  document.getElementById('page-checkout').innerHTML = `
    <div class="success-wrap">
      <div class="success-icon">🎉</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you, ${name}! Your herbs are on their way.<br>We'll send a confirmation to your phone shortly.</p>
      <button class="checkout-btn" style="max-width:200px;margin:auto;display:block" onclick="showPage('home')">Back to Home</button>
    </div>`;
  showToast('Order placed successfully! 🌿');
}

// ── PRODUCTS ──
function renderProduct(p, container) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img">${p.emoji}</div>
    <div class="product-info">
      <div class="product-tag">${p.tag}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <div class="product-price">₹${p.price}</div>
        <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`;
  card.addEventListener('click', () => openModal(p));
  container.appendChild(card);
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  grid.innerHTML = '';
  products.slice(0,4).forEach(p => renderProduct(p, grid));
}

function renderShop() {
  filterProducts();
}

function filterProducts() {
  const query = (document.getElementById('searchInput')?.value||'').toLowerCase();
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = '';
  products
    .filter(p => (currentFilter==='all'||p.cat===currentFilter) && p.name.toLowerCase().includes(query))
    .forEach(p => renderProduct(p, grid));
}

function setFilter(el, cat) {
  currentFilter = cat;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  filterProducts();
}

// ── MODAL ──
function openModal(p) {
  document.getElementById('modalImg').textContent = p.emoji;
  document.getElementById('modalTag').textContent = p.tag;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalDesc').textContent = p.fullDesc;
  document.getElementById('modalPrice').textContent = '₹' + p.price;
  document.getElementById('modalAddBtn').onclick = () => { addToCart(p.id); closeModal(); };
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal(e) {
  if(!e || e.target===document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
}

// ── AUTH ──
function renderAuthForm(mode) {
  const el = document.getElementById('authForm');
  document.getElementById('loginTab').classList.toggle('active', mode==='login');
  document.getElementById('signupTab').classList.toggle('active', mode==='signup');
  if(mode==='login') {
    el.innerHTML = `
      <div class="form-group"><label>Email</label><input type="email" placeholder="you@email.com"></div>
      <div class="form-group"><label>Password</label><input type="password" placeholder="Your password"></div>
      <button class="checkout-btn" onclick="showToast('Logged in successfully! 🌿')">Login</button>
      <p style="text-align:center;font-size:.85rem;color:var(--text-light);margin-top:16px">Forgot password? <a href="#" style="color:var(--green-mid)">Reset here</a></p>`;
  } else {
    el.innerHTML = `
      <div class="form-group"><label>Full Name</label><input type="text" placeholder="Your name"></div>
      <div class="form-group"><label>Email</label><input type="email" placeholder="you@email.com"></div>
      <div class="form-group"><label>Password</label><input type="password" placeholder="Create a password"></div>
      <button class="checkout-btn" onclick="showToast('Account created! Welcome to Tulsi 🌿')">Create Account</button>`;
  }
}

function switchAuth(mode) { renderAuthForm(mode); }

// ── INIT ──
renderFeatured();
renderShop();
updateCartCount();