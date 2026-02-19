import {
  loadState,
  getSortedSystems,
  priceBandLabel,
  boolText,
  track,
  initEmailCapture
} from "./app.js";

const filterState = {
  priceBand: "",
  ev: "any",
  handsFree: "any",
  rainMin: "1",
  strictnessMax: "5",
  sortBy: "score",
  view: "table"
};

function passesFilter(item) {
  const { system } = item;

  if (filterState.priceBand && system.priceBand !== filterState.priceBand) {
    return false;
  }

  if (filterState.ev === "yes" && !system.ev) {
    return false;
  }

  if (filterState.ev === "no" && system.ev) {
    return false;
  }

  if (filterState.handsFree === "yes" && !system.handsFree) {
    return false;
  }

  if (filterState.handsFree === "no" && system.handsFree) {
    return false;
  }

  if (system.rainPerformance < Number(filterState.rainMin)) {
    return false;
  }

  if (system.driverMonitoringStrictness > Number(filterState.strictnessMax)) {
    return false;
  }

  return true;
}

function sortItems(items) {
  const sorted = [...items];

  sorted.sort((a, b) => {
    switch (filterState.sortBy) {
      case "rain":
        return b.system.rainPerformance - a.system.rainPerformance;
      case "strictness":
        return a.system.driverMonitoringStrictness - b.system.driverMonitoringStrictness;
      case "handsfree":
        if (a.system.handsFree === b.system.handsFree) {
          return b.score - a.score;
        }
        return Number(b.system.handsFree) - Number(a.system.handsFree);
      case "score":
      default:
        return b.score - a.score;
    }
  });

  return sorted;
}

function renderTable(items) {
  const tbody = document.getElementById("rankings-table-body");
  if (!tbody) {
    return;
  }

  tbody.innerHTML = items
    .map(({ system, score }) => {
      return `
        <tr>
          <td><a href="../systems/${system.slug}/">${system.name}</a></td>
          <td>${system.manufacturer}</td>
          <td>${score}</td>
          <td>${priceBandLabel(system.priceBand)}</td>
          <td>${boolText(system.ev)}</td>
          <td>${boolText(system.handsFree)}</td>
          <td>${system.rainPerformance}/5</td>
          <td>${system.driverMonitoringStrictness}/5</td>
          <td><a class="btn btn-tertiary" target="_blank" rel="nofollow sponsored noopener" href="${system.affiliateLinks[0].url}">View listings</a></td>
        </tr>
      `;
    })
    .join("");
}

function renderCards(items) {
  const cards = document.getElementById("rankings-cards");
  if (!cards) {
    return;
  }

  cards.innerHTML = items
    .map(({ system, score }) => {
      return `
        <article class="card fade-in">
          <h3><a href="../systems/${system.slug}/">${system.name}</a></h3>
          <p><strong>${system.manufacturer}</strong></p>
          <p>Score: <strong>${score}/100</strong></p>
          <div class="meta-row">
            <span class="pill">${priceBandLabel(system.priceBand)}</span>
            <span class="pill">EV: ${boolText(system.ev)}</span>
            <span class="pill">Hands-free: ${boolText(system.handsFree)}</span>
            <span class="pill">Rain: ${system.rainPerformance}/5</span>
            <span class="pill">Strictness: ${system.driverMonitoringStrictness}/5</span>
          </div>
          <p>${system.notes}</p>
          <p>
            <a class="btn btn-secondary" href="../systems/${system.slug}/">Open details</a>
            <a class="btn btn-primary" target="_blank" rel="nofollow sponsored noopener" href="${system.affiliateLinks[0].url}">View listings</a>
          </p>
        </article>
      `;
    })
    .join("");
}

function setView() {
  const tableWrap = document.getElementById("rankings-table-wrap");
  const cardWrap = document.getElementById("rankings-cards");
  if (!tableWrap || !cardWrap) {
    return;
  }

  if (filterState.view === "table") {
    tableWrap.classList.remove("hidden");
    cardWrap.classList.add("hidden");
  } else {
    cardWrap.classList.remove("hidden");
    tableWrap.classList.add("hidden");
  }
}

function render() {
  const saved = loadState();
  const prefs = saved.quizAnswers || {};
  const base = getSortedSystems(prefs);
  const filtered = sortItems(base.filter(passesFilter));
  const status = document.getElementById("rankings-status");

  renderTable(filtered);
  renderCards(filtered);
  setView();

  if (status) {
    status.textContent = `${filtered.length} system${filtered.length === 1 ? "" : "s"} shown`;
  }
}

function bindFilters() {
  const map = {
    filterPriceBand: "priceBand",
    filterEv: "ev",
    filterHandsFree: "handsFree",
    filterRainMin: "rainMin",
    filterStrictnessMax: "strictnessMax",
    sortBy: "sortBy",
    viewMode: "view"
  };

  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }
    el.addEventListener("change", () => {
      filterState[key] = el.value;
      render();
      track("rankings_filter_changed", { key, value: el.value });
    });
  });

  document.body.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    if (target.matches('a[rel~="sponsored"]')) {
      track("affiliate_click", { source: "rankings", href: target.getAttribute("href") || "" });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindFilters();
  render();
  initEmailCapture();
});
