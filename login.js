// login.js – with multi-language support
document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const usernameEl = document.getElementById("username");
  const passwordEl = document.getElementById("password");
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const showPass = document.getElementById("showPass");
  const messageEl = document.getElementById("message");

  const sessionBox = document.getElementById("sessionBox");
  const sessionUserEl = document.getElementById("sessionUser");
  const continueBtn = document.getElementById("continueBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const switchBtn = document.getElementById("switchBtn");
  const authCard = document.getElementById("authCard");

  // Helper to get translated messages
  function t(key) {
    return typeof getTranslation === 'function' ? getTranslation(key) : key;
  }

  // Helpers
  function showMessage(textKey = "", type = "info") {
    const text = textKey ? t(textKey) : "";
    messageEl.textContent = text;
    if (!text) {
      messageEl.style.color = "";
      return;
    }
    messageEl.style.color =
      type === "error"
        ? "#dc2626"
        : type === "success"
        ? "#059669"
        : "#111827";
  }

  function base64EncodeUnicode(str) {
    try {
      return btoa(unescape(encodeURIComponent(str)));
    } catch (e) {
      let s = "";
      for (let i = 0; i < str.length; i++)
        s += String.fromCharCode(str.charCodeAt(i) & 0xff);
      return btoa(s);
    }
  }

  async function hashPassword(password) {
    try {
      if (
        window.crypto &&
        window.crypto.subtle &&
        typeof window.crypto.subtle.digest === "function"
      ) {
        const enc = new TextEncoder();
        const data = enc.encode(password);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      } else {
        return "b64:" + base64EncodeUnicode(password);
      }
    } catch (e) {
      return "b64:" + base64EncodeUnicode(password);
    }
  }

  function loadUsers() {
    try {
      const raw = localStorage.getItem("users");
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed !== null ? parsed : {};
    } catch (e) {
      console.warn("Failed to parse users from localStorage:", e);
      return {};
    }
  }

  function saveUsers(u) {
    try {
      localStorage.setItem("users", JSON.stringify(u));
      return true;
    } catch (e) {
      console.error("Failed to save users:", e);
      messageEl.textContent = "Unable to save account (storage error).";
      messageEl.style.color = "#dc2626";
      return false;
    }
  }

  // Session UI
  function refreshSessionUI() {
    const current = localStorage.getItem("currentUser");
    if (current) {
      sessionUserEl.textContent = current;
      sessionBox.style.display = "block";
      if (authCard) authCard.style.display = "none";
      showMessage("");
    } else {
      sessionBox.style.display = "none";
      if (authCard) authCard.style.display = "block";
    }
  }

  // Utility to disable/enable action buttons during async ops
  function setBusy(isBusy) {
    [loginBtn, registerBtn, continueBtn, logoutBtn, switchBtn].forEach((el) => {
      if (!el) return;
      el.disabled = !!isBusy;
      el.style.opacity = isBusy ? "0.6" : "";
    });
  }

  // Register – auto-login after register
  async function registerUser() {
    try {
      setBusy(true);
      const username = usernameEl.value.trim();
      const password = passwordEl.value;

      if (!username || !password) {
        showMessage("enterCredentials", "error");
        return;
      }
      if (username.length < 2) {
        showMessage("usernameTooShort", "error");
        return;
      }
      if (/\s/.test(username)) {
        showMessage("usernameNoSpaces", "error");
        return;
      }
      if (password.length < 4) {
        showMessage("passwordTooShort", "error");
        return;
      }

      const users = loadUsers();
      if (users[username]) {
        showMessage("usernameExists", "error");
        return;
      }

      showMessage("creatingAccount", "info");
      const pwdHash = await hashPassword(password);
      users[username] = {
        passwordHash: pwdHash,
        profile: null,
        createdAt: new Date().toISOString(),
      };
      if (!saveUsers(users)) return;

      // auto-login
      localStorage.setItem("currentUser", username);
      showMessage("registeredSuccess", "success");

      setTimeout(() => {
        window.location.href = "home.html";
      }, 400);
    } finally {
      setBusy(false);
    }
  }

  // Login
  async function loginUser() {
    try {
      setBusy(true);
      const username = usernameEl.value.trim();
      const password = passwordEl.value;
      if (!username || !password) {
        showMessage("enterCredentials", "error");
        return;
      }

      const users = loadUsers();
      const stored = users[username];
      if (!stored) {
        showMessage("userNotFound", "error");
        return;
      }

      showMessage("signingIn", "info");

      if (stored.password) {
        if (password === stored.password) {
          const newHash = await hashPassword(password);
          users[username].passwordHash = newHash;
          delete users[username].password;
          saveUsers(users);
          localStorage.setItem("currentUser", username);
          showMessage("loginSuccess", "success");
          setTimeout(() => (window.location.href = "home.html"), 300);
          return;
        } else {
          showMessage("invalidCredentials", "error");
          return;
        }
      }

      if (!stored.passwordHash) {
        messageEl.textContent = "User record corrupted. Please re-register.";
        messageEl.style.color = "#dc2626";
        return;
      }

      const pwdHash = await hashPassword(password);
      if (pwdHash === stored.passwordHash) {
        localStorage.setItem("currentUser", username);
        showMessage("loginSuccess", "success");
        setTimeout(() => (window.location.href = "home.html"), 300);
      } else {
        showMessage("invalidPassword", "error");
      }
    } finally {
      setBusy(false);
    }
  }

  // Continue as logged-in user
  function continueAsUser() {
    window.location.href = "home.html";
  }

  // Logout (clear session)
  function logout() {
    localStorage.removeItem("currentUser");
    refreshSessionUI();
    showMessage("loggedOut", "info");
  }

  // Switch account
  function switchAccount() {
    localStorage.removeItem("currentUser");
    refreshSessionUI();
    if (usernameEl) usernameEl.focus();
  }

  // Event bindings
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    loginUser();
  });
  registerBtn.addEventListener("click", (e) => {
    e.preventDefault();
    registerUser();
  });
  continueBtn.addEventListener("click", (e) => {
    e.preventDefault();
    continueAsUser();
  });
  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();
    logout();
  });
  switchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    switchAccount();
  });

  // Show/hide password
  showPass.addEventListener("change", () => {
    passwordEl.type = showPass.checked ? "text" : "password";
  });

  // Enter key triggers login
  passwordEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      loginUser();
    }
  });

  if (usernameEl) usernameEl.focus();
  refreshSessionUI();
});