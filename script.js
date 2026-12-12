/* =====================================================
   script.js - the interactive features of the site
   1. Phone menu button
   2. Dark mode toggle (remembered with localStorage)
   3. Contact form validation and character counter
   4. Password strength checker
   5. Back-to-top button
   6. Current year in the footer
   ===================================================== */

/* ---------- 1. PHONE MENU BUTTON ----------
   On small screens the menu is hidden. Clicking "Menu" shows or hides it. */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");   // add or remove the "open" class
  menuToggle.setAttribute("aria-expanded", isOpen);  // tell screen readers the new state
});

// Close the phone menu after a link is clicked
mainNav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- 2. DARK MODE TOGGLE ----------
   Adds or removes class="dark" on <body>. The CSS variables in style.css
   change the colors. The choice is saved so it stays the next visit. */
const themeToggle = document.getElementById("theme-toggle");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", isDark);
}

// Load the saved choice. try/catch: some browsers block storage, so the site still works.
try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch (error) {
  setTheme(false);
}

themeToggle.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (error) {
    // Storage not available; the theme still changes for this visit
  }
});

/* ---------- 3. CONTACT FORM VALIDATION ----------
   Checks each field when the form is submitted and shows a clear
   message under any field with a problem. */
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const messageCount = document.getElementById("message-count");
const successText = document.getElementById("form-success");

// Simple email pattern: something@something.something
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shows or clears an error message for one field
function showError(input, message) {
  const errorText = document.getElementById(input.id + "-error");
  errorText.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
}

// Returns true if every field is filled in correctly
function validateForm() {
  let isValid = true;

  if (nameInput.value.trim().length < 2) {
    showError(nameInput, "Please enter your name (at least 2 letters).");
    isValid = false;
  } else {
    showError(nameInput, "");
  }

  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "Please enter a valid email, like name@example.com.");
    isValid = false;
  } else {
    showError(emailInput, "");
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "Please write a message of at least 10 characters.");
    isValid = false;
  } else {
    showError(messageInput, "");
  }

  return isValid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();          // stop the page from reloading
  successText.textContent = "";

  if (validateForm()) {
    // This practice form does not send anywhere; it just confirms the input was valid
    successText.textContent = "Thank you, " + nameInput.value.trim() + "! Your message is ready to send.";
    form.reset();
    messageCount.textContent = "0 / 500 characters";
  } else {
    // Move keyboard focus to the first field with a problem
    form.querySelector(".invalid").focus();
  }
});

// Live character counter for the message box
messageInput.addEventListener("input", function () {
  messageCount.textContent = messageInput.value.length + " / 500 characters";
});

/* ---------- 4. PASSWORD STRENGTH CHECKER ----------
   Gives one point for each rule the password meets, then updates
   the colored bar and the text. Nothing is saved or sent anywhere. */
const passwordInput = document.getElementById("password-check");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");

passwordInput.addEventListener("input", function () {
  const password = passwordInput.value;
  let score = 0;

  if (password.length >= 8) score++;          // long enough
  if (password.length >= 12) score++;         // even longer
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++; // upper and lower case
  if (/[0-9]/.test(password)) score++;        // a number
  if (/[^A-Za-z0-9]/.test(password)) score++; // a symbol

  // Each level has a label, a bar width, and a color
  const levels = [
    { label: "Very weak", width: "10%", color: "#b00020" },
    { label: "Weak", width: "30%", color: "#e05a00" },
    { label: "Fair", width: "50%", color: "#d4a000" },
    { label: "Good", width: "75%", color: "#5a9e2f" },
    { label: "Strong", width: "90%", color: "#1b7f3b" },
    { label: "Very strong", width: "100%", color: "#0f6b2f" }
  ];

  if (password === "") {
    strengthBar.style.width = "0";
    strengthText.textContent = "Start typing to see how strong it is.";
    return;
  }

  const level = levels[score];
  strengthBar.style.width = level.width;
  strengthBar.style.backgroundColor = level.color;
  strengthText.textContent = "Strength: " + level.label;
});

/* ---------- 5. BACK-TO-TOP BUTTON ----------
   Shows the button after the user scrolls down 400 pixels. */
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

/* ---------- 6. CURRENT YEAR IN THE FOOTER ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
