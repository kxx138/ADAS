import { SYSTEMS, PRICE_BAND_LABELS } from "./data.js";

const STORAGE_KEY = "autopilot_adas_finder";

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function toTitleCase(value) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function boolText(value) {
  return value ? "Yes" : "No";
}

export function priceBandLabel(priceBand) {
  return PRICE_BAND_LABELS[priceBand] || priceBand;
}

export function getSystemBySlug(slug) {
  return SYSTEMS.find((item) => item.slug === slug) || null;
}

function getReliabilityProxy(system) {
  let score = 62;
  score += system.highwayFocus ? 12 : 4;
  score += system.cityCapable ? 8 : 3;
  score += Math.min(10, system.pros.length * 2);
  score -= Math.min(8, system.cons.length * 1.3);
  score += system.rainPerformance * 1.4;
  return clamp(score, 40, 96);
}

function getFactorMap(system, monitorMode) {
  return {
    handsFree: system.handsFree ? 100 : 42,
    highway: system.highwayFocus ? 92 : 56,
    city: system.cityCapable ? 88 : 50,
    rain: system.rainPerformance * 20,
    reliability: getReliabilityProxy(system),
    monitorRelaxed: 100 - (system.driverMonitoringStrictness - 1) * 20,
    monitorStrict: 100 - Math.abs(system.driverMonitoringStrictness - 4) * 20,
    monitorNeutral:
      monitorMode === "prefer-relaxed"
        ? 100 - (system.driverMonitoringStrictness - 1) * 20
        : 100 - Math.abs(system.driverMonitoringStrictness - 3) * 20
  };
}

function normalizeWeights(weights) {
  const sum = Object.values(weights).reduce((total, n) => total + n, 0);
  if (sum === 0) {
    return weights;
  }

  const normalized = {};
  for (const [key, value] of Object.entries(weights)) {
    normalized[key] = value / sum;
  }
  return normalized;
}

export function computeScore(system, userPrefs = {}) {
  const prefs = {
    budget: userPrefs.budget || "",
    powertrain: userPrefs.powertrain || "either",
    handsFreeRequired: Boolean(userPrefs.handsFreeRequired),
    driving: userPrefs.driving || "highway",
    weather: userPrefs.weather || "clear",
    monitoring: userPrefs.monitoring || "ok-strict"
  };
  const hasBudgetPref = typeof userPrefs.budget === "string" && userPrefs.budget.length > 0;
  const hasPowertrainPref =
    userPrefs.powertrain === "ev" || userPrefs.powertrain === "gas";
  const hasDrivingPref = userPrefs.driving === "city" || userPrefs.driving === "mixed";
  const hasWeatherPref = userPrefs.weather === "rain-snow";
  const hasMonitorPref =
    userPrefs.monitoring === "ok-strict" || userPrefs.monitoring === "prefer-relaxed";

  const weights = {
    handsFree: 0.26,
    highway: 0.26,
    rain: 0.22,
    reliability: 0.26,
    city: 0,
    monitor: 0
  };

  if (hasDrivingPref && prefs.driving === "city") {
    weights.city += 0.28;
    weights.highway -= 0.14;
    weights.reliability -= 0.14;
  } else if (hasDrivingPref && prefs.driving === "mixed") {
    weights.city += 0.16;
    weights.highway -= 0.08;
    weights.reliability -= 0.08;
  }

  if (hasWeatherPref) {
    weights.rain += 0.14;
    weights.reliability -= 0.08;
    weights.highway -= 0.06;
  }

  if (prefs.handsFreeRequired) {
    weights.handsFree += 0.2;
    weights.reliability -= 0.1;
    weights.highway -= 0.1;
  }

  if (hasMonitorPref) {
    if (prefs.monitoring === "prefer-relaxed") {
      weights.monitor += 0.18;
      weights.highway -= 0.09;
      weights.reliability -= 0.09;
    } else {
      weights.monitor += 0.08;
      weights.reliability -= 0.04;
      weights.city -= 0.04;
    }
  }

  for (const key of Object.keys(weights)) {
    weights[key] = Math.max(0, weights[key]);
  }

  const normalized = normalizeWeights(weights);
  const factors = getFactorMap(system, prefs.monitoring);
  const monitorFactor =
    prefs.monitoring === "prefer-relaxed" ? factors.monitorRelaxed : factors.monitorStrict;

  let rawScore =
    normalized.handsFree * factors.handsFree +
    normalized.highway * factors.highway +
    normalized.rain * factors.rain +
    normalized.reliability * factors.reliability +
    normalized.city * factors.city +
    normalized.monitor * monitorFactor;

  if (hasBudgetPref) {
    rawScore += system.priceBand === prefs.budget ? 8 : -4;
  }

  if (hasPowertrainPref && prefs.powertrain === "ev") {
    rawScore += system.ev ? 6 : -8;
  } else if (hasPowertrainPref && prefs.powertrain === "gas") {
    rawScore += system.ev ? -5 : 6;
  }

  if (prefs.handsFreeRequired && !system.handsFree) {
    rawScore -= 18;
  }

  return Math.round(clamp(rawScore, 0, 100));
}

export function getSortedSystems(userPrefs = {}) {
  return SYSTEMS.map((system) => ({
    system,
    score: computeScore(system, userPrefs)
  })).sort((a, b) => b.score - a.score);
}

export function getTopSystems(count = 3, userPrefs = {}) {
  return getSortedSystems(userPrefs).slice(0, count);
}

export function explainMatch(system, userPrefs = {}) {
  const reasons = [];

  if (userPrefs.handsFreeRequired && system.handsFree) {
    reasons.push("Matches your hands-free requirement.");
  }

  if (userPrefs.driving === "highway" && system.highwayFocus) {
    reasons.push("Built for frequent highway driving.");
  }

  if (userPrefs.driving === "city" && system.cityCapable) {
    reasons.push("Handles city and stop-and-go traffic better than average.");
  }

  if (userPrefs.weather === "rain-snow" && system.rainPerformance >= 4) {
    reasons.push("Stronger wet-weather performance.");
  }

  if (userPrefs.monitoring === "prefer-relaxed" && system.driverMonitoringStrictness <= 2) {
    reasons.push("Monitoring is on the more relaxed side.");
  }

  if (userPrefs.budget && userPrefs.budget === system.priceBand) {
    reasons.push("Fits your budget band.");
  }

  if (userPrefs.powertrain === "ev" && system.ev) {
    reasons.push("Available in EV-focused trims.");
  }

  if (!reasons.length) {
    reasons.push("Balanced score across highway support, weather handling, and overall usability.");
  }

  return reasons.slice(0, 3);
}

export function track(event, props = {}) {
  const payload = {
    event,
    props,
    ts: new Date().toISOString()
  };
  console.log("[track]", payload);
}

export function serializePrefsToQuery(prefs = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(prefs)) {
    if (value !== "" && value !== null && value !== undefined) {
      query.set(key, String(value));
    }
  }
  return query.toString();
}

export function parsePrefsFromQuery(search = window.location.search) {
  const query = new URLSearchParams(search);
  return {
    budget: query.get("budget") || "",
    powertrain: query.get("powertrain") || "either",
    handsFreeRequired: query.get("handsFreeRequired") === "true",
    driving: query.get("driving") || "highway",
    weather: query.get("weather") || "clear",
    monitoring: query.get("monitoring") || "ok-strict"
  };
}

export function saveState(partial = {}) {
  const current = loadState();
  const next = {
    ...current,
    ...partial,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    return JSON.parse(raw);
  } catch (error) {
    console.warn("Failed to parse saved state", error);
    return {};
  }
}

export function initEmailCapture(root = document) {
  const forms = Array.from(root.querySelectorAll(".email-capture"));
  if (!forms.length) {
    return;
  }

  forms.forEach((form) => {
    const input = form.querySelector('input[type="email"]');
    const status = form.querySelector("[data-email-status]");
    const copyBtn = form.querySelector("[data-copy-email]");
    const source = form.getAttribute("data-source") || window.location.pathname;

    if (!input) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = input.value.trim();

      if (!isValidEmail(email)) {
        if (status) {
          status.textContent = "Please enter a valid email address.";
        }
        input.focus();
        return;
      }

      const subject = encodeURIComponent("AutoPilot ADAS Finder updates");
      const body = encodeURIComponent(
        `Please add this email to updates list: ${email}\nSource: ${source}\nPage: ${window.location.href}`
      );
      track("email_capture_submit", { emailDomain: email.split("@")[1] || "unknown", source });
      if (status) {
        status.textContent = "Opening your email app...";
      }
      window.location.href = `mailto:updates@example.com?subject=${subject}&body=${body}`;
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const fallbackAddress = "updates@example.com";
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(fallbackAddress);
          } else {
            const temp = document.createElement("textarea");
            temp.value = fallbackAddress;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            temp.remove();
          }
          if (status) {
            status.textContent = "Copied updates@example.com";
          }
          track("email_capture_copy", { source });
        } catch (error) {
          if (status) {
            status.textContent = "Could not copy. Please email updates@example.com";
          }
        }
      });
    }
  });
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function createSystemLink(relativePrefix, slug) {
  return `${relativePrefix}systems/${slug}/`;
}

export function createListingsButtons(system) {
  return system.affiliateLinks
    .map(
      (link) =>
        `<a class="btn btn-primary" href="${link.url}" target="_blank" rel="nofollow sponsored noopener">${link.label}</a>`
    )
    .join(" ");
}
