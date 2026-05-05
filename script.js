const $ = (id) => document.getElementById(id);

const apiKeyInput = $("apiKey");
const baseUrlInput = $("baseUrl");
const endpointSelect = $("endpoint");
const submissionIdInput = $("submissionId");
const paramsInput = $("params");
const requestPreview = $("requestPreview");
const output = $("output");
const status = $("status");

function loadConfig() {
  apiKeyInput.value = localStorage.getItem("fcc_api_key") || "";
  baseUrlInput.value = localStorage.getItem("fcc_base_url") || "https://publicapi.fcc.gov/ecfs";
}

function saveConfig() {
  localStorage.setItem("fcc_api_key", apiKeyInput.value.trim());
  localStorage.setItem("fcc_base_url", baseUrlInput.value.trim());
  status.textContent = "Saved configuration.";
}

function parseParams() {
  const text = paramsInput.value.trim();
  if (!text) return {};
  return JSON.parse(text);
}

function buildUrl(downloadPlan = false) {
  const apiKey = apiKeyInput.value.trim();
  const baseUrl = baseUrlInput.value.trim().replace(/\/$/, "");
  const endpoint = endpointSelect.value;

  if (!apiKey) throw new Error("API key is required.");

  let path = endpoint;
  if (endpoint === "filing") {
    const id = submissionIdInput.value.trim();
    if (!id) throw new Error("Submission ID is required for /filing/{id_submission}.");
    path = `filing/${encodeURIComponent(id)}`;
  }

  const url = new URL(`${baseUrl}/${path}`);
  const params = parseParams();
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));

  url.searchParams.set("api_key", apiKey);
  if (downloadPlan) url.searchParams.set("type", "downloadplan");

  return url;
}

async function run(downloadPlan = false) {
  try {
    status.textContent = "Loading...";
    const url = buildUrl(downloadPlan);
    requestPreview.textContent = url.toString();

    const res = await fetch(url);
    const text = await res.text();
    let data;

    try {
      data = JSON.parse(text);
      output.textContent = JSON.stringify(data, null, 2);
    } catch {
      output.textContent = text;
    }

    status.textContent = `HTTP ${res.status} ${res.statusText}`;
  } catch (err) {
    status.textContent = "Request failed";
    output.textContent = err.message;
  }
}

$("saveConfig").addEventListener("click", saveConfig);
$("run").addEventListener("click", () => run(false));
$("downloadPlan").addEventListener("click", () => run(true));
$("reset").addEventListener("click", () => {
  paramsInput.value = "{}";
  submissionIdInput.value = "";
  output.textContent = "Run a request to view JSON output.";
  requestPreview.textContent = "No request yet.";
  status.textContent = "Reset complete.";
});

loadConfig();
