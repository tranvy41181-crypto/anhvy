// JavaScript Document
/* ===========================================================
   EMBER COFFEE - chitiet.js
   Hiển thị chi tiết 1 sản phẩm theo ?id=
=========================================================== */
;(() => {
  function getId() {
    return new URLSearchParams(location.search).get("id")
  }

  function render() {
    const id = getId()
    const p = getProductById(id)
    const wrap = document.getElementById("detail")

    if (!p) {
      wrap.innerHTML = `<div class="empty-state">Không tìm thấy sản phẩm. <a href="sanpham.html">Quay lại cửa hàng</a></div>`
      return
    }

    document.title = `${p.name} - Ember Coffee`
    document.getElementById("bc-name").textContent = p.name

    const priceHTML = p.oldPrice
      ? `<span class="price-old">${formatVND(p.oldPrice)}</span> <span class="price price-lg">${formatVND(p.price)}</span>`
      : `<span class="price price-lg">${formatVND(p.price)}</span>`

    wrap.innerHTML = `
      <div class="detail-media">
        ${p.oldPrice ? '<span class="badge">Giảm giá</span>' : ""}
        <img src="${p.img}" alt="${p.name}" />
      </div>
      <div class="detail-info">
        <span class="product-cat">${p.cat}</span>
        <h1>${p.name}</h1>
        <div class="detail-rating">★★★★★ <span class="muted">(128 đánh giá)</span></div>
        <div class="detail-price">${priceHTML}</div>
        <p class="detail-desc">${p.desc}</p>
        <ul class="detail-bullets">
          <li>Rang xay thủ công, đảm bảo độ tươi mới</li>
          <li>Đóng gói kỹ lưỡng, bảo quản hương vị</li>
          <li>Đổi trả trong 7 ngày nếu không hài lòng</li>
        </ul>
        <div class="qty-row">
          <div class="qty">
            <button type="button" id="dec" aria-label="Giảm">−</button>
            <input type="text" id="qty" value="1" inputmode="numeric" aria-label="Số lượng" />
            <button type="button" id="inc" aria-label="Tăng">+</button>
          </div>
          <button class="btn btn-primary" id="add-btn">Thêm vào giỏ</button>
          <a class="btn btn-ghost" id="buy-btn" href="giohang.html">Mua ngay</a>
        </div>
      </div>
    `

    const qtyEl = wrap.querySelector("#qty")
    const getQ = () => Math.max(1, parseInt(qtyEl.value) || 1)
    wrap.querySelector("#dec").addEventListener("click", () => (qtyEl.value = Math.max(1, getQ() - 1)))
    wrap.querySelector("#inc").addEventListener("click", () => (qtyEl.value = getQ() + 1))
    qtyEl.addEventListener("input", () => (qtyEl.value = qtyEl.value.replace(/[^0-9]/g, "")))
    wrap.querySelector("#add-btn").addEventListener("click", () => addToCart(p.id, getQ()))
    wrap.querySelector("#buy-btn").addEventListener("click", () => addToCart(p.id, getQ()))

    // liên quan: cùng danh mục
    const related = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4)
    document.getElementById("related-grid").innerHTML = related.map(productCardHTML).join("")
  }

  document.addEventListener("DOMContentLoaded", render)
})()
