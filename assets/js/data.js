export const SYSTEMS = [
  {
    slug: "bluecruise-plus",
    name: "BlueCruise Plus",
    manufacturer: "Northline Motors",
    models: ["Trailway EV", "Canyon X", "MetroLift"],
    priceBand: "45-60",
    ev: true,
    handsFree: true,
    highwayFocus: true,
    cityCapable: false,
    rainPerformance: 3,
    driverMonitoringStrictness: 4,
    notes: "Best on mapped divided highways; asks for frequent attention checks in traffic.",
    pros: [
      "Confident lane centering at highway speed",
      "Clear steering takeover prompts",
      "Good support network in North America"
    ],
    cons: [
      "Limited city use",
      "Performance drops in heavy rain",
      "Strict camera-based monitoring"
    ],
    bestFor: ["commuters", "long highway trips", "drivers wanting frequent safety prompts"],
    affiliateLinks: [
      { label: "View SUV listings", url: "https://example.com/listings/bluecruise-plus-suv" },
      { label: "View sedan listings", url: "https://example.com/listings/bluecruise-plus-sedan" }
    ]
  },
  {
    slug: "super-cruise-2",
    name: "Super Cruise 2",
    manufacturer: "Granite Auto Group",
    models: ["Summit Touring", "Arcadia EV", "Roadline XL"],
    priceBand: "60-plus",
    ev: true,
    handsFree: true,
    highwayFocus: true,
    cityCapable: false,
    rainPerformance: 4,
    driverMonitoringStrictness: 4,
    notes: "Smooth at speed with strong lane-change logic, but mainly for highway corridors.",
    pros: [
      "Very stable hands-free highway behavior",
      "Strong mapping coverage in major corridors",
      "Good automatic lane-change decisions"
    ],
    cons: [
      "High trim cost",
      "Not built for dense city driving",
      "Still needs constant driver readiness"
    ],
    bestFor: ["premium buyers", "frequent interstate drivers", "drivers who want polished highway automation"],
    affiliateLinks: [
      { label: "View premium listings", url: "https://example.com/listings/super-cruise-2-premium" },
      { label: "View EV listings", url: "https://example.com/listings/super-cruise-2-ev" }
    ]
  },
  {
    slug: "highway-pilot-connect",
    name: "Highway Pilot Connect",
    manufacturer: "Astra Mobility",
    models: ["Astra One", "Astra One EV", "Astra Cross"],
    priceBand: "30-45",
    ev: true,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 3,
    driverMonitoringStrictness: 3,
    notes: "Hands-on assist with strong highway behavior and occasional city support.",
    pros: [
      "Good value in mid-price trims",
      "Predictable adaptive cruise tuning",
      "Useful for mixed suburban traffic"
    ],
    cons: [
      "No true hands-free mode",
      "Can be cautious in cut-in traffic",
      "Requires regular wheel input"
    ],
    bestFor: ["first-time ADAS users", "mixed driving", "mid-budget shoppers"],
    affiliateLinks: [
      { label: "View crossover listings", url: "https://example.com/listings/highway-pilot-connect-crossover" },
      { label: "View EV hatch listings", url: "https://example.com/listings/highway-pilot-connect-ev" }
    ]
  },
  {
    slug: "travel-assist-pro",
    name: "Travel Assist Pro",
    manufacturer: "Rhinefield Automotive",
    models: ["R8 Sportback", "R6 Wagon", "R7 EV"],
    priceBand: "45-60",
    ev: true,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 4,
    driverMonitoringStrictness: 3,
    notes: "Comfortable in rain and traffic; keeps driver engaged through steering touch checks.",
    pros: [
      "Strong lane confidence in wet weather",
      "Natural stop-and-go behavior",
      "Good balance for highway and suburban roads"
    ],
    cons: [
      "No extended hands-free operation",
      "Features can require expensive option packs",
      "Alerts can feel frequent at low speeds"
    ],
    bestFor: ["all-weather drivers", "families", "buyers needing mixed-route support"],
    affiliateLinks: [
      { label: "View family listings", url: "https://example.com/listings/travel-assist-pro-family" },
      { label: "View wagon listings", url: "https://example.com/listings/travel-assist-pro-wagon" }
    ]
  },
  {
    slug: "pilot-assist-advanced",
    name: "Pilot Assist Advanced",
    manufacturer: "Nordmark Vehicles",
    models: ["N90", "N70 Recharge", "N60 Cross"],
    priceBand: "60-plus",
    ev: true,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 5,
    driverMonitoringStrictness: 2,
    notes: "Excellent sensor blending in poor weather; emphasizes smooth steering over speed.",
    pros: [
      "Top-tier wet-weather consistency",
      "Relaxed but clear monitoring prompts",
      "Very smooth following distance control"
    ],
    cons: [
      "Premium pricing",
      "Conservative lane-change decisions",
      "No dedicated hands-free mode"
    ],
    bestFor: ["rain-heavy climates", "comfort-focused drivers", "premium safety shoppers"],
    affiliateLinks: [
      { label: "View EV SUV listings", url: "https://example.com/listings/pilot-assist-advanced-ev" },
      { label: "View luxury listings", url: "https://example.com/listings/pilot-assist-advanced-luxury" }
    ]
  },
  {
    slug: "navi-drive-elite",
    name: "NaviDrive Elite",
    manufacturer: "Pacifica Auto",
    models: ["Pace 5", "Pace 5 EV", "Harbor Max"],
    priceBand: "30-45",
    ev: false,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 3,
    driverMonitoringStrictness: 2,
    notes: "Navigation-linked assist that keeps costs lower but still helps on long drives.",
    pros: [
      "Affordable entry to advanced cruise + centering",
      "Relaxed monitoring thresholds",
      "Good route-based speed adaptation"
    ],
    cons: [
      "Weaker in heavy rain",
      "Not hands-free",
      "Less capable on faded lane markings"
    ],
    bestFor: ["budget-conscious commuters", "drivers preferring relaxed alerts", "gas-hybrid buyers"],
    affiliateLinks: [
      { label: "View hybrid listings", url: "https://example.com/listings/navi-drive-elite-hybrid" },
      { label: "View sedan listings", url: "https://example.com/listings/navi-drive-elite-sedan" }
    ]
  },
  {
    slug: "routeguard-handsfree",
    name: "RouteGuard Handsfree",
    manufacturer: "Atlas EV",
    models: ["Atlas M", "Atlas M Touring", "Atlas S"],
    priceBand: "45-60",
    ev: true,
    handsFree: true,
    highwayFocus: true,
    cityCapable: false,
    rainPerformance: 2,
    driverMonitoringStrictness: 5,
    notes: "Strong straight-highway behavior but very strict eye-tracking and weather limits.",
    pros: [
      "Easy hands-free activation",
      "Crisp lane centering on clear roads",
      "Fast takeover handoff cues"
    ],
    cons: [
      "Disengages early in rain",
      "Very strict monitoring",
      "Not practical for city traffic"
    ],
    bestFor: ["dry-climate highway users", "drivers comfortable with strict monitoring", "EV enthusiasts"],
    affiliateLinks: [
      { label: "View EV listings", url: "https://example.com/listings/routeguard-handsfree-ev" },
      { label: "View touring trim listings", url: "https://example.com/listings/routeguard-handsfree-touring" }
    ]
  },
  {
    slug: "freeway-fusion",
    name: "Freeway Fusion",
    manufacturer: "Metroline Motors",
    models: ["Metroline C", "Metroline C EV", "Metroline LX"],
    priceBand: "under-30",
    ev: false,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 2,
    driverMonitoringStrictness: 2,
    notes: "Entry-level package with useful cruise support but lower confidence in poor weather.",
    pros: [
      "Low cost",
      "Simple controls for new users",
      "Works well in clear highway conditions"
    ],
    cons: [
      "Limited weather tolerance",
      "No hands-free support",
      "More steering correction on curves"
    ],
    bestFor: ["first car buyers", "light highway use", "tight budgets"],
    affiliateLinks: [
      { label: "View budget listings", url: "https://example.com/listings/freeway-fusion-budget" },
      { label: "View compact listings", url: "https://example.com/listings/freeway-fusion-compact" }
    ]
  },
  {
    slug: "lanecloud-assist",
    name: "LaneCloud Assist",
    manufacturer: "Summit Electric",
    models: ["Summit E3", "Summit E3 Plus", "Summit Trail EV"],
    priceBand: "30-45",
    ev: true,
    handsFree: false,
    highwayFocus: false,
    cityCapable: true,
    rainPerformance: 4,
    driverMonitoringStrictness: 3,
    notes: "City-biased assist that performs well in variable weather but needs hands-on driving.",
    pros: [
      "Strong low-speed lane support",
      "Handles stop-and-go smoothly",
      "Reliable in moderate rain"
    ],
    cons: [
      "Not focused on long highway autonomy",
      "No hands-free mode",
      "Can brake early around merges"
    ],
    bestFor: ["urban commuters", "EV owners in wet climates", "mixed city-suburb routes"],
    affiliateLinks: [
      { label: "View city EV listings", url: "https://example.com/listings/lanecloud-assist-city-ev" },
      { label: "View hatchback listings", url: "https://example.com/listings/lanecloud-assist-hatch" }
    ]
  },
  {
    slug: "atlas-drive-assist",
    name: "Atlas Drive Assist",
    manufacturer: "Monarch Auto",
    models: ["Monarch Atlas", "Monarch Atlas Hybrid", "Monarch Peak"],
    priceBand: "under-30",
    ev: false,
    handsFree: false,
    highwayFocus: false,
    cityCapable: true,
    rainPerformance: 3,
    driverMonitoringStrictness: 1,
    notes: "Light-touch assist tuned for everyday commutes and relaxed alerting.",
    pros: [
      "Very approachable alerts",
      "Useful lane centering for city ring roads",
      "Low ownership cost"
    ],
    cons: [
      "Limited high-speed confidence",
      "No hands-free option",
      "Basic sensor package"
    ],
    bestFor: ["city-first drivers", "buyers who dislike strict monitoring", "value shoppers"],
    affiliateLinks: [
      { label: "View value listings", url: "https://example.com/listings/atlas-drive-assist-value" },
      { label: "View hybrid listings", url: "https://example.com/listings/atlas-drive-assist-hybrid" }
    ]
  },
  {
    slug: "horizon-pilot",
    name: "Horizon Pilot",
    manufacturer: "Orion Mobility",
    models: ["Orion H1", "Orion H1 EV", "Orion H2"],
    priceBand: "45-60",
    ev: true,
    handsFree: true,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 4,
    driverMonitoringStrictness: 3,
    notes: "Balanced hands-free highway support with optional low-speed city assist.",
    pros: [
      "Good all-around capability",
      "Reliable lane keeping in moderate rain",
      "Reasonable monitoring strictness"
    ],
    cons: [
      "Feature set depends on subscription tier",
      "Mapped-road limits for full hands-free",
      "Less polished in construction zones"
    ],
    bestFor: ["drivers splitting city and highway", "tech-forward families", "EV and hybrid shoppers"],
    affiliateLinks: [
      { label: "View crossover listings", url: "https://example.com/listings/horizon-pilot-crossover" },
      { label: "View EV listings", url: "https://example.com/listings/horizon-pilot-ev" }
    ]
  },
  {
    slug: "safelane-plus",
    name: "SafeLane Plus",
    manufacturer: "Civicra Motors",
    models: ["Civicra V", "Civicra V Hybrid", "Civicra Tour"],
    priceBand: "30-45",
    ev: false,
    handsFree: false,
    highwayFocus: true,
    cityCapable: true,
    rainPerformance: 5,
    driverMonitoringStrictness: 2,
    notes: "Hands-on system with strong all-weather reliability and user-friendly prompts.",
    pros: [
      "Excellent rain performance for the price",
      "Clear lane and speed guidance",
      "Relaxed monitoring without being careless"
    ],
    cons: [
      "No hands-free mode",
      "Fewer premium automation tricks",
      "Occasional ping-pong on very sharp curves"
    ],
    bestFor: ["all-weather commuters", "practical buyers", "drivers wanting balanced alerts"],
    affiliateLinks: [
      { label: "View midsize listings", url: "https://example.com/listings/safelane-plus-midsize" },
      { label: "View hybrid listings", url: "https://example.com/listings/safelane-plus-hybrid" }
    ]
  }
];

export const PRICE_BAND_LABELS = {
  "under-30": "Under $30k",
  "30-45": "$30k-$45k",
  "45-60": "$45k-$60k",
  "60-plus": "$60k+"
};
