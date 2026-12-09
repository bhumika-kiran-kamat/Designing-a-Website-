document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ---------- Contact form ----------
const form = document.getElementById("contactForm");
const success = document.getElementById("success");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

function showError(input, message) {
  const field = input.closest(".field");
  field.classList.add("invalid");
  field.querySelector(".error").textContent = message;
}

function clearError(input) {
  const field = input.closest(".field");
  field.classList.remove("invalid");
  field.querySelector(".error").textContent = "";
}

// clear error while typing
[nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    clearError(input);
    success.hidden = true;
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Please enter your name");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    showError(emailInput, "Please enter a valid email address");
    valid = false;
  }

  if (subjectInput.value.trim() === "") {
    showError(subjectInput, "Please enter a subject");
    valid = false;
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "Message should be at least 10 characters");
    valid = false;
  }

  if (!valid) return;

  // A real backend is needed to actually send the message.
  // For now we just show a success message and reset the form.
  console.log({
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    subject: subjectInput.value.trim(),
    message: messageInput.value.trim(),
  });

  form.reset();
  success.hidden = false;
});