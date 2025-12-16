// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// Close menu when clicking a link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// Login modal functionality
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();
  loginModal.style.display = "flex";
});

closeBtn.addEventListener("click", function () {
  loginModal.style.display = "none";
});

// Close when clicking outside modal
window.addEventListener("click", function (e) {
  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }
});
// Handle login form submission
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent page refresh

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // For now, just show alert (later connect to backend)
  if (email && password) {
    alert(`Login Successful!\nEmail: ${email}`);
    loginModal.style.display = "none"; // close modal
    loginForm.reset(); // clear form
  } else {
    alert("Please fill all fields!");
  }
});
