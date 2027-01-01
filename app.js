const assets = [
  { name: "Makueni Maize Cooperative", sub: "WRS-KE-4821 · Agriculture", type: "Warehouse receipt", value: "KES 38.4M", progress: 92, status: "Verified" },
  { name: "Athi River Logistics Hub", sub: "RWA-REA-119 · Real estate", type: "Lease receivables", value: "KES 64.8M", progress: 78, status: "Review" },
  { name: "Lake Turkana Solar III", sub: "RWA-NRG-204 · Renewable", type: "Project tranche", value: "KES 46.2M", progress: 88, status: "Verified" },
  { name: "Naivasha Cold Storage", sub: "RWA-LOG-088 · Logistics", type: "Offtake claim", value: "KES 34.8M", progress: 64, status: "Pending" }
];

const settlements = [
  ["STL-2027-0912", "M-PESA Paybill", "Makueni Cooperative", "KES 4,250,000", "Completed"],
  ["STL-2027-0911", "Bank EFT", "Athi River Logistics", "KES 8,100,000", "Completed"],
  ["STL-2027-0910", "M-PESA Paybill", "Lake Turkana Solar", "KES 245,000", "Completed"],
];

function statusTag(status) {
  const cls = status === "Verified" ? "verified" : status === "Pending" ? "pending" : "review";
  return `<span class="tag ${cls}">${status}</span>`;
}

function renderAssets() {
  document.getElementById("priorityAssets").innerHTML = assets.slice(0, 3).map(a => `
    <div class="asset-row">
      <div><div class="asset-name">${a.name}</div><div class="asset-sub">${a.sub}</div></div>
      <div><div class="asset-sub">${a.type}</div><strong>${a.value}</strong></div>
      <div><div class="progress"><span style="width:${a.progress}%"></span></div></div>
      ${statusTag(a.status)}
    </div>`).join("");

  document.getElementById("assetTable").innerHTML = `<table class="table"><thead><tr><th>Asset</th><th>Instrument</th><th>Value</th><th>Verification</th><th>Status</th></tr></thead><tbody>${assets.map(a => `
    <tr><td><strong>${a.name}</strong><div class="asset-sub mono">${a.sub}</div></td><td>${a.type}</td><td>${a.value}</td><td><div class="progress" style="min-width:100px"><span style="width:${a.progress}%"></span></div></td><td>${statusTag(a.status)}</td></tr>`).join("")}</tbody></table>`;
}

function renderSettlements() {
  document.getElementById("settlementRows").innerHTML = settlements.map(s => `<tr><td class="mono">${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td><strong>${s[3]}</strong></td><td><span class="tag verified">${s[4]}</span></td></tr>`).join("");
}

function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${id}`));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === id));
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.view)));
document.querySelectorAll("[data-view-link]").forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.viewLink)));
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

document.querySelectorAll("[data-chart]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-chart]").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  const quarter = btn.dataset.chart === "quarter";
  document.querySelectorAll(".bar").forEach((bar, i) => bar.style.height = `${quarter ? [45,62,58,72,68,86,92][i] : [38,52,47,68,61,78,88][i]}%`);
}));

document.querySelectorAll("[data-action]").forEach(btn => btn.addEventListener("click", () => {
  const action = btn.dataset.action;
  if (action === "new-asset") showView("assets"), toast("Use the asset registry to complete verification");
  if (action === "run-screening") toast("Sanctions and PEP screening completed");
  if (action === "new-settlement") {
    settlements.unshift(["STL-2027-0913", "M-PESA Paybill", "New beneficiary", "KES 125,000", "Completed"]);
    renderSettlements(); toast("Draft settlement created");
  }
  if (action === "copy-token") navigator.clipboard?.writeText("sandbox_token_ujz_kenya").then(() => toast("Sandbox token copied"));
  if (action === "run-request") {
    document.getElementById("apiCode").textContent = `HTTP/1.1 200 OK
X-Request-ID: req_ujz_4821

{
  "asset_id": "UA-4821",
  "attestation_id": "att_82f91",
  "status": "verified",
  "verified_at": "2027-01-01T20:59:23Z"
}`;
  }
}));

document.getElementById("kycForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("onboardingStatus").textContent = "Submitted";
  document.getElementById("onboardingStatus").className = "tag verified";
  toast("KYC/KYB application submitted for verification");
});

renderAssets();
renderSettlements();
