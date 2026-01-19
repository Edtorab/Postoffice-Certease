// user.js - User Profile Form Logic

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("userForm");
  const clearBtn = document.getElementById("clearBtn");
  const messageEl = document.getElementById("formMessage");

  const fullNameEl = document.getElementById("fullName");
  const aadharEl = document.getElementById("aadhar");
  const mobileEl = document.getElementById("mobile");
  const emailEl = document.getElementById("email");
  const addressEl = document.getElementById("address");

  loadProfile();

  function showMessage(text, type = "info") {
    messageEl.textContent = text;
    messageEl.style.padding = text ? "12px" : "0";
    messageEl.style.color = type === "error" ? "#dc2626" : type === "success" ? "#059669" : "#111827";
    messageEl.style.background = type === "error" ? "#fee" : type === "success" ? "#efe" : "#eef";
    messageEl.style.border = `1px solid ${type === "error" ? "#fcc" : type === "success" ? "#cfc" : "#ccf"}`;
    messageEl.style.borderRadius = "8px";
  }

  aadharEl.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 12) value = value.slice(0, 12);
    
    if (value.length > 8) {
      value = value.slice(0, 4) + "-" + value.slice(4, 8) + "-" + value.slice(8);
    } else if (value.length > 4) {
      value = value.slice(0, 4) + "-" + value.slice(4);
    }
    
    e.target.value = value;
  });

  mobileEl.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const fullName = fullNameEl.value.trim();
    const aadhar = aadharEl.value.replace(/\D/g, "");
    const mobile = mobileEl.value.trim();
    const email = emailEl.value.trim();
    const address = addressEl.value.trim();

    if (!fullName) {
      showMessage("Please enter your full name", "error");
      fullNameEl.focus();
      return;
    }

    if (fullName.length < 3) {
      showMessage("Full name must be at least 3 characters", "error");
      fullNameEl.focus();
      return;
    }

    if (aadhar && aadhar.length !== 12) {
      showMessage("Aadhar number must be 12 digits", "error");
      aadharEl.focus();
      return;
    }

    if (!mobile) {
      showMessage("Please enter mobile number", "error");
      mobileEl.focus();
      return;
    }

    if (mobile.length !== 10) {
      showMessage("Mobile number must be 10 digits", "error");
      mobileEl.focus();
      return;
    }

    if (email && !isValidEmail(email)) {
      showMessage("Please enter a valid email address", "error");
      emailEl.focus();
      return;
    }

    const profile = {
      fullName,
      aadhar: aadharEl.value,
      mobile,
      email,
      address,
      savedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("userProfile", JSON.stringify(profile));
      showMessage("✅ Profile saved successfully!", "success");
      
      setTimeout(() => {
        showMessage("");
      }, 3000);
    } catch (e) {
      console.error("Failed to save profile:", e);
      showMessage("Failed to save profile. Storage error.", "error");
    }
  });

  clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all form data?")) {
      form.reset();
      showMessage("Form cleared", "info");
      setTimeout(() => showMessage(""), 2000);
    }
  });

  function loadProfile() {
    try {
      const saved = localStorage.getItem("userProfile");
      if (!saved) return;

      const profile = JSON.parse(saved);
      
      fullNameEl.value = profile.fullName || "";
      aadharEl.value = profile.aadhar || "";
      mobileEl.value = profile.mobile || "";
      emailEl.value = profile.email || "";
      addressEl.value = profile.address || "";

      showMessage("Previous profile loaded", "info");
      setTimeout(() => showMessage(""), 2000);
    } catch (e) {
      console.error("Failed to load profile:", e);
    }
  }

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
});