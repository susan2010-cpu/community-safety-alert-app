// js/map.js

let map;
let markers = {};

// Temporary demo data (this keeps the map working!)
const demoReports = [
  { id: "1", type: "fire", description: "Burning garbage", lat: 0.3476, lng: 32.5825 },
  { id: "2", type: "flood", description: "Road flooded", lat: 0.3500, lng: 32.5900 },
];

// ----------------------
// INIT MAP
// ----------------------
function initMap() {
  map = L.map('map').setView([0.3476, 32.5825], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
  }).addTo(map);

  // Center on user's location if available
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      map.setView([pos.coords.latitude, pos.coords.longitude], 14);
    });
  }
}

// ----------------------
// ADD MARKERS
// ----------------------
function addMarker(report) {
  if (!report.lat || !report.lng) return;

  const color = {
    fire: "red",
    flood: "blue",
    road: "gray",
    power: "orange",
    other: "green"
  }[report.type] || "blue";

  const marker = L.circleMarker([report.lat, report.lng], {
    radius: 8,
    color
  }).addTo(map);

  marker.bindPopup(`
    <strong>${report.type.toUpperCase()}</strong><br>
    ${report.description}
  `);
}

// ----------------------
// FEED LIST
// ----------------------
function updateFeed(reports) {
  const feed = document.getElementById("feedList");
  feed.innerHTML = "";

  reports.forEach(r => {
    const div = document.createElement("div");
    div.className = "feed-item";
    div.innerHTML = `
      <strong>${r.type}</strong> — ${r.description}
    `;
    feed.appendChild(div);
  });
}

// ----------------------
// RUN MAP
// ----------------------
window.addEventListener("DOMContentLoaded", () => {
  initMap();

  // Load demo data first (so map works immediately)
  demoReports.forEach(addMarker);
  updateFeed(demoReports);

  // Firebase version will replace this later
});
