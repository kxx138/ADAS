import {
  getSystemBySlug,
  loadState,
  computeScore,
  priceBandLabel,
  boolText,
  createListingsButtons,
  initEmailCapture,
  track
} from "./app.js";

function inferIsSection(system) {
  const whatItIs = [];
  whatItIs.push(system.highwayFocus ? "An advanced highway-focused driver assistance package." : "A driver assistance package tuned for mixed or city use.");
  whatItIs.push(system.handsFree ? "Includes limited hands-free operation on approved roads when conditions allow." : "Uses hands-on lane centering and adaptive cruise for reduced workload.");

  const whatItIsnt = [];
  whatItIsnt.push("Not self-driving and not a replacement for an attentive driver.");
  whatItIsnt.push("Not guaranteed to work in every weather, road marking, or traffic condition.");

  return { whatItIs, whatItIsnt };
}

function renderSystem(system) {
  const prefs = loadState().quizAnswers || {};
  const score = computeScore(system, prefs);
  const title = document.getElementById("system-name");
  const manufacturer = document.getElementById("system-manufacturer");
  const scoreValue = document.getElementById("system-score");
  const scoreLabel = document.getElementById("system-score-label");
  const models = document.getElementById("system-models");
  const stats = document.getElementById("system-stats");
  const pros = document.getElementById("system-pros");
  const cons = document.getElementById("system-cons");
  const bestFor = document.getElementById("system-bestfor");
  const limitations = document.getElementById("system-limitations");
  const rainNotes = document.getElementById("system-rain-notes");
  const listings = document.getElementById("system-listings");
  const whatItIs = document.getElementById("system-what-it-is");
  const whatItIsnt = document.getElementById("system-what-it-isnt");

  if (title) {
    title.textContent = system.name;
  }
  if (manufacturer) {
    manufacturer.textContent = `${system.manufacturer} | ${priceBandLabel(system.priceBand)}`;
  }
  if (scoreValue) {
    scoreValue.textContent = String(score);
  }
  if (scoreLabel) {
    scoreLabel.textContent = prefs && Object.keys(prefs).length ? "Personalized fit score" : "Base fit score";
  }
  if (models) {
    models.innerHTML = system.models.map((model) => `<li>${model}</li>`).join("");
  }
  if (stats) {
    stats.innerHTML = `
      <span class="pill">Hands-free: ${boolText(system.handsFree)}</span>
      <span class="pill">Highway focus: ${boolText(system.highwayFocus)}</span>
      <span class="pill">City capable: ${boolText(system.cityCapable)}</span>
      <span class="pill">Rain: ${system.rainPerformance}/5</span>
      <span class="pill">Monitoring strictness: ${system.driverMonitoringStrictness}/5</span>
    `;
  }
  if (pros) {
    pros.innerHTML = system.pros.map((line) => `<li>${line}</li>`).join("");
  }
  if (cons) {
    cons.innerHTML = system.cons.map((line) => `<li>${line}</li>`).join("");
  }
  if (bestFor) {
    bestFor.innerHTML = system.bestFor.map((line) => `<li>${line}</li>`).join("");
  }
  if (limitations) {
    limitations.textContent = system.notes;
  }
  if (rainNotes) {
    rainNotes.textContent =
      system.rainPerformance >= 4
        ? "Rain behavior is above average compared with most systems in this dataset."
        : "Expect reduced confidence in heavy rain or poor lane visibility. Be ready to take over quickly.";
  }
  if (listings) {
    listings.innerHTML = createListingsButtons(system);
  }

  const inferred = inferIsSection(system);
  if (whatItIs) {
    whatItIs.innerHTML = inferred.whatItIs.map((line) => `<li>${line}</li>`).join("");
  }
  if (whatItIsnt) {
    whatItIsnt.innerHTML = inferred.whatItIsnt.map((line) => `<li>${line}</li>`).join("");
  }

  document.querySelectorAll('a[rel~="sponsored"]').forEach((link) => {
    link.addEventListener("click", () => {
      track("affiliate_click", {
        source: `system_${system.slug}`,
        href: link.getAttribute("href") || ""
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const slug = document.body.getAttribute("data-system-slug") || "";
  const system = getSystemBySlug(slug);
  const status = document.getElementById("system-status");

  if (!system) {
    if (status) {
      status.textContent = "System not found in local dataset.";
    }
    return;
  }

  renderSystem(system);
  initEmailCapture();
});
