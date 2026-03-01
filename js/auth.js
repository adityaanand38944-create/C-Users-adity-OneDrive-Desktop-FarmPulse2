// =============================
// TAB SWITCHING
// =============================
function switchAuthTab(tab) {
  const loginTab = document.getElementById("login-tab");
  const signupTab = document.getElementById("signup-tab");

  if (!loginTab || !signupTab) return;

  if (tab === "signup") {
    loginTab.classList.remove("active");
    signupTab.classList.add("active");
  } else {
    signupTab.classList.remove("active");
    loginTab.classList.add("active");
  }
}


// =============================
// LOGIN HANDLER
// =============================
document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = this.querySelector("input[type='email']").value;
      const password = this.querySelector("input[type='password']").value;

      // Basic Validation
      if (!email || !password) {
        alert("Please fill all fields.");
        return;
      }

      // Demo Login Logic
      if (email === "admin@farmpulse.com" && password === "123456") {
        alert("Login Successful ✅");
        
        // Store login session
        localStorage.setItem("adminLoggedIn", "true");

        // Example redirect (you can create admin-dashboard.html later)
        loadPage("home");
      } else {
        alert("Invalid credentials ❌");
      }
    });
  }

});


// =============================
// LOGOUT FUNCTION (Future Use)
// =============================
function logoutAdmin() {
  localStorage.removeItem("adminLoggedIn");
  alert("Logged out successfully.");
  loadPage("home");
}