// =============================
// SPA PAGE LOADER
// =============================
async function loadPage(page) {
  try {
    const response = await fetch(`pages/${page}.html`);
    const content = await response.text();

    document.getElementById("app").innerHTML = content;
    window.scrollTo(0, 0);

    highlightActiveNav(page);
    checkAdminState();

  } catch (error) {
    document.getElementById("app").innerHTML =
      "<div class='p-10 text-center text-red-500'>Page Not Found</div>";
  }
}


// =============================
// NAV ACTIVE HIGHLIGHT
// =============================
function highlightActiveNav(page) {
  const navButtons = document.querySelectorAll("nav button");

  navButtons.forEach(btn => {
    btn.classList.remove("text-yellow-300");
  });

  navButtons.forEach(btn => {
    if (btn.getAttribute("onclick")?.includes(page)) {
      btn.classList.add("text-yellow-300");
    }
  });
}


// =============================
// ADMIN STATE CHECK
// =============================
function checkAdminState() {
  const isLoggedIn = localStorage.getItem("adminLoggedIn");

  const adminButton = document.querySelector(
    "button[onclick=\"loadPage('admin-login')\"]"
  );

  if (!adminButton) return;

  if (isLoggedIn === "true") {
    adminButton.textContent = "Logout";
    adminButton.onclick = logoutAdmin;
  } else {
    adminButton.textContent = "Admin Login";
    adminButton.setAttribute("onclick", "loadPage('admin-login')");
  }
}


// =============================
// INITIAL LOAD
// =============================
document.addEventListener("DOMContentLoaded", () => {
  loadPage("home");
});
