

document.addEventListener("DOMContentLoaded",()=>{

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });
  
  // ---------- Get registration data ----------
  // Saved by the registration page. Sample data is used if you open this page directly.
  let data = null;
  try {
    data = JSON.parse(localStorage.getItem("robofiestaReg"));
  } catch (e) {}
  
  if (!data) {
    data = {
      name: "Ananya R",
      email: "ananya@example.com",
      phone: "+91 98765 43210",
      college: "R V Institute of Technology and Management",
      teamName: "",
      teamMembers: [],
      events: ["Line Following Bot", "AI Challenge"],
    };
  }
  
  // ---------- Fill the summary ----------
  document.getElementById("sName").textContent = data.name;
  document.getElementById("sEmail").textContent = data.email;
  document.getElementById("sPhone").textContent = data.phone;
  document.getElementById("sCollege").textContent = data.college;
  document.getElementById("sTeamName").textContent = data.teamName || "Not provided";
  document.getElementById("sTeamMembers").textContent =
    Array.isArray(data.teamMembers) && data.teamMembers.length
      ? data.teamMembers.join(", ")
      : "Not provided";
  document.getElementById("sEvents").textContent = data.events.join(", ");
  
  // ---------- Reference ID (stays the same on refresh) ----------
  let refId = null;
  try {
    refId = localStorage.getItem("robofiestaRef");
  } catch (e) {}
  
  if (!refId) {
    refId = "RF2027-" + Math.floor(1000 + Math.random() * 9000);
    try {
      localStorage.setItem("robofiestaRef", refId);
    } catch (e) {}
  }
  document.getElementById("refId").textContent = refId;
  
  // ---------- Add to Calendar (downloads an .ics file) ----------
  document.getElementById("calBtn").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//RoboFiesta//EN",
      "BEGIN:VEVENT",
      "UID:" + refId + "@robofiesta",
      "DTSTAMP:20261209T000000Z",
      "DTSTART;VALUE=DATE:20270315",
      "DTEND;VALUE=DATE:20270317",
      "SUMMARY:RoboFiesta 2027",
      "DESCRIPTION:Reference ID " + refId + " - Events: " + data.events.join(", "),
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
  
    const blob = new Blob([ics], { type: "text/calendar" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "RoboFiesta-2027.ics";
    link.click();
    URL.revokeObjectURL(link.href);
  });
})