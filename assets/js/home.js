import {
  getTopSystems,
  priceBandLabel,
  createListingsButtons,
  initEmailCapture,
  track
} from "./app.js";

function renderFeatured() {
  const target = document.getElementById("featured-picks");
  if (!target) {
    return;
  }

  const picks = getTopSystems(3, {});
  target.innerHTML = picks
    .map(({ system, score }) => {
      return `
        <article class="card fade-in">
          <h3><a href="./systems/${system.slug}/">${system.name}</a></h3>
          <p><strong>${system.manufacturer}</strong> | ${priceBandLabel(system.priceBand)}</p>
          <p class="inline-note">Base fit score: <strong>${score}/100</strong></p>
          <p>${system.notes}</p>
          <div class="meta-row">
            <span class="pill">Hands-free: ${system.handsFree ? "Yes" : "No"}</span>
            <span class="pill">Rain: ${system.rainPerformance}/5</span>
          </div>
          <p>
            <a class="btn btn-secondary" href="./systems/${system.slug}/">Read system details</a>
          </p>
          <div class="hero-actions">
            ${createListingsButtons(system)}
          </div>
        </article>
      `;
    })
    .join("");
}

function bindTracking() {
  document.querySelectorAll("[data-track-event]").forEach((item) => {
    item.addEventListener("click", () => {
      track(item.getAttribute("data-track-event"), {
        label: item.textContent.trim(),
        href: item.getAttribute("href") || ""
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFeatured();
  bindTracking();
  initEmailCapture();
});
