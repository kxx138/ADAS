import { GUIDES } from "./guides-data.js";
import { getSystemBySlug, initEmailCapture, track } from "./app.js";

function renderGuide(guide) {
  const title = document.getElementById("guide-title");
  const summary = document.getElementById("guide-summary");
  const body = document.getElementById("guide-body");
  const related = document.getElementById("guide-related-systems");

  if (title) {
    title.textContent = guide.title;
  }
  if (summary) {
    summary.textContent = guide.summary;
  }
  if (body) {
    body.innerHTML = guide.body.map((paragraph) => `<p>${paragraph}</p>`).join("");
  }
  if (related) {
    related.innerHTML = guide.relatedSystems
      .map((slug) => getSystemBySlug(slug))
      .filter(Boolean)
      .map((system) => `<li><a href="../../systems/${system.slug}/">${system.name}</a></li>`)
      .join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const slug = document.body.getAttribute("data-guide-slug") || "";
  const guide = GUIDES.find((item) => item.slug === slug);
  const missing = document.getElementById("guide-missing");

  if (!guide) {
    if (missing) {
      missing.textContent = "Guide not found.";
    }
    return;
  }

  renderGuide(guide);
  initEmailCapture();
  track("guide_view", { slug });
});
