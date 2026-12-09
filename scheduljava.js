const schedule = {
  day1: [
    { time: "09:00 AM", title: "Inauguration Ceremony", place: "Main Auditorium" },
    { time: "10:00 AM", title: "Line Following Bot", place: "Robotics Arena" },
    { time: "11:30 AM", title: "AI Challenge", place: "Tech Block" },
    { time: "01:00 PM", title: "Lunch Break", place: "Food Zone" },
    { time: "02:00 PM", title: "Robowars", place: "Robotics Arena" },
    { time: "04:00 PM", title: "Ideathon", place: "Innovation Hall" },
    { time: "06:00 PM", title: "Cultural Night", place: "Main Stage" },
  ],
  day2: [
    { time: "09:30 AM", title: "Drone Racing", place: "Open Ground" },
    { time: "11:00 AM", title: "Robo Soccer", place: "Robotics Arena" },
    { time: "01:00 PM", title: "Lunch Break", place: "Food Zone" },
    { time: "02:00 PM", title: "Project Expo", place: "Innovation Hall" },
    { time: "04:00 PM", title: "Finals & Prizes", place: "Main Auditorium" },
  ],
};

const timeline = document.getElementById("timeline");
const tabs = document.querySelectorAll(".day-tab");

function showSchedule(day) {
  timeline.innerHTML = "";

  schedule[day].forEach((event) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="time">${event.time}</span>
      <span class="dot"></span>
      <div class="info">
        <h3>${event.title}</h3>
        <p>${event.place}</p>
      </div>
    `;
    timeline.appendChild(li);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    showSchedule(tab.dataset.day);
  });
});

// show Day 1 by default
showSchedule("day1");