// JavaScript Document
/* ===========================================================
   EMBER COFFEE - sanpham.js
   Lọc / tìm kiếm / sắp xếp danh sách sản phẩm
=========================================================== */
;(() => {
  const CATS = ["Tất cả", "Đồ uống", "Cà phê hạt", "Bánh ngọt", "Combo"]
  let activeCat = "Tất cả"

  function getParam(name) {
    return new URLSearchParams(location.search).get(name)
  }

  function render() {
    const grid = document.getElementById("product-grid")
    const empty = document.getElementById("empty-state")
    const countEl = document.getElementById("result-count")
    const term = (document.getElementById("search").value || "").toLowerCase().trim()
    const sort = document.getElementById("sort").value

    let list = PRODUCTS.filter((p) => activeCat === "Tất cả" || p.cat === activeCat)
    if (term) {
      list = list.filter((p) => p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term))
    }
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === "high") list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"))

    grid.innerHTML = list.map(productCardHTML).join("")
    empty.hidden = list.length > 0
    countEl.textContent = `${list.length} sản phẩm`
  }

  function renderFilters() {
    const wrap = document.getElementById("filters")
    wrap.innerHTML = CATS.map(
      (c) => `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`,
    ).join("")
    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat
        renderFilters()
        render()
      })
    })
  }

  document.addEventListener("DOMContentLoaded", () => {
    const catParam = getParam("cat")
    if (catParam && CATS.includes(catParam)) activeCat = catParam
    renderFilters()
    render()
    document.getElementById("search").addEventListener("input", render)
    document.getElementById("sort").addEventListener("change", render)
  })
})()
