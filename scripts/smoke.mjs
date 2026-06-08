const baseUrl = (process.env.BASE_URL || process.argv[2] || "http://localhost:3000").replace(/\/$/, "");

async function readJson(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Expected JSON from ${response.url}, received: ${text.slice(0, 200)}`);
  }
}

async function assertResponse(name, response) {
  if (!response.ok) {
    throw new Error(`${name} failed with HTTP ${response.status}`);
  }
  return readJson(response);
}

async function checkHealth() {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = await assertResponse("Health check", response);

  if (body.status !== "ok" || body.app !== "VibeTrip" || body.supplierMode !== "mock") {
    throw new Error(`Unexpected health payload: ${JSON.stringify(body)}`);
  }

  return body;
}

async function checkPackageSearch() {
  const preferences = {
    destination: "Ibiza",
    departureAirport: "AMS",
    flexibleMonth: "July",
    nights: 5,
    travellers: 2,
    budgetTier: "medium",
    maxBudgetPerPerson: 900,
    paymentPreference: "best-value",
    vibes: ["nightlife", "sunny"],
    settings: ["beach", "island"],
    atmospheres: ["party"],
    hotelStyles: ["resort"],
    flightPreferences: ["direct-only"],
    priority: "overall-value"
  };

  const response = await fetch(`${baseUrl}/api/packages/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(preferences)
  });
  const body = await assertResponse("Package search", response);

  if (!Array.isArray(body.packages) || body.packages.length === 0) {
    throw new Error("Package search returned no ranked packages.");
  }

  if (body.meta?.liveBookable !== false || body.meta?.supplier !== "mock") {
    throw new Error(`Unexpected search metadata: ${JSON.stringify(body.meta)}`);
  }

  return body;
}

try {
  const health = await checkHealth();
  const search = await checkPackageSearch();

  console.log(`Smoke checks passed for ${baseUrl}`);
  console.log(`Health: ${health.status}, packages: ${health.packageCount}, supplier: ${health.supplierMode}`);
  console.log(`Top match: ${search.packages[0].package.title} (${search.packages[0].matchScore})`);
} catch (error) {
  console.error(`Smoke checks failed for ${baseUrl}`);
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
