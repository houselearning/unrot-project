// Redirect if not logged in
function protect() {
  auth.onAuthStateChanged(user => {
    if (!user && !window.location.href.includes("login")) {
      window.location.href = "login.html";
    }
  });
}

// Login
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").onsubmit = e => {
    e.preventDefault();
    auth.signInWithEmailAndPassword(
      email.value,
      password.value
    ).then(() => window.location.href = "dashboard.html");
  };
}

// Signup
if (document.getElementById("signupForm")) {
  document.getElementById("signupForm").onsubmit = e => {
    e.preventDefault();
    auth.createUserWithEmailAndPassword(
      email.value,
      password.value
    ).then(() => window.location.href = "dashboard.html");
  };
}

// Logout
if (document.getElementById("logoutBtn")) {
  document.getElementById("logoutBtn").onclick = () => auth.signOut();
}

protect();
