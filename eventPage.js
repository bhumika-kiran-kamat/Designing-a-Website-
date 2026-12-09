document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector("#event-search");
  const eventCards = document.querySelectorAll(".event-card");

  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.trim().toLowerCase();

    eventCards.forEach((card) => {
      card.hidden = !card.textContent.toLowerCase().includes(searchValue);
    });
  });

  // View Mission Buttons

  const missionButtons = document.querySelectorAll(".view-mission");

  missionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const eventName = button.dataset.event;

      localStorage.setItem("selectedEvent", eventName);

      window.location.href = "event-details.html";
    });
  });
})
