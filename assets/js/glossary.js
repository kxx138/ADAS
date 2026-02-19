import { initEmailCapture } from "./app.js";

const TERMS = [
  {
    term: "Adaptive Cruise Control",
    definition: "Automatically adjusts speed to keep a set following distance from the car ahead."
  },
  {
    term: "ADAS",
    definition: "Advanced Driver Assistance Systems, a category of features that support driving tasks."
  },
  {
    term: "Automatic Emergency Braking",
    definition: "Brakes automatically when a forward collision is likely and driver action is missing."
  },
  {
    term: "Blind Spot Monitoring",
    definition: "Warns when vehicles are in adjacent lanes where mirrors may not show them clearly."
  },
  {
    term: "Camera Occlusion",
    definition: "A blocked camera view caused by rain, dirt, ice, or glare that can reduce system performance."
  },
  {
    term: "Conditional Automation",
    definition: "A higher automation level where the system can drive under specific conditions but may request takeover."
  },
  {
    term: "Cut-in",
    definition: "When another vehicle quickly moves into your lane ahead of you."
  },
  {
    term: "Driver Monitoring",
    definition: "Camera or steering-based checks that confirm the driver is attentive and ready to intervene."
  },
  {
    term: "Forward Collision Warning",
    definition: "An alert that warns about possible frontal crashes."
  },
  {
    term: "Geofenced Roads",
    definition: "Road segments where certain advanced features are allowed to activate."
  },
  {
    term: "Hands-free",
    definition: "A mode where steering contact may not be required for limited periods on approved roads."
  },
  {
    term: "Hands-on",
    definition: "A mode where the system helps but still expects regular steering wheel input from the driver."
  },
  {
    term: "Highway Assist",
    definition: "Combined steering and speed support typically tuned for divided, limited-access roads."
  },
  {
    term: "HMI",
    definition: "Human-Machine Interface, the visual and audio prompts used to communicate system status."
  },
  {
    term: "Lane Centering",
    definition: "Steering assistance that keeps the vehicle near the center of a detected lane."
  },
  {
    term: "Lane Departure Warning",
    definition: "Warns when the vehicle is drifting out of lane without signaling."
  },
  {
    term: "LiDAR",
    definition: "Laser-based sensing technology used in some advanced perception systems."
  },
  {
    term: "Mapped Road",
    definition: "A roadway the system has high-confidence data for, often required for advanced modes."
  },
  {
    term: "OTA Update",
    definition: "Over-the-air software update delivered remotely without a dealer visit."
  },
  {
    term: "Operational Design Domain",
    definition: "The specific conditions where a system is designed to operate safely."
  },
  {
    term: "Phantom Braking",
    definition: "Unexpected braking triggered by a false hazard detection."
  },
  {
    term: "Radar Fusion",
    definition: "Combining radar and camera inputs to improve detection reliability."
  },
  {
    term: "SAE Levels",
    definition: "A framework from Level 0 to Level 5 describing increasing driving automation capability."
  },
  {
    term: "Stop-and-Go",
    definition: "Traffic support where the system can slow to a stop and resume with flow."
  },
  {
    term: "Takeover Request",
    definition: "Prompt requiring the driver to immediately resume full control."
  },
  {
    term: "Time to Collision",
    definition: "Estimated time before impact based on speed and distance to an object ahead."
  },
  {
    term: "Traffic Jam Assist",
    definition: "Low-speed steering and speed support for congested conditions."
  },
  {
    term: "Trims",
    definition: "Different equipment levels of the same vehicle model, often affecting ADAS feature availability."
  },
  {
    term: "Unprotected Turn",
    definition: "A turn across traffic without a dedicated signal phase."
  },
  {
    term: "Vehicle-to-Lane Positioning",
    definition: "How accurately a system estimates the car's location within a lane."
  },
  {
    term: "Vulnerable Road Users",
    definition: "People at higher risk in traffic, such as pedestrians, cyclists, and motorcyclists."
  }
];

function renderList(items) {
  const target = document.getElementById("glossary-list");
  const status = document.getElementById("glossary-status");
  if (!target || !status) {
    return;
  }

  target.innerHTML = items
    .map(
      (entry) => `
        <article class="glossary-item fade-in">
          <h3>${entry.term}</h3>
          <p>${entry.definition}</p>
        </article>
      `
    )
    .join("");

  status.textContent = `${items.length} term${items.length === 1 ? "" : "s"} shown`;
}

function bindSearch() {
  const input = document.getElementById("glossary-search");
  if (!input) {
    return;
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const filtered = TERMS.filter((entry) => {
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q)
      );
    });
    renderList(filtered);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderList(TERMS);
  bindSearch();
  initEmailCapture();
});
