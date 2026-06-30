// JavaScript Document
/* ===========================================================
   EMBER COFFEE - giohang.js
   Hiển thị & quản lý giỏ hàng
=========================================================== */
;(() => {
  const SHIP_FEE = 25000
  const FREE_SHIP = 300000

  function calcSubtotal(cart) {
    return cart.reduce((s, i) => {
      const p = getProductById(i.id)
      return s + (p ? p.price * i.qty : 0)
    }, 0)
  }

  function render() {
    const cart = getCart()
    const itemsWrap = document.getElementById("cart-items")
    const empty = document.getElementById("cart-empty")
    const summary = document.getElementById("cart-summary")

    if (cart.length === 0) {
      itemsWrap.innerHTML = ""
      empty.hidden = false
      summary.style.display = "none"
      document.getElementById("checkout-btn").classList.add("disabled")
      return
    }
    empty.hidden = true
    summary.style.display = ""

    itemsWrap.innerHTML = cart
      .map((i) => {
        const p = getProductById(i.id)
        if (!p) return ""
        return `
        <div class="cart-item" data-id="${p.id}">
          <a href="chitiet.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" /></a>
          <div class="cart-item-info">
            <a class="cart-item-name" href="chitiet.html?id=${p.id}">${p.name}</a>
            <span class="product-cat">${p.cat}</span>
            <span class="price">${formatVND(p.price)}</span>
          </div>
          <div class="qty">
            <button type="button" class="dec" aria-label="Giảm">−</button>
            <input type="text" class="qty-input" value="${i.qty}" inputmode="numeric" aria-label="Số lượng" />
            <button type="button" class="inc" aria-label="Tăng">+</button>
          </div>
          <div class="cart-item-total">${formatVND(p.price * i.qty)}</div>
          <button class="remove-btn" aria-label="Xoá">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/></svg>
          </button>
        </div>`
      })
      .join("")

    const subtotal = calcSubtotal(cart)
    const ship = subtotal >= FREE_SHIP || subtotal === 0 ? 0 : SHIP_FEE
    document.getElementById("sum-subtotal").textContent = formatVND(subtotal)
    document.getElementById("sum-ship").textContent = ship === 0 ? "Miễn phí" : formatVND(ship)
    document.getElementById("sum-total").textContent = formatVND(subtotal + ship)

    bindEvents()
  }

  function changeQty(id, qty) {
    const cart = getCart()
    const item = cart.find((i) => i.id === id)
    if (!item) return
    item.qty = Math.max(1, qty)
    saveCart(cart)
  }

  function removeItem(id) {
    saveCart(getCart().filter((i) => i.id !== id))
  }

  function bindEvents() {
    document.querySelectorAll(".cart-item").forEach((row) => {
      const id = row.dataset.id
      const input = row.querySelector(".qty-input")
      row.querySelector(".dec").addEventListener("click", () => changeQty(id, (parseInt(input.value) || 1) - 1))
      row.querySelector(".inc").addEventListener("click", () => changeQty(id, (parseInt(input.value) || 1) + 1))
      input.addEventListener("change", () => changeQty(id, parseInt(input.value) || 1))
      row.querySelector(".remove-btn").addEventListener("click", () => removeItem(id))
    })
  }

  document.addEventListener("DOMContentLoaded", render)
  document.addEventListener("cart:updated", render)
})()
