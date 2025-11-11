// Load users from localStorage or create default admin
let users = JSON.parse(localStorage.getItem("users")) || [
  { username: "admin", password: "admin123", role: "admin" }
];

localStorage.setItem("users", JSON.stringify(users));

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("role").value;

  if (users.some(u => u.username === username)) {
    return alert("Username already exists!");
  }

  const newUser = { username, password, role };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! You can now login.");
  window.location.href = "login.html";
});