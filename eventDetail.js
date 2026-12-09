const events = {
  "robo-race": {
    name: "Robo Race",
    type: "Robotics Competition",
    tagline: "Test your bot's precision and speed on a dynamic track.",
    image: "assets/roborace.png",
    description:
      "Robo Race is an exciting robotics competition where participants design and control their own robots to navigate a challenging track. Test your engineering skills, precision and speed while competing against other teams.",
    team: "2 - 4 Members",
    venue: "Robotics Arena",
    date: "15 March 2027 | 10:00 AM",
    prize: "₹10,000",
    first: "₹5,000",
    second: "₹3,000",
    third: "₹2,000",
    rules: [
      "Each team must have 2 to 4 members.",
      "Participants must bring their own robot.",
      "The robot must complete the given track.",
      "Only registered participants can compete.",
      "Organizers' decisions will be final.",
    ],
  },

  "build-your-web": {
    name: "Build Your Web",
    type: "Web Development Challenge",
    tagline: "Imagine. Design. Develop. Showcase your creativity.",
    image: "assets/builyourweb.png",
    description:
      "Build Your Web is a creative web development challenge where participants design and develop an interactive website based on a given theme. Showcase your frontend development, creativity and problem-solving skills.",
    team: "1 - 2 Members",
    venue: "Computer Lab 1",
    date: "15 March 2027 | 11:00 AM",
    prize: "₹8,000",
    first: "₹4,000",
    second: "₹2,500",
    third: "₹1,500",
    rules: [
      "Each team can have 1 to 2 members.",
      "Participants must develop a website based on the given theme.",
      "All submissions must be completed within the allotted time.",
      "Projects must be presented to the judges.",
      "Organizers' decisions will be final.",
    ],
  },

  "code-battle": {
    name: "Code Battle",
    type: "Competitive Programming",
    tagline: "Think logically. Code efficiently. Win the challenge.",
    image: "assets/codebattle.png",
    description:
      "Code Battle is a competitive programming event where participants solve coding problems within a limited time. Demonstrate your programming knowledge, logical thinking and problem-solving abilities.",
    team: "1 Member",
    venue: "Computer Lab 2",
    date: "15 March 2027 | 12:00 PM",
    prize: "₹7,000",
    first: "₹3,500",
    second: "₹2,000",
    third: "₹1,500",
    rules: [
      "This is an individual competition.",
      "Participants must solve the given coding problems.",
      "Only the permitted programming languages can be used.",
      "Plagiarism is strictly prohibited.",
      "Organizers' decisions will be final.",
    ],
  },

  "bug-squash": {
    name: "Bug Squash",
    type: "Debugging Challenge",
    tagline: "Find the errors. Fix the code. Prove your skills.",
    image: "assets/bugsquash.png",
    team: "1 Member",
    venue: "Programming Lab",
    date: "15 March 2027 | 1:00 PM",
    prize: "₹5,000",
    first: "₹2,500",
    second: "₹1,500",
    third: "₹1,000",
    description:
      "Bug Squash challenges participants to identify and fix errors in given programs. Test your debugging abilities, programming knowledge and logical thinking.",
    rules: [
      "This is an individual event.",
      "Participants must debug the provided programs.",
      "Solutions must be submitted within the time limit.",
      "External assistance is not permitted.",
      "Organizers' decisions will be final.",
    ],
  },

  "robo-sumo": {
    name: "Robo Sumo",
    type: "Robotics Competition",
    tagline: "Build your bot. Enter the arena. Claim victory.",
    image: "assets/robosumo.png",
    description:
      "Robo Sumo is an exciting robotics competition where teams design and operate robots in a sumo-style arena. Demonstrate your robot's control, stability and strategic performance.",
    team: "2 - 4 Members",
    venue: "Main Robotics Arena",
    date: "15 March 2027 | 2:00 PM",
    prize: "₹12,000",
    first: "₹6,000",
    second: "₹4,000",
    third: "₹2,000",
    rules: [
      "Each team must have 2 to 4 members.",
      "Robots must follow the event specifications.",
      "Participants must follow arena safety instructions.",
      "Matches will follow the announced tournament format.",
      "Organizers' decisions will be final.",
    ],
  },

  "football-auction": {
    name: "Football Auction (Moneyball)",
    type: "Sports Auction",
    tagline: "Build your dream team with smart bidding.",
    image: "assets/footballauction.png",
    description:
      "Football Auction is a strategic bidding event where participants create their dream football team. Manage your budget, evaluate players and make smart auction decisions.",
    team: "2 - 4 Members",
    venue: "Seminar Hall",
    date: "15 March 2027 | 3:00 PM",
    prize: "₹5,000",
    first: "₹2,500",
    second: "₹1,500",
    third: "₹1,000",
    rules: [
      "Each team must have 2 to 4 members.",
      "Teams must follow the given auction budget.",
      "Bidding must follow the announced rules.",
      "Teams must complete their squad within the budget.",
      "Organizers' decisions will be final.",
    ],
  },

  "treasure-hunt": {
    name: "Treasure Hunt",
    type: "Puzzle Challenge",
    tagline: "Follow the clues. Solve the puzzles. Find the treasure.",
    image: "assets/treasurehunt.png",
    description:
      "Treasure Hunt is an exciting adventure where participants solve clues, complete puzzles and explore different locations to discover hidden treasures. Teamwork and logical thinking are the keys to success.",
    team: "2 - 4 Members",
    venue: "Campus Grounds",
    date: "15 March 2027 | 4:00 PM",
    prize: "₹4,000",
    first: "₹2,000",
    second: "₹1,200",
    third: "₹800",
    rules: [
      "Each team must have 2 to 4 members.",
      "Teams must follow the clues in the correct order.",
      "Participants must stay within designated areas.",
      "Do not damage campus property.",
      "Organizers' decisions will be final.",
    ],
  },

  bgmi: {
    name: "BGMI",
    type: "E-Sports Tournament",
    tagline: "Gear up. Team up. Battle for victory.",
    image: "assets/bgmi.png",
    description:
      "BGMI is a competitive multiplayer gaming event where participants showcase their gaming strategy, teamwork and decision-making skills in an exciting tournament.",
    team: "1 - 4 Members",
    venue: "Gaming Zone",
    date: "16 March 2027 | 10:00 AM",
    prize: "₹8,000",
    first: "₹4,000",
    second: "₹2,500",
    third: "₹1,500",
    rules: [
      "Participants must register before the event.",
      "Players must follow the announced tournament format.",
      "Fair play is mandatory.",
      "Any unfair gameplay may result in disqualification.",
      "Organizers' decisions will be final.",
    ],
  },

  valorant: {
    name: "Valorant",
    type: "Tactical E-Sports",
    tagline: "Strategize. Coordinate. Dominate the battlefield.",
    image: "assets/valorant.png",
    description:
      "Valorant is a team-based tactical gaming competition. Teams compete using coordination, strategic planning and in-game skills to achieve victory.",
    team: "5 Members",
    venue: "Gaming Zone",
    date: "16 March 2027 | 1:00 PM",
    prize: "₹8,000",
    first: "₹4,000",
    second: "₹2,500",
    third: "₹1,500",
    rules: [
      "Each team must have 5 members.",
      "Participants must follow the tournament format.",
      "Fair play and sportsmanship are mandatory.",
      "Players must follow the event coordinator's instructions.",
      "Organizers' decisions will be final.",
    ],
  },
};

// Get event ID from URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get("event");

const event = events[eventId];

// Display selected event
if (event) {
  document.getElementById("eventName").textContent = event.name;
  document.getElementById("eventType").textContent = event.type;
  document.getElementById("tagline").textContent = event.tagline;

  document.getElementById("eventImage").src = event.image;
  document.getElementById("eventImage").alt = event.name;

  document.getElementById("description").textContent = event.description;

  document.getElementById("prize").textContent = event.prize;
  document.getElementById("teamSize").textContent = event.team;
  document.getElementById("venue").textContent = event.venue;
  document.getElementById("dateTime").textContent = event.date;

  document.getElementById("firstPrize").textContent = event.first;
  document.getElementById("secondPrize").textContent = event.second;
  document.getElementById("thirdPrize").textContent = event.third;

  // Display rules
  const rulesList = document.getElementById("rules");

  event.rules.forEach((rule) => {
    const li = document.createElement("li");
    li.textContent = rule;
    rulesList.appendChild(li);
  });

  // Registration link
  document.getElementById("registerBtn").href =
    `registrationPage.html?event=${eventId}`;

  document.title = `${event.name} | RoboFiesta 2027`;
} else {
  document.querySelector("main").innerHTML = `
    <div style="text-align:center; padding:100px 20px;">
      <h1 style="color:#16eaff; font-size:32px;">
        Event Not Found!
      </h1>
      <p style="color:#b5c9d6; margin:20px;">
        The event you are looking for does not exist.
      </p>
      <a href="eventPage.html" class="register-btn">
        Back to Events
      </a>
    </div>
  `;
}
