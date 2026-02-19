import {
  getTopSystems,
  explainMatch,
  serializePrefsToQuery,
  parsePrefsFromQuery,
  loadState,
  saveState,
  track,
  priceBandLabel,
  createListingsButtons,
  initEmailCapture
} from "./app.js";

const steps = [
  {
    key: "budget",
    question: "What budget range are you shopping in?",
    options: [
      { value: "under-30", label: "Under $30k" },
      { value: "30-45", label: "$30k-$45k" },
      { value: "45-60", label: "$45k-$60k" },
      { value: "60-plus", label: "$60k+" }
    ]
  },
  {
    key: "powertrain",
    question: "Powertrain preference?",
    options: [
      { value: "ev", label: "EV preferred" },
      { value: "gas", label: "Gas/hybrid preferred" },
      { value: "either", label: "Either" }
    ]
  },
  {
    key: "handsFreeRequired",
    question: "Do you require a hands-free highway mode?",
    options: [
      { value: "true", label: "Yes, required" },
      { value: "false", label: "No, not required" }
    ]
  },
  {
    key: "driving",
    question: "Where do you drive most?",
    options: [
      { value: "highway", label: "Mostly highway" },
      { value: "mixed", label: "Mixed highway + city" },
      { value: "city", label: "Mostly city" }
    ]
  },
  {
    key: "weather",
    question: "Typical weather where you drive?",
    options: [
      { value: "rain-snow", label: "Frequent rain/snow" },
      { value: "clear", label: "Mostly clear or mild" }
    ]
  },
  {
    key: "monitoring",
    question: "How do you feel about strict driver monitoring alerts?",
    options: [
      { value: "ok-strict", label: "I am okay with strict alerts" },
      { value: "prefer-relaxed", label: "I prefer more relaxed alerts" }
    ]
  }
];

const state = {
  index: 0,
  answers: {
    budget: "",
    powertrain: "either",
    handsFreeRequired: false,
    driving: "highway",
    weather: "clear",
    monitoring: "ok-strict"
  },
  results: []
};

function hydrateState() {
  const saved = loadState();
  const queryPrefs = parsePrefsFromQuery();
  const fromSaved = saved.quizAnswers || {};
  const hasQuery = new URLSearchParams(window.location.search).toString().length > 0;

  state.answers = {
    ...state.answers,
    ...fromSaved,
    ...(hasQuery ? queryPrefs : {})
  };

  if (typeof state.answers.handsFreeRequired === "string") {
    state.answers.handsFreeRequired = state.answers.handsFreeRequired === "true";
  }

  const complete = steps.every((step) => {
    const value = state.answers[step.key];
    if (step.key === "budget") {
      return Boolean(value);
    }
    return value !== null && value !== undefined && value !== "";
  });

  if (complete) {
    state.index = steps.length;
  }
}

function setProgress() {
  const indexText = document.getElementById("progress-text");
  const bar = document.getElementById("progress-fill");
  const completed = Math.min(state.index + 1, steps.length);
  const percent = Math.round((completed / steps.length) * 100);

  if (indexText) {
    indexText.textContent = `Step ${completed} of ${steps.length}`;
  }
  if (bar) {
    bar.style.width = `${percent}%`;
  }
}

function renderStep() {
  const panel = document.getElementById("quiz-step");
  const nextBtn = document.getElementById("quiz-next");
  const prevBtn = document.getElementById("quiz-prev");
  const results = document.getElementById("quiz-results");

  if (!panel || !nextBtn || !prevBtn || !results) {
    return;
  }

  if (state.index >= steps.length) {
    panel.classList.add("hidden");
    prevBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    results.classList.remove("hidden");
    renderResults();
    setProgress();
    return;
  }

  results.classList.add("hidden");
  panel.classList.remove("hidden");
  prevBtn.classList.toggle("hidden", state.index === 0);

  const step = steps[state.index];
  const currentValue = String(state.answers[step.key]);

  panel.innerHTML = `
    <fieldset>
      <legend><h2>${step.question}</h2></legend>
      <div class="option-list">
        ${step.options
          .map((option) => {
            const checked = currentValue === option.value ? "checked" : "";
            return `
              <label>
                <input type="radio" name="quiz-step" value="${option.value}" ${checked}>
                <span>${option.label}</span>
              </label>
            `;
          })
          .join("")}
      </div>
    </fieldset>
  `;

  nextBtn.textContent = state.index === steps.length - 1 ? "See matches" : "Next";
  setProgress();
}

function getSelectedValue() {
  const selected = document.querySelector('input[name="quiz-step"]:checked');
  return selected ? selected.value : "";
}

function persistAnswers() {
  const params = new URLSearchParams(serializePrefsToQuery(state.answers));
  if (state.results.length) {
    params.set(
      "results",
      state.results.map((item) => item.system.slug).join(",")
    );
  }
  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
  history.replaceState({}, "", url);
  saveState({ quizAnswers: state.answers, quizResults: state.results.map((item) => item.system.slug) });
}

function nextStep() {
  const step = steps[state.index];
  const selectedValue = getSelectedValue();

  if (!selectedValue) {
    const alertRegion = document.getElementById("quiz-status");
    if (alertRegion) {
      alertRegion.textContent = "Please select an option to continue.";
    }
    return;
  }

  if (step.key === "handsFreeRequired") {
    state.answers[step.key] = selectedValue === "true";
  } else {
    state.answers[step.key] = selectedValue;
  }

  track("quiz_step_completed", {
    step: step.key,
    answer: String(state.answers[step.key])
  });

  state.index += 1;
  persistAnswers();
  renderStep();
}

function previousStep() {
  state.index = Math.max(0, state.index - 1);
  renderStep();
}

function renderResults() {
  const resultWrap = document.getElementById("quiz-results");
  if (!resultWrap) {
    return;
  }

  state.results = getTopSystems(3, state.answers);
  const slugs = state.results.map((item) => item.system.slug).join(",");

  track("quiz_completed", {
    answers: state.answers,
    top: slugs
  });

  persistAnswers();

  resultWrap.innerHTML = `
    <div class="results-highlight card">
      <h2>Your top 3 matches</h2>
      <p class="inline-note">Based on your priorities for budget, weather, monitoring style, and where you drive most.</p>
      <p>
        <a class="btn btn-secondary" id="quiz-compare-link" href="../compare/?items=${slugs}">Compare these 3 systems</a>
      </p>
    </div>
    <div class="card-grid">
      ${state.results
        .map(({ system, score }) => {
          return `
            <article class="card fade-in">
              <h3><a href="../systems/${system.slug}/">${system.name}</a></h3>
              <p><strong>${system.manufacturer}</strong> | ${priceBandLabel(system.priceBand)} | Match score <strong>${score}/100</strong></p>
              <ul class="small-list">
                ${explainMatch(system, state.answers)
                  .map((line) => `<li>${line}</li>`)
                  .join("")}
              </ul>
              <div class="hero-actions">
                ${createListingsButtons(system)}
              </div>
            </article>
          `;
        })
        .join("")}
    </div>
  `;

  const compareLink = document.getElementById("quiz-compare-link");
  if (compareLink) {
    compareLink.addEventListener("click", () => {
      track("quiz_compare_click", { slugs });
    });
  }

  resultWrap.querySelectorAll('a[rel~="sponsored"]').forEach((item) => {
    item.addEventListener("click", () => {
      track("affiliate_click", { source: "quiz", href: item.getAttribute("href") || "" });
    });
  });
}

function bindActions() {
  const nextBtn = document.getElementById("quiz-next");
  const prevBtn = document.getElementById("quiz-prev");

  if (nextBtn) {
    nextBtn.addEventListener("click", nextStep);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", previousStep);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateState();
  bindActions();
  renderStep();
  initEmailCapture();
  track("quiz_started", { source: "quiz_page" });
});
