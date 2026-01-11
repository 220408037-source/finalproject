// ================= AUTH SYSTEM =================

// SIGN UP
const signupSubmitBtn = document.getElementById("signupSubmitBtn");

if (signupSubmitBtn) {
  signupSubmitBtn.onclick = () => {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupUsername").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find(u => u.email === email)) {
      alert("User already exists");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("currentUser", name);
    window.location.href = "dashboard.html";
  };
}

// LOGIN
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.onclick = () => {
    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("currentUser", user.name);
    window.location.href = "dashboard.html";
  };
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  };
}
