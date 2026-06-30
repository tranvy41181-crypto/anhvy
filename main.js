// JavaScript Document
/* ===========================================================
   EMBER COFFEE - main.js
   Dữ liệu sản phẩm + tiện ích dùng chung (theme, giỏ hàng,...)
=========================================================== */

/* ---------- Danh sách sản phẩm ---------- */
const PRODUCTS = [
  // Cà phê pha máy / đồ uống
  { id: "espresso", name: "Espresso", cat: "Đồ uống", price: 39000, img: "images/espresso.jpg", desc: "Tinh chất cà phê đậm đặc, lớp crema vàng óng, hương vị mạnh mẽ." },
  { id: "americano", name: "Americano", cat: "Đồ uống", price: 45000, img: "images/americano.jpg", desc: "Espresso pha loãng cùng nước nóng, thanh và đậm đà." },
  { id: "black-coffee", name: "Cà Phê Đen", cat: "Đồ uống", price: 39000, img: "images/black coffee.jpg", desc: "Cà phê đen truyền thống, đậm vị, thơm nồng." },
  { id: "cappuccino", name: "Cappuccino", cat: "Đồ uống", price: 55000, img: "images/cappuccino.jpg", desc: "Espresso, sữa nóng và lớp bọt sữa mịn cân bằng hoàn hảo." },
  { id: "latte", name: "Latte", cat: "Đồ uống", price: 49000, img: "images/latte.jpg", desc: "Cà phê sữa kiểu Ý mềm mại, béo nhẹ, dễ uống." },
  { id: "milk coffe", name: "Cà Phê Sữa", cat: "Đồ uống", price: 45000, img: "images/milk coffe.jpg", desc: "Cà phê phin đậm đà hoà quyện sữa đặc ngọt ngào." },
  { id: "mocha", name: "Mocha", cat: "Đồ uống", price: 59000, img: "images/mocha.jpg", desc: "Espresso kết hợp socola và sữa, ngọt ngào quyến rũ." },
  { id: "cold brew", name: "Cold Brew Truyền Thống", cat: "Đồ uống", price: 55000, img: "images/cold brew.jpg", desc: "Ủ lạnh 18 giờ cho vị cà phê mượt, ít chua, sảng khoái." },
  { id: "cold brew milk", name: "Cold Brew Sữa Tươi", cat: "Đồ uống", price: 59000, img: "images/cold brew milk.jpg", desc: "Cold brew hoà cùng sữa tươi mát lạnh, ngọt dịu." },
  { id: "cold brew orang", name: "Cold Brew Cam", cat: "Đồ uống", price: 59000, img: "images/cold brew orang.jpg", desc: "Cold brew kết hợp cam tươi, chua ngọt thanh mát." },

  // Cà phê rang xay (túi)
  { id: "brazilsantos", name: "Brazil Santos", cat: "Cà phê hạt", price: 165000, img: "images/brazil santos.png", desc: "Hạt Brazil rang vừa, vị hạt dẻ, socola, hậu ngọt." },
  { id: "colombia supremo", name: "Colombia Supremo", cat: "Cà phê hạt", price: 175000, img: "images/colombia supremo.png", desc: "Cân bằng, hương caramel và trái cây, độ chua nhẹ nhàng." },
  { id: "Ethiopia Yirgacheffe", name: "Ethiopia Yirgacheffe", cat: "Cà phê hạt", price: 195000, img: "images/Ethiopia Yirgacheffe.png", desc: "Hương hoa, cam chanh tươi sáng, hậu vị trà tinh tế." },
  { id: "Sumatra Mandheling", name: "Sumatra Mandheling", cat: "Cà phê hạt", price: 185000, img: "images/Sumatra Mandheling.png", desc: "Body dày, vị đất và gia vị, ít chua, đậm sâu." },
  { id: "House Espresso Blend", name: "House Espresso Blend", cat: "Cà phê hạt", price: 169000, img: "images/House Espresso Blend.png", desc: "Blend đặc trưng của Ember, hoàn hảo cho mọi tách espresso." },

  // Bánh ngọt / cookies
  { id: "almond biscotti", name: "Almond Biscotti", cat: "Bánh ngọt", price: 35000, img: "images/almond biscotti.png", desc: "Bánh biscotti hạnh nhân giòn rụm, hợp nhâm nhi cùng cà phê." },
  { id: "butter cookies", name: "Butter Cookies", cat: "Bánh ngọt", price: 49000, img: "images/butter cookies.png", desc: "Bánh quy bơ thơm lừng, tan trong miệng." },
  { id: "Danish Butter Cookies", name: "Danish Butter Cookies", cat: "Bánh ngọt", price: 89000, img: "images/Danish Butter Cookies.png", desc: "Hộp bánh quy bơ Đan Mạch sang trọng làm quà tặng." },
  { id: "madeleine", name: "Madeleine", cat: "Bánh ngọt", price: 42000, img: "images/madeleine.jpg", desc: "Bánh vỏ sò mềm xốp, thơm bơ và vani." },
  { id: "tiramisu", name: "Tiramisu", cat: "Bánh ngọt", price: 55000, img: "images/tiramisu.jpg", desc: "Bánh Ý kinh điển với cà phê, mascarpone và cacao." },

  // Combo giảm giá
  { id: "combo-1", name: "Combo Premium", cat: "Combo", price: 320000, oldPrice: 376000, img: "images/combo giamgia.png", desc: "Bộ 3 gói cà phê đặc sản, tiết kiệm 15%." },
  { id: "combo-2", name: "Combo Good Morning", cat: "Combo", price: 199000, oldPrice: 234000, img: "images/combo giamgia2.png", desc: "Cà phê + bánh quy cho buổi sáng trọn vẹn, giảm 15%." },
  { id: "combo-3", name: "Combo Work From Home", cat: "Combo", price: 259000, oldPrice: 315000, img: "images/combo giamgia3.png", desc: "Cà phê pha sẵn cả tuần làm việc tại nhà, giảm 18%." },
  { id: "combo-4", name: "Combo Gift Box", cat: "Combo", price: 359000, oldPrice: 479000, img: "images/combo giamgia4.png", desc: "Hộp quà cao cấp cà phê + cookies, giảm 25%." },
]

/* ---------- Tiện ích ---------- */
function formatVND(n) {
  return n.toLocaleString("vi-VN") + "đ"
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id)
}

/* ---------- Giỏ hàng (localStorage) ---------- */
const CART_KEY = "ember_cart"

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || []
  } catch {
    return []
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  updateCartCount()
  document.dispatchEvent(new Event("cart:updated"))
}

function addToCart(id, qty = 1) {
  const cart = getCart()
  const item = cart.find((i) => i.id === id)
  if (item) {
    item.qty += qty
  } else {
    cart.push({ id, qty })
  }
  saveCart(cart)
  const p = getProductById(id)
  showToast(`Đã thêm "${p ? p.name : "sản phẩm"}" vào giỏ`)
}

function cartTotalCount() {
  return getCart().reduce((s, i) => s + i.qty, 0)
}

function updateCartCount() {
  const count = cartTotalCount()
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = count
    el.style.display = count > 0 ? "flex" : "none"
  })
}

/* ---------- Tài khoản (localStorage) ---------- */
function getUser() {
  try {
    return JSON.parse(localStorage.getItem("ember_user"))
  } catch {
    return null
  }
}

/* ---------- Toast ---------- */
let toastTimer
function showToast(text) {
  let el = document.querySelector(".toast")
  if (!el) {
    el = document.createElement("div")
    el.className = "toast"
    document.body.appendChild(el)
  }
  el.textContent = text
  el.classList.add("show")
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200)
}

/* ---------- Theme sáng / tối ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme)
  localStorage.setItem("ember_theme", theme)
  document.querySelectorAll(".theme-toggle .sun").forEach((s) => (s.style.display = theme === "light" ? "none" : "block"))
  document.querySelectorAll(".theme-toggle .moon").forEach((m) => (m.style.display = theme === "light" ? "block" : "none"))
}

function initTheme() {
  const saved = localStorage.getItem("ember_theme") || "dark"
  applyTheme(saved)
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark"
  applyTheme(current === "dark" ? "light" : "dark")
}

/* ---------- Header / Footer dùng chung ---------- */
function renderHeader(activePage) {
  const header = document.getElementById("site-header")
  if (!header) return
  const links = [
    { href: "index.html", label: "Trang Chủ", key: "index" },
    { href: "sanpham.html", label: "Sản Phẩm", key: "sanpham" },
    { href: "khuyenmai.html", label: "Khuyến Mãi", key: "khuyenmai" },
    { href: "gioithieu.html", label: "Giới Thiệu", key: "gioithieu" },
    { href: "lienhe.html", label: "Liên Hệ", key: "lienhe" },
  ]
  header.innerHTML = `
    <div class="container nav">
      <a class="logo" href="index.html">
        <img src="images/logo.jpg" alt="Logo Ember Coffee" />
        <span>EMBER<b> COFFEE</b></span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${links
          .map((l) => `<li><a href="${l.href}" class="${activePage === l.key ? "active" : ""}">${l.label}</a></li>`)
          .join("")}
      </ul>
      <div class="nav-actions">
        <button class="icon-btn theme-toggle" id="theme-toggle" aria-label="Chuyển chế độ sáng tối" title="Sáng / Tối">
          <svg class="sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          <svg class="moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        </button>
        <a class="icon-btn" href="taikhoan.html" aria-label="Tài khoản" title="Tài khoản">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
        </a>
        <a class="icon-btn" href="giohang.html" aria-label="Giỏ hàng" title="Giỏ hàng">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 12.6a1 1 0 0 0 1 .8h9.4a1 1 0 0 0 1-.8L21 7H6"/></svg>
          <span class="cart-count">0</span>
        </a>
        <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
    </div>
  `
}

function renderFooter() {
  const footer = document.getElementById("site-footer")
  if (!footer) return
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="index.html" style="margin-bottom:14px">
            <img src="images/logo.jpg" alt="Logo Ember Coffee" />
            <span>EMBER<b> COFFEE</b></span>
          </a>
          <p class="muted" style="font-size:.9rem">Made simple. Made for you. Cà phê đặc sản rang xay mỗi ngày, mang hơi ấm đến từng khoảnh khắc của bạn.</p>
        </div>
        <div>
          <h4>Khám phá</h4>
          <ul>
            <li><a href="index.html">Trang chủ</a></li>
            <li><a href="sanpham.html">Sản phẩm</a></li>
            <li><a href="khuyenmai.html">Khuyến mãi</a></li>
            <li><a href="gioithieu.html">Giới thiệu</a></li>
          </ul>
        </div>
        <div>
          <h4>Hỗ trợ</h4>
          <ul>
            <li><a href="lienhe.html">Liên hệ</a></li>
            <li><a href="taikhoan.html">Tài khoản</a></li>
            <li><a href="giohang.html">Giỏ hàng</a></li>
            <li><a href="#">Chính sách giao hàng</a></li>
          </ul>
        </div>
        <div>
          <h4>Liên hệ</h4>
          <ul>
            <li class="muted">634 Trần phú, TP.HCM</li>
            <li><a href="tel:0934517152">Hotline: 0924517152</a></li>
            <li><a href="mailto:tranvy41181@gmail.com">tranvy41181@gmail.com</a></li>
            <li class="muted">Mở cửa: 7:00 - 22:00</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">© ${new Date().getFullYear()} Ember Coffee. T25- TRẦN NGỌC ANH VY.</div>
    </div>
  `
}

/* ---------- Khởi tạo chung ---------- */
function initLayout(activePage) {
  initTheme()
  renderHeader(activePage)
  renderFooter()
  updateCartCount()

  const themeBtn = document.getElementById("theme-toggle")
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme)
  // đồng bộ icon theme sau khi render header
  applyTheme(localStorage.getItem("ember_theme") || "dark")

  const menuBtn = document.getElementById("menu-toggle")
  const navLinks = document.getElementById("nav-links")
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"))
  }
}

/* tạo thẻ sản phẩm dùng lại nhiều nơi */
function productCardHTML(p) {
  const priceHTML = p.oldPrice
    ? `<span><span class="price-old">${formatVND(p.oldPrice)}</span><span class="price">${formatVND(p.price)}</span></span>`
    : `<span class="price">${formatVND(p.price)}</span>`
  const badge = p.oldPrice ? `<span class="badge">Giảm giá</span>` : ""
  return `
    <article class="product-card">
      <a class="product-thumb" href="chitiet.html?id=${p.id}">
        ${badge}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </a>
      <div class="product-body">
        <span class="product-cat">${p.cat}</span>
        <a class="product-title" href="chitiet.html?id=${p.id}">${p.name}</a>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          ${priceHTML}
          <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">Thêm</button>
        </div>
      </div>
    </article>
  `
}
