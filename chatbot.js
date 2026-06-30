// JavaScript Document
/* ===========================================================
   EMBER COFFEE - chatbot.js
   Chatbot tư vấn đơn giản (rule-based) gắn nổi mọi trang
=========================================================== */
;(() => {
  const QUICK = [
    "Giờ mở cửa?",
    "Có giao hàng không?",
    "Gợi ý cà phê",
    "Khuyến mãi hôm nay",
  ]

  function botReply(text) {
    const t = text.toLowerCase()
    if (t.includes("mở cửa") || t.includes("giờ")) {
      return "Ember Coffee mở cửa mỗi ngày từ 7:00 đến 22:00, kể cả cuối tuần nhé!"
    }
    if (t.includes("giao") || t.includes("ship")) {
      return "Bên mình giao hàng toàn quốc. Miễn phí giao cho đơn từ 300.000đ trong nội thành TP.HCM."
    }
    if (t.includes("khuyến mãi") || t.includes("giảm") || t.includes("sale")) {
      return "Hôm nay có nhiều Combo giảm đến 25%! Bạn xem ở trang Khuyến Mãi nha: khuyenmai.html"
    }
    if (t.includes("gợi ý") || t.includes("ngon") || t.includes("nên") || t.includes("cà phê")) {
      return "Nếu thích đậm đà, hãy thử Espresso hoặc Cà Phê Đen. Thích nhẹ nhàng thì Latte hoặc Cold Brew Sữa Tươi rất hợp đó!"
    }
    if (t.includes("ship") || t.includes("phí")) {
      return "Phí giao hàng từ 15.000đ tuỳ khu vực, miễn phí cho đơn từ 300.000đ nội thành."
    }
    if (t.includes("hạt") || t.includes("rang")) {
      return "Cà phê hạt của Ember gồm Brazil Santos, Colombia Supremo, Ethiopia Yirgacheffe, Sumatra Mandheling và House Espresso Blend."
    }
    if (t.includes("chào") || t.includes("hi") || t.includes("hello")) {
      return "Chào bạn! Mình là trợ lý của Ember Coffee. Mình có thể giúp gì cho bạn hôm nay?"
    }
    if (t.includes("cảm ơn") || t.includes("thanks")) {
      return "Rất vui được hỗ trợ bạn. Chúc bạn một ngày thật ấm áp cùng Ember Coffee!"
    }
    return "Cảm ơn bạn đã nhắn tin! Bạn có thể hỏi về giờ mở cửa, giao hàng, khuyến mãi hoặc gợi ý đồ uống. Hoặc gọi hotline 1900 1234 56 nhé."
  }

  function init() {
    const wrap = document.createElement("div")
    wrap.className = "chatbot"
    wrap.innerHTML = `
      <button class="chatbot-toggle" id="cb-toggle" aria-label="Mở chatbot">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      </button>
      <div class="chatbot-panel" id="cb-panel" hidden>
        <div class="chatbot-head">
          <div class="chatbot-head-info">
            <img src="images/logo.png" alt="Ember" />
            <div>
              <strong>Ember Assistant</strong>
              <span>Thường trả lời ngay</span>
            </div>
          </div>
          <button class="icon-btn" id="cb-close" aria-label="Đóng">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="chatbot-body" id="cb-body"></div>
        <div class="chatbot-quick" id="cb-quick"></div>
        <form class="chatbot-input" id="cb-form">
          <input type="text" id="cb-text" placeholder="Nhập tin nhắn..." autocomplete="off" />
          <button class="btn btn-primary btn-sm" type="submit">Gửi</button>
        </form>
      </div>
    `
    document.body.appendChild(wrap)

    const panel = wrap.querySelector("#cb-panel")
    const body = wrap.querySelector("#cb-body")
    const quick = wrap.querySelector("#cb-quick")
    const form = wrap.querySelector("#cb-form")
    const input = wrap.querySelector("#cb-text")

    function addMsg(text, who) {
      const m = document.createElement("div")
      m.className = "cb-msg " + who
      m.textContent = text
      body.appendChild(m)
      body.scrollTop = body.scrollHeight
    }

    function botSay(text) {
      setTimeout(() => addMsg(text, "bot"), 350)
    }

    function send(text) {
      if (!text.trim()) return
      addMsg(text, "user")
      botSay(botReply(text))
    }

    QUICK.forEach((q) => {
      const b = document.createElement("button")
      b.type = "button"
      b.textContent = q
      b.addEventListener("click", () => send(q))
      quick.appendChild(b)
    })

    form.addEventListener("submit", (e) => {
      e.preventDefault()
      if (e.nativeEvent && e.nativeEvent.isComposing) return
      send(input.value)
      input.value = ""
    })

    wrap.querySelector("#cb-toggle").addEventListener("click", () => {
      const open = !panel.hidden
      panel.hidden = open
      if (!open && body.childElementCount === 0) {
        botSay("Chào bạn! Mình là trợ lý của Ember Coffee. Mình có thể giúp gì cho bạn?")
      }
    })
    wrap.querySelector("#cb-close").addEventListener("click", () => (panel.hidden = true))
  }

  document.addEventListener("DOMContentLoaded", init)
})()
