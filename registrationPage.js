document.addEventListener("DOMContentLoaded",()=>{

  const form = document.getElementById("regForm");
  const summary = document.getElementById("summary");
  const dropdown = document.getElementById("dropdown");
  const dropdownText = document.getElementById("dropdownText");
  const eventGrid = document.getElementById("eventGrid");
  const eventBoxes = document.querySelectorAll('input[name="events"]');
  const steps = document.querySelectorAll(".step");
  
  // ---------- Mobile menu ----------
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });
  
  // ---------- Stepper ----------
  function setStep(n) {
    steps.forEach((step) => {
      const num = Number(step.dataset.step);
      step.classList.remove("active", "done");
      if (num < n) step.classList.add("done");
      if (num === n) step.classList.add("active");
    });
  }
  
  // ---------- Events dropdown ----------
  dropdown.addEventListener("click", () => {
    dropdown.classList.toggle("open");
    eventGrid.classList.toggle("open");
  });
  
  function updateDropdownText() {
    const count = [...eventBoxes].filter((b) => b.checked).length;
    dropdownText.textContent =
      count === 0 ? "Choose one or more events" : `${count} event${count > 1 ? "s" : ""} selected`;
  }
  
  eventBoxes.forEach((box) => {
    box.addEventListener("change", () => {
      updateDropdownText();
      if (count() > 0) setStep(2);
      document.getElementById("eventError").textContent = "";
    });
  });
  
  function count() {
    return [...eventBoxes].filter((b) => b.checked).length;
  }
  
  // ---------- Validation helpers ----------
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
  
  // clear error as the user types
  ["fullName", "email", "phone", "college"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => clearError(e.target));
  });
  
  document.getElementById("terms").addEventListener("change", () => {
    document.getElementById("termsError").textContent = "";
  });
  
  // ---------- Submit ----------
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
  
    const name = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const college = document.getElementById("college");
    const terms = document.getElementById("terms");
  
    if (name.value.trim().length < 3) {
      showError(name, "Please enter your full name");
      valid = false;
    }
  
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "Please enter a valid email address");
      valid = false;
    }
  
    if (!/^[6-9]\d{9}$/.test(phone.value.trim())) {
      showError(phone, "Enter a valid 10-digit phone number");
      valid = false;
    }
  
    if (college.value.trim() === "") {
      showError(college, "Please enter your college name");
      valid = false;
    }
  
    if (count() === 0) {
      document.getElementById("eventError").textContent = "Select at least one event";
      valid = false;
    }
  
    if (!terms.checked) {
      document.getElementById("termsError").textContent = "You must agree to the terms";
      valid = false;
    }
  
    if (!valid) return;
  
    // fill the confirmation summary
    document.getElementById("sName").textContent = name.value.trim();
    document.getElementById("sEmail").textContent = email.value.trim();
    document.getElementById("sPhone").textContent = phone.value.trim();
    document.getElementById("sCollege").textContent = college.value.trim();
    document.getElementById("sEvents").textContent = [...eventBoxes]
      .filter((b) => b.checked)
       .map((b) => b.value)
      .join(", ");
  
    form.hidden = true;
    summary.hidden = false;
    setStep(3);
  });
  
  // ---------- Edit / Confirm ----------
  document.getElementById("editBtn").addEventListener("click", () => {
    summary.hidden = true;
    form.hidden = false;
    setStep(1);
  });
  
  document.getElementById("confirmBtn").addEventListener("click", () => {
    const registration = {
      name: document.getElementById("sName").textContent,
      email: document.getElementById("sEmail").textContent,
      phone: document.getElementById("sPhone").textContent,
      college: document.getElementById("sCollege").textContent,
      events: document.getElementById("sEvents").textContent.split(", "),
    };

    localStorage.setItem("robofiestaReg", JSON.stringify(registration));
    window.location.href = "confirmationPage.html";
  });
})