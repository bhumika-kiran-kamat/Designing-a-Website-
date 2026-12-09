// Search Functionality
document.addEventListener("DOMContentLoaded",() => {
  // Search Functionality

  const searchInput = document.querySelector("input");
  const eventCards = document.querySelectorAll(".event-card");

  searchInput.addEventListener("keyup", function () {
    const searchValue = this.value.toLowerCase();

    eventCards.forEach((card) => {
      const title = card.querySelector("h2").textContent.toLowerCase();

      if (title.includes(searchValue)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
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
