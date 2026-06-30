// JavaScript Document
/* ===========================================================
   EMBER COFFEE - thanhtoan.js
   Tóm tắt đơn hàng + xử lý đặt hàng
=========================================================== */
;(() => {
  const SHIP_FEE = 25000
  const FREE_SHIP = 300000

  function renderSummary() {
    const cart = getCart()
    const wrap = document.getElementById("order-items")

    if (cart.length === 0) {
      document.getElementById("checkout-layout").innerHTML =
        '<p class="empty-state">Giỏ hàng trống. <a href="sanpham.html">Tiếp tục mua sắm →</a></p>'
      return
    }

    let subtotal = 0
    wrap.innerHTML = cart
      .map((i) => {
        const p = getProductById(i.id)
        if (!p) return ""
        subtotal += p.price * i.qty
        return `
        <div class="order-item">
          <img src="${p.img}" alt="${p.name}" />
          <div><span class="order-item-name">${p.name}</span><span class="muted">x${i.qty}</span></div>
          <span class="price">${formatVND(p.price * i.qty)}</span>
        </div>`
      })
      .join("")

    const ship = subtotal >= FREE_SHIP ? 0 : SHIP_FEE
    document.getElementById("sum-subtotal").textContent = formatVND(subtotal)
    document.getElementById("sum-ship").textContent = ship === 0 ? "Miễn phí" : formatVND(ship)
    document.getElementById("sum-total").textContent = formatVND(subtotal + ship)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    if (getCart().length === 0) {
      showToast("Giỏ hàng đang trống")
      return
    }
    const code = "EMB" + Date.now().toString().slice(-6)
    saveCart([])
    document.getElementById("checkout-layout").hidden = true
    document.getElementById("order-success").hidden = false
    document.getElementById("order-code").textContent = code
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSummary()
    const form = document.getElementById("checkout-form")
    if (form) form.addEventListener("submit", handleSubmit)

    // điền sẵn thông tin nếu đã đăng nhập
    const user = getUser()
    if (user && form) {
      if (user.name) form.name.value = user.name
      if (user.email) form.email.value = user.email
    }
  })
})()
