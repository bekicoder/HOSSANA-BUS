async function getCityName(lat, lng) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
    );
    const data = await response.json();
    const city = data.address.city || data.address.town || data.address.village || data.address.county;
    return city || "Unknown city";
  } catch (err) {
    console.error(err);
    return "Unknown city";
  }
}

// 2️⃣ Setup map layers
const street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
});

const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri'
});

const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenTopoMap contributors'
});

// 3️⃣ Initialize map
const map = L.map("map", {
  center: [0, 0],
  zoom: 16,
  layers: [satellite]
});

const basemaps = {
  "Street": street,
  "Satellite": satellite,
  "Topographic": topo
};

L.control.layers(basemaps).addTo(map);

// 4️⃣ Add marker
const marker = L.marker([0, 0]).addTo(map);

// 5️⃣ Get user's location
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;

    const city = await getCityName(lat, lng);

    marker.setLatLng([lat, lng])
          .bindPopup(city)
          .openPopup();

    map.setView([lat, lng], 16);

    // Display city in div
    document.getElementById("city").innerText = "CURRENT CITY: " + city;
  }, err => {
    console.error("Geolocation error:", err);
    document.getElementById("city").innerText = "Unable to get location";
  });
}
