// ==============================
// AUTHENTICATION SYSTEM
// ==============================

function openLogin() { document.getElementById("loginModal").style.display = "flex"; }
function closeLogin() { document.getElementById("loginModal").style.display = "none"; }

function loginUser() {
  const usernameInput = document.getElementById("username");
  const username = usernameInput.value.trim();
  if (!username) { alert("Please enter a valid username."); return; }

  localStorage.setItem("pelixUser", username);
  updateUserUI();
  usernameInput.value = "";
  closeLogin();
}

function logoutUser() {
  localStorage.removeItem("pelixUser");
  updateUserUI();
}

function updateUserUI() {
  const username = localStorage.getItem("pelixUser");
  const usernameDisplay = document.getElementById("usernameDisplay");
  const logoutBtn = document.getElementById("logoutBtn");
  const userIcon = document.getElementById("userIcon");

  if (username) {
    usernameDisplay.innerText = "Hi, " + username;
    logoutBtn.style.display = "inline-block";
    userIcon.style.display = "none";
  } else {
    usernameDisplay.innerText = "";
    logoutBtn.style.display = "none";
    userIcon.style.display = "block";
  }
  // Reload favorites for the user
  loadFavorites();
}

document.addEventListener("DOMContentLoaded", updateUserUI);