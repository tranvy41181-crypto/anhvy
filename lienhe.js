// JavaScript Document
/* ===========================================================
   EMBER COFFEE - lienhe.js
   Xử lý biểu mẫu liên hệ (demo)
=========================================================== */
;(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form")
    if (!form) return
    form.addEventListener("submit", (e) => {
      e.preventDefault()
      if (!form.checkValidity()) return form.reportValidity()
      showToast("Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm nhất.")
      form.reset()
    })
  })
})()
