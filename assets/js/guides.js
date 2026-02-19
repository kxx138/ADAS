import { GUIDES } from "./guides-data.js";
import { initEmailCapture, track } from "./app.js";

function renderGuidesIndex() {
  const target = document.getElementById("guides-list");
  if (!target) {
    return;
  }

  target.innerHTML = GUIDES.map((guide) => {
    return `
      <article class="card fade-in">
        <h2><a href="./${guide.slug}/">${guide.title}</a></h2>
        <p>${guide.summary}</p>
        <p><a class="btn btn-secondary" href="./${guide.slug}/">Read guide</a></p>
      </article>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderGuidesIndex();
  initEmailCapture();

  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    if (target.matches("a[href*='/guides/']")) {
      track("guide_click", { href: target.getAttribute("href") || "" });
    }
  });
});
