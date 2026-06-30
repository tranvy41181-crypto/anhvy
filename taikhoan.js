// JavaScript Document
/* ===========================================================
   EMBER COFFEE - taikhoan.js
   Đăng nhập / đăng ký (demo, lưu localStorage)
=========================================================== */
;(() => {
  const USER_KEY = "ember_user"

  function setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
  function clearUser() {
    localStorage.removeItem(USER_KEY)
  }

  function renderState() {
    const user = getUser()
    const authWrap = document.getElementById("auth-wrap")
    const panel = document.getElementById("account-panel")

    if (user) {
      authWrap.hidden = true
      panel.hidden = false
      document.getElementById("account-title").textContent = "Xin chào, " + (user.name || "bạn")
      document.getElementById("account-name").textContent = user.name || "Khách hàng"
      document.getElementById("account-email").textContent = user.email || ""
      document.getElementById("account-avatar").textContent = (user.name || "E").charAt(0).toUpperCase()
    } else {
      authWrap.hidden = false
      panel.hidden = true
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderState()

    // chuyển tab
    const tabs = document.querySelectorAll(".auth-tab")
    const loginForm = document.getElementById("login-form")
    const registerForm = document.getElementById("register-form")
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"))
        tab.classList.add("active")
        const isLogin = tab.dataset.tab === "login"
        loginForm.hidden = !isLogin
        registerForm.hidden = isLogin
      })
    })

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()
      if (!loginForm.checkValidity()) return loginForm.reportValidity()
      const email = loginForm.email.value.trim()
      setUser({ name: email.split("@")[0], email })
      showToast("Đăng nhập thành công")
      renderState()
    })

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault()
      if (!registerForm.checkValidity()) return registerForm.reportValidity()
      setUser({
        name: registerForm.name.value.trim(),
        email: registerForm.email.value.trim(),
      })
      showToast("Tạo tài khoản thành công")
      renderState()
    })

    document.getElementById("logout-btn").addEventListener("click", () => {
      clearUser()
      showToast("Đã đăng xuất")
      renderState()
    })
  })
})()
