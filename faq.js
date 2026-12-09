document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ---------- FAQ data (edit these with your real answers) ----------
const faqs = [
  {
    q: "Who can participate in RoboFiesta?",
    a: "RoboFiesta is open to all students from recognized schools, colleges, and universities across India.",
  },
  {
    q: "Can I participate in multiple events?",
    a: "Yes, you can register for more than one event as long as their timings do not clash. Check the Schedule page before choosing.",
  },
  {
    q: "Is there a registration fee?",
    a: "Registration details and fees are listed on each event page. Please check the Events page for the latest information.",
  },
  {
    q: "Do I need to bring my own robot?",
    a: "For most events, yes. Teams should bring their own robots and tools. Some events may provide basic components on site.",
  },
  {
    q: "Will accommodation be provided?",
    a: "Accommodation details will be shared with registered participants by email closer to the event dates.",
  },
  {
    q: "How will I know if my registration is confirmed?",
    a: "After you register, you will see a confirmation page with a Reference ID, and we will also email you the details.",
  },
  {
    q: "Can I get a refund if I can't attend?",
    a: "Refund rules depend on the event. Please contact the organizers as early as possible for help.",
  },
  {
    q: "Who can I contact for more information?",
    a: "Visit the Contact page to reach the organizing team by email or phone.",
  },
];

const list = document.getElementById("faqList");

// ---------- Build the accordion ----------
faqs.forEach((item, index) => {
  const div = document.createElement("div");
  div.className = "faq-item";

  div.innerHTML = `
    <button class="faq-q" aria-expanded="false">
      <span class="faq-icon">${index + 1}</span>
      <span class="q-text">${item.q}</span>
      <span class="arrow"></span>
    </button>
    <div class="faq-a">
      <p>${item.a}</p>
    </div>
  `;

  const button = div.querySelector(".faq-q");
  const answer = div.querySelector(".faq-a");

  button.addEventListener("click", () => {
    const isOpen = div.classList.contains("open");

    // close all items first (only one open at a time)
    document.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".faq-a").style.maxHeight = null;
      el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });

    // open the clicked one, unless it was already open
    if (!isOpen) {
      div.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      button.setAttribute("aria-expanded", "true");
    }
  });

  list.appendChild(div);
});

// ---------- Open the first question by default ----------
const first = list.querySelector(".faq-item");
if (first) {
  first.classList.add("open");
  const firstAnswer = first.querySelector(".faq-a");
  firstAnswer.style.maxHeight = firstAnswer.scrollHeight + "px";
  first.querySelector(".faq-q").setAttribute("aria-expanded", "true");
}