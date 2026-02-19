import {
  getSystemBySlug,
  loadState,
  getTopSystems,
  priceBandLabel,
  boolText,
  computeScore,
  initEmailCapture,
  track
} from "./app.js";

function getSelectedSlugs() {
  const query = new URLSearchParams(window.location.search);
  const items = query
    .get("items")
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (items && items.length) {
    return items.slice(0, 3);
  }

  const saved = loadState();
  if (Array.isArray(saved.quizResults) && saved.quizResults.length) {
    return saved.quizResults.slice(0, 3);
  }

  return getTopSystems(3, {}).map((entry) => entry.system.slug);
}

function renderCompare(items) {
  const cardWrap = document.getElementById("compare-cards");
  const tableBody = document.getElementById("compare-table-body");
  const status = document.getElementById("compare-status");
  if (!cardWrap || !tableBody || !status) {
    return;
  }

  const saved = loadState();
  const prefs = saved.quizAnswers || {};

  if (!items.length) {
    status.textContent = "No systems selected. Run the quiz or use ?items=slug1,slug2.";
    cardWrap.innerHTML = "";
    tableBody.innerHTML = "";
    return;
  }

  status.textContent = `Comparing ${items.length} system${items.length === 1 ? "" : "s"}`;

  cardWrap.innerHTML = items
    .map((system) => {
      const score = computeScore(system, prefs);
      return `
        <article class="compare-card fade-in">
          <h2><a href="../systems/${system.slug}/">${system.name}</a></h2>
          <p><strong>${system.manufacturer}</strong></p>
          <p>Fit score: <strong>${score}/100</strong></p>
          <div class="stat"><span>Price band</span><strong>${priceBandLabel(system.priceBand)}</strong></div>
          <div class="stat"><span>Hands-free</span><strong>${boolText(system.handsFree)}</strong></div>
          <div class="stat"><span>Highway focus</span><strong>${boolText(system.highwayFocus)}</strong></div>
          <div class="stat"><span>City capable</span><strong>${boolText(system.cityCapable)}</strong></div>
          <div class="stat"><span>Rain performance</span><strong>${system.rainPerformance}/5</strong></div>
          <div class="stat"><span>Monitoring strictness</span><strong>${system.driverMonitoringStrictness}/5</strong></div>
          <p>${system.notes}</p>
          <h3>Who should pick this?</h3>
          <ul class="small-list">
            ${system.bestFor.map((line) => `<li>${line}</li>`).join("")}
          </ul>
          <p>
            <a class="btn btn-secondary" href="../systems/${system.slug}/">View details</a>
            <a class="btn btn-primary" target="_blank" rel="nofollow sponsored noopener" href="${system.affiliateLinks[0].url}">View listings</a>
          </p>
        </article>
      `;
    })
    .join("");

  tableBody.innerHTML = items
    .map((system) => {
      return `
        <tr>
          <td><a href="../systems/${system.slug}/">${system.name}</a></td>
          <td>${priceBandLabel(system.priceBand)}</td>
          <td>${boolText(system.handsFree)}</td>
          <td>${boolText(system.highwayFocus)}</td>
          <td>${boolText(system.cityCapable)}</td>
          <td>${system.rainPerformance}/5</td>
          <td>${system.driverMonitoringStrictness}/5</td>
          <td>${system.notes}</td>
          <td><a class="btn btn-tertiary" target="_blank" rel="nofollow sponsored noopener" href="${system.affiliateLinks[0].url}">View listings</a></td>
        </tr>
      `;
    })
    .join("");

  cardWrap.querySelectorAll('a[rel~="sponsored"]').forEach((item) => {
    item.addEventListener("click", () => {
      track("affiliate_click", { source: "compare", href: item.getAttribute("href") || "" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const slugs = getSelectedSlugs();
  const systems = slugs.map((slug) => getSystemBySlug(slug)).filter(Boolean);
  renderCompare(systems);
  initEmailCapture();
});
