// Countdown to start of pilgrimage: 20 May 2026, 08:00
const target = new Date('2026-05-20T08:00:00').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML =
      '<div style="grid-column: 1/-1; padding: 2rem;"><span style="font-size:2rem">¡Buen Camino! 🐚</span></div>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Map - Camino Muros-Noia route
const map = L.map('map', { scrollWheelZoom: false }).setView([42.85, -8.95], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap',
  maxZoom: 18
}).addTo(map);

const stops = [
  { name: 'Muros',                 coords: [42.7770, -9.0625], desc: 'Inicio · 23 May' },
  { name: 'O Cruceiro de Roo',     coords: [42.7960, -8.9410], desc: 'Etapa 1 · 22,5 km' },
  { name: 'Noia',                  coords: [42.7843, -8.8888], desc: 'Etapa 2 · 18,4 km' },
  { name: 'Urdilde',               coords: [42.8460, -8.7530], desc: 'Etapa 3 · 18,4 km' },
  { name: 'Santiago de Compostela',coords: [42.8806, -8.5446], desc: '⭐ Meta · 19,8 km' }
];

const latlngs = stops.map(s => s.coords);

L.polyline(latlngs, {
  color: '#b86a4a',
  weight: 4,
  opacity: 0.85,
  dashArray: '8, 8'
}).addTo(map);

stops.forEach((s, i) => {
  const isEnd = i === stops.length - 1;
  const isStart = i === 0;
  const icon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background:${isEnd ? '#c9a45c' : isStart ? '#4a6b4a' : '#b86a4a'};
      color:#fff;width:32px;height:32px;border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      font-weight:600;font-family:'Cormorant Garamond',serif;
      box-shadow:0 2px 8px rgba(0,0,0,0.3);border:2px solid #fff;
    ">${isEnd ? '★' : i + 1}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
  L.marker(s.coords, { icon })
    .addTo(map)
    .bindPopup(`<strong>${s.name}</strong><br><small>${s.desc}</small>`);
});

map.fitBounds(latlngs, { padding: [40, 40] });

// Auto-load photos from /fotos
// Place jpg/png files named 01.jpg, 02.jpg... or any name and they will appear if listed below
const photoList = [
  // Add filenames here once placed in fotos/, e.g.: 'leon.jpg', 'obradoiro.jpg'
];

if (photoList.length > 0) {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';
  photoList.forEach(file => {
    const div = document.createElement('div');
    div.className = 'photo';
    div.innerHTML = `<img src="fotos/${file}" alt="${file}" loading="lazy">`;
    gallery.appendChild(div);
  });
}
