// placeholder for gallery
const placeholderImages = [
  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80',
];

// data for tourist spot
const attractions = [
  {
    name: "Penaranda River Irrigation System", 
    lat: 15.348471, 
    lng: 121.009922,
    type: "Landmark",
    description: "The historic Penaranda River Irrigation System is a vital agricultural infrastructure that has supported local farming communities for decades. This engineering marvel provides water to thousands of hectares of rice fields, making it a cornerstone of Nueva Ecija's agricultural economy.",
    image: "dam.jpg",
    markerImage: "dam.jpg",
    galleryImages: ["iri.png", "dams1.jpg", "dams2.jpg", "dams3.jpg", "dams4.jpg"],
    hours: "6:00 AM - 7:00PM",
    bestTime: "Morning",
    visited: false
  },
  { 
    name: "St. Francis of Assisi Parish Church", 
    lat: 15.353790, 
    lng: 121.002106,
    type: "Church",
    description: "The St. Francis of Assisi Parish Church stands as a historical and spiritual landmark in Peñaranda. Built during the Spanish colonial era, this beautiful church features traditional Filipino-Spanish architecture.",
    image: "st.francis.jpg",
    markerImage: "st.francis.jpg",
    galleryImages: ["st1.jpg", "st2.jpg", "st3.jpg", "st4.jpg", "st5.jpg"],
    hours: "6:00 AM - 7:00 PM",
    bestTime: "Weekends",
    visited: false
  },
  { 
    name: "D'Mariner's Resort", 
    lat: 15.324268, 
    lng: 121.026410,
    type: "Resort",
    description: "D'Mariner's Resort is a popular family destination offering various recreational facilities including swimming pools, picnic areas, and function halls.",
    image: "dmariners.jpg",
    markerImage: "mariners.jpg",
    galleryImages: ["mariners1.jpg", "mariners2.jpg", "mariners3", "mariners4","mariners5"],
    hours: "8:00 AM - 10:00 PM",
    bestTime: "Weekends",
    visited: false
  },
  { 
    name: "Kristine Rica Resort", 
    lat: 15.369800, 
    lng: 121.014040,
    type: "Resort",
    description: "Kristine Rica Resort offers a tranquil environment perfect for relaxation and family bonding.",
    image: "kristinerica.jpg",
    markerImage: "kristine.jpg",
    galleryImages: ["kristine1.jpg", "kristine2.jpg","kristine3.jpg", "kristine4.jpg", "kristine5.jpg" ],
    hours: "7:00 AM - 8:00 PM",
    bestTime: "Afternoon",
    visited: false
  },
  { 
    name: "Razon Farm", 
    lat: 15.373033, 
    lng: 121.002719,
    type: "Farm",
    description: "Razon Farm offers visitors a unique agricultural experience where they can learn about local farming practices and enjoy fresh farm produce.",
    image: "razonfarm.jpg",
    markerImage: "razon.jpg",
    galleryImages: ["razon1.jpg", "razon2.jpg", "razon3.jpg", "razon4.jpg", "razon5.jpg"],
    hours: "7:00 AM - 5:00 PM",
    bestTime: "Morning",
    visited: false
  },
  { 
    name: "Balong's Kitchenete", 
    lat: 15.357245, 
    lng: 120.986996,
    type: "Restaurant",
    description: "Balong's Kitchenete is famous for its delicious Filipino comfort food, particularly their specialty grilled dishes and home-style cooking.",
    image: "balongsh.jpg",
    markerImage: "balongs.jpg",
    galleryImages: ["balongs1.jpg", "balongs2.jpg", "balongs3.jpg", "balongs4.jpg", "balongs5.jpg"],
    hours: "Open 24/7",
    bestTime: "Lunch/Dinner",
    visited: false
  },
  { 
    name: "KSweeTea", 
    lat: 15.357746, 
    lng: 120.988891,
    type: "Restaurant",
    description: "KSweeTea is a popular spot for refreshing beverages and light snacks, offering a wide variety of milk teas, fruit teas, and coffee drinks.",
    image: "ks.jpg",
    markerImage: "ksweetea.jpg",
    galleryImages: ["ksweetea1.jpg", "ksweetea2.jpg", "ksweetea3.jpg", "ksweetea4.jpg", "ksweetea5.jpg"],
    hours: "4:00 PM - 10:00 PM",
    bestTime: "Afternoon",
    visited: false
  },
  { 
    name: "Grainsmart Cafe", 
    lat: 15.352544, 
    lng: 121.003850,
    type: "Cafe",
    description: "Grainsmart Cafe offers a cozy atmosphere perfect for coffee lovers and those seeking a quiet place to work or relax.",
    image: "grainsmart.jpg",
    markerImage: "grainsmart.jpg",
    galleryImages: ["gsmart1.jpg","gsmart2.jpg", "gsmart3.jpg", "gsmart4.jpg","gsmart5.jpg"],
    hours: "3:00 PM - 11:00 PM",
    bestTime: "Afternoon/Evening",
    visited: false
  }
];

// Global Variables
const status = document.getElementById("status");
const locateBtnMap = document.getElementById("locateBtnMap");
const resetViewBtn = document.getElementById("resetViewBtn");
const clearRouteBtn = document.getElementById("clearRouteBtn");
const nearestBtn = document.getElementById('nearestBtn');
const totalSpots = document.getElementById('totalSpots');
const nearbySpots = document.getElementById('nearbySpots');
const visitedSpots = document.getElementById('visitedSpots');
const routeInfo = document.getElementById("routeInfo");
const routeDistance = document.getElementById("routeDistance");
const routeTime = document.getElementById("routeTime");
const closeRouteBtn = document.getElementById("closeRouteBtn");
const themeButtons = document.querySelectorAll('.theme-btn');
const mapThemeButtons = document.querySelectorAll('.map-theme-btn');
const destinationPanel = document.getElementById('destinationPanel');
const destinationBody = document.getElementById('destinationBody');
const closePanelBtn = document.getElementById('closePanelBtn');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');

let map;
let userMarker = null;
let routingControl = null;
let markers = [];
let currentMapTheme = 'dark';
let currentTileLayer = null;
let currentZoomLevel = 14;
let activePopup = null;

const mapThemes = {
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; OpenStreetMap contributors'
  },
  light: {
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; OpenStreetMap contributors'
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: '&copy; Esri'
  }
};

// STATUS UPDATER
function setStatus(msg, type = 'info') {
  const icons = { info: 'fa-info-circle', success: 'fa-check-circle', warning: 'fa-exclamation-triangle', error: 'fa-times-circle' };
  const colors = { info: 'var(--primary)', success: 'var(--success)', warning: 'var(--secondary)', error: 'var(--accent)' };
  status.innerHTML = `<i class="fas ${icons[type]}"></i> ${msg}`;
  status.style.borderLeftColor = colors[type];
}

// UPDATE STATS PANEL
function updateStats() {
  let visitedCount = 0;
  attractions.forEach(spot => spot.visited ? visitedCount++ : null);
  visitedSpots.textContent = visitedCount;
  totalSpots.textContent = attractions.length;
  
  if (window.__userPos) {
    let nearbyCount = 0;
    attractions.forEach(spot => {
      const d = haversine(window.__userPos.lat, window.__userPos.lng, spot.lat, spot.lng);
      if (d < 2000) nearbyCount++;
    });
    nearbySpots.textContent = nearbyCount;
  }
}

// HAVERSINE DISTANCE CALCULATION
function haversine(lat1, lon1, lat2, lon2) {
  const toRad = v => v * Math.PI / 180;
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// CLEAR ROUTE
function clearRoute() {
  if (routingControl) map.removeControl(routingControl);
  routeInfo.classList.remove('active');
  destinationPanel.classList.remove('active');
  setStatus('Route cleared', 'info');
}

// SHOW ROUTE INFO
function showRouteInfo(distance, time) {
  routeDistance.textContent = distance;
  routeTime.textContent = time;
  routeInfo.classList.add('active');
}

// IMAGE MODAL FUNCTIONS
function openImageModal(imageSrc, caption) {
  modalImage.src = imageSrc;
  modalCaption.textContent = caption;
  imageModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeImageModal() {
  imageModal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// SHOW DESTINATION PANEL
function showDestinationPanel(spot) {
  const emoji = getEmojiForType(spot.type);
  
  // Get all images for gallery (exactly 5 images)
  let galleryImages = spot.galleryImages || [];
  
  // Ensure we have exactly 5 images
  while (galleryImages.length < 5) {
    galleryImages.push(placeholderImages[galleryImages.length % placeholderImages.length]);
  }
  
  if (galleryImages.length > 5) {
    galleryImages = galleryImages.slice(0, 5);
  }
  
  // Create gallery HTML (5 images)
  let galleryHTML = '';
  if (galleryImages.length > 0) {
    galleryHTML = `
      <div class="destination-gallery">
        ${galleryImages.map((img, index) => `
          <div class="destination-gallery-item" onclick="openImageModal('${img}', '${spot.name} - Image ${index + 1}')">
            <img src="${img}" alt="${spot.name} Image ${index + 1}" onerror="this.src='${placeholderImages[index % placeholderImages.length]}'">
          </div>
        `).join('')}
      </div>
    `;
  }
  
  // Create info grid HTML
  const infoGridHTML = `
    <div class="destination-info-grid">
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-clock"></i></div>
        <div class="info-label">Operating Hours</div>
        <div class="info-value">${spot.hours || 'Not specified'}</div>
      </div>
      <div class="info-card">
        <div class="info-icon"><i class="fas fa-sun"></i></div>
        <div class="info-label">Best Time to Visit</div>
        <div class="info-value">${spot.bestTime || 'Anytime'}</div>
      </div>
    </div>
  `;
  
  // Create action buttons HTML
  const actionButtonsHTML = `
    <div class="destination-actions">
      <button class="action-btn primary" onclick="calculateRoute(${spot.lat}, ${spot.lng}, '${spot.name.replace(/'/g, "\\'")}', ${attractions.indexOf(spot)})">
        <i class="fas fa-route"></i> Get Route
      </button>
      <button class="action-btn secondary" onclick="clearRoute()">
        <i class="fas fa-times"></i> Close Panel
      </button>
    </div>
  `;
  
  destinationBody.innerHTML = `
    <div class="destination-title">
      <h2 class="destination-name">${emoji} ${spot.name}</h2>
      <span class="destination-type">${spot.type}</span>
    </div>
    
    <div class="destination-main-image">
      <img src="${spot.image || spot.markerImage}" alt="${spot.name}" onerror="this.src='${placeholderImages[0]}'">
    </div>
    
    ${galleryHTML}
    
    <div class="destination-description">
      <p>${spot.description}</p>
    </div>
    
    ${infoGridHTML}
    ${actionButtonsHTML}
  `;
  
  destinationPanel.classList.add('active');
}

// CALCULATE ROUTE
function calculateRoute(destinationLat, destinationLng, destinationName, destinationIndex) {
  if (!window.__userPos) {
    setStatus("Please detect your location first to calculate route.", 'warning');
    return;
  }

  clearRoute();

  const start = L.latLng(window.__userPos.lat, window.__userPos.lng);
  const end = L.latLng(destinationLat, destinationLng);

  routingControl = L.Routing.control({
    waypoints: [start, end],
    routeWhileDragging: false,
    showAlternatives: false,
    fitSelectedRoutes: false,
    show: false,
    createMarker: () => null,
    lineOptions: { styles: [{ color: '#8b5cf6', opacity: 0.8, weight: 6 }] }
  }).addTo(map);

  routingControl.on('routesfound', function(e) {
    const routes = e.routes;
    if (routes && routes.length > 0) {
      const route = routes[0];
      const distance = (route.summary.totalDistance / 1000).toFixed(1) + ' km';
      const time = Math.round(route.summary.totalTime / 60) + ' mins';
      
      showRouteInfo(distance, time);
      setStatus(`Route to ${destinationName} calculated: ${distance} (${time})`, 'success');
    }
  });
}

// RESPONSIVE POPUP FUNCTIONS
function getPopupClassForZoom(zoom) {
  if (zoom <= 12) {
    return 'zoom-level-small';
  } else if (zoom <= 16) {
    return 'zoom-level-medium';
  } else {
    return 'zoom-level-large';
  }
}

function createResponsivePopupContent(spot, idx) {
  const zoomClass = getPopupClassForZoom(currentZoomLevel);
  return `
    <div class="leaflet-popup-custom ${zoomClass}">
      <div class="leaflet-popup-header">
        <div class="leaflet-popup-emoji">${getEmojiForType(spot.type)}</div>
        <div class="leaflet-popup-content-container">
          <h3 class="leaflet-popup-title">${spot.name}</h3>
          <div class="leaflet-popup-type-badge">
            <span class="leaflet-popup-type">${spot.type}</span>
          </div>
        </div>
      </div>
      <div class="leaflet-popup-buttons">
        <button class="leaflet-popup-button route" onclick="calculateRoute(${spot.lat}, ${spot.lng}, '${spot.name.replace(/'/g, "\\'")}', ${idx})">
          <i class="fas fa-route"></i> Get Route
        </button>
        <button class="leaflet-popup-button details" onclick="showPlaceDetailsOnMarkerClick(${JSON.stringify(spot).replace(/"/g, '&quot;')}, ${idx})">
          <i class="fas fa-info-circle"></i> Details
        </button>
      </div>
    </div>
  `;
}

function updatePopupSizeForZoom(zoom) {
  currentZoomLevel = zoom;
  const zoomClass = getPopupClassForZoom(zoom);
  
  document.querySelectorAll('.leaflet-popup').forEach(popup => {
    const contentWrapper = popup.querySelector('.leaflet-popup-content-wrapper');
    if (contentWrapper) {
      contentWrapper.classList.remove('zoom-level-small', 'zoom-level-medium', 'zoom-level-large');
      contentWrapper.classList.add(zoomClass);
      
      const customContent = contentWrapper.querySelector('.leaflet-popup-custom');
      if (customContent) {
        customContent.classList.remove('zoom-level-small', 'zoom-level-medium', 'zoom-level-large');
        customContent.classList.add(zoomClass);
      }
    }
  });
}

// SHOW PLACE DETAILS ON MARKER CLICK
function showPlaceDetailsOnMarkerClick(spot, idx) {
  attractions[idx].visited = true;
  updateStats();
  
  showDestinationPanel(spot);
  map.flyTo([spot.lat, spot.lng], 16, { duration: 1 });
  setStatus(`Now viewing: ${spot.name}`, 'success');
}

// SEARCH FUNCTIONS
function searchPlaces(query) {
  const results = [];
  const lowerQuery = query.toLowerCase().trim();
  
  if (lowerQuery === '') {
    return results;
  }
  
  attractions.forEach((spot, idx) => {
    const nameMatch = spot.name.toLowerCase().includes(lowerQuery);
    const typeMatch = spot.type.toLowerCase().includes(lowerQuery);
    const descMatch = spot.description.toLowerCase().includes(lowerQuery);
    
    if (nameMatch || typeMatch || descMatch) {
      results.push({ spot, idx });
    }
  });
  
  return results;
}

function displaySearchResults(results) {
  if (results.length === 0) {
    searchResults.innerHTML = `
      <div class="search-result-item" style="text-align: center; padding: 20px;">
        <p style="color: var(--text-muted);">No results found</p>
      </div>
    `;
    searchResults.classList.add('active');
    return;
  }
  
  let html = '';
  results.forEach(({ spot, idx }) => {
    const emoji = getEmojiForType(spot.type);
    html += `
      <div class="search-result-item" data-index="${idx}">
        <div class="search-result-emoji">${emoji}</div>
        <div class="search-result-content">
          <h4>${spot.name}</h4>
          <span class="search-result-type">${spot.type}</span>
        </div>
      </div>
    `;
  });
  
  searchResults.innerHTML = html;
  searchResults.classList.add('active');
  
  const resultItems = searchResults.querySelectorAll('.search-result-item');
  resultItems.forEach(item => {
    item.addEventListener('click', function() {
      const idx = parseInt(this.getAttribute('data-index'));
      attractions[idx].visited = true;
      updateStats();
      showDestinationPanel(attractions[idx]);
      map.flyTo([attractions[idx].lat, attractions[idx].lng], 16, { duration: 1 });
      searchInput.value = '';
      searchResults.classList.remove('active');
      setStatus(`Now viewing: ${attractions[idx].name}`, 'success');
    });
  });
}

// THEME FUNCTIONS
function changeMapTheme(theme) {
  if (currentTileLayer) map.removeLayer(currentTileLayer);
  const themeConfig = mapThemes[theme];
  currentTileLayer = L.tileLayer(themeConfig.url, { attribution: themeConfig.attribution, maxZoom: 20 }).addTo(map);
  currentMapTheme = theme;
  mapThemeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.theme === theme));
}

function changeUITheme(theme) {
  document.body.className = `${theme}-mode`;
  themeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.theme === theme));
}

// FOCUS PLACE
function focusPlace(idx) {
  const entry = markers[idx];
  if (!entry) return;
  
  attractions[idx].visited = true;
  updateStats();
  
  map.flyTo([entry.spot.lat, entry.spot.lng], 16, { duration: 1 });
  showDestinationPanel(entry.spot);
  setStatus(`Now viewing: ${entry.spot.name}`, 'success');
}

// MARKER ICON FUNCTIONS
function makePictureIcon(imageUrl) {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="picture-marker">
        <img src="${imageUrl}" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80'">
      </div>
    `,
    iconSize: [60, 60],
    popupAnchor: [0, -30]
  });
}

function makeUserIcon() {
  return L.divIcon({
    className: 'user-location-marker',
    html: '<div class="user-marker"><i class="fas fa-user"></i></div>',
    iconSize: [50, 50],
    popupAnchor: [0, -25]
  });
}

// GEOLOCATION FUNCTION
function detectLocation() {
  if (!navigator.geolocation) {
    setStatus("Geolocation is not supported by your browser.", 'error');
    return;
  }
  
  locateBtnMap.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
  locateBtnMap.disabled = true;
  
  navigator.geolocation.getCurrentPosition((pos) => {
    const lat = pos.coords.latitude, lng = pos.coords.longitude;
    window.__userPos = { lat, lng };

    if (userMarker) map.removeLayer(userMarker);
    
    userMarker = L.marker([lat, lng], { icon: makeUserIcon() }).addTo(map)
      .bindPopup('<strong>You are here</strong><br>Your current location')
      .openPopup();

    map.flyTo([lat, lng], 16, { duration: 1.5 });
    setStatus(`Location found!`, 'success');
    updateStats();
    
    locateBtnMap.innerHTML = '<i class="fas fa-location-crosshairs"></i> Detect My Location';
    locateBtnMap.disabled = false;
  }, () => {
    setStatus("Location access denied or unavailable.", 'error');
    locateBtnMap.innerHTML = '<i class="fas fa-location-crosshairs"></i> Detect My Location';
    locateBtnMap.disabled = false;
  }, { enableHighAccuracy: true, timeout: 15000 });
}

// INITIALIZE APPLICATION
function initApp() {
  const defaultCenter = [15.351389, 121.011389];
  map = L.map("map").setView(defaultCenter, 14);
  changeMapTheme('dark');

  map.on('zoomend', function() {
    currentZoomLevel = map.getZoom();
    updatePopupSizeForZoom(currentZoomLevel);
  });

  function refreshMapSize() { 
    try { map.invalidateSize(); } catch (e) {} 
  }
  setTimeout(refreshMapSize, 200);
  window.addEventListener("resize", refreshMapSize);

  markers = attractions.map((spot, idx) => {
    const icon = makePictureIcon(spot.markerImage);
    const marker = L.marker([spot.lat, spot.lng], { icon }).addTo(map);
    
    const popupContent = createResponsivePopupContent(spot, idx);
    const popup = L.popup({
      className: 'responsive-popup',
      autoPan: true,
      closeButton: true,
      maxWidth: 450,
      minWidth: 250
    }).setContent(popupContent);
    
    marker.bindPopup(popup);
    
    marker.on('popupopen', function() {
      activePopup = this;
    });
    
    marker.on('click', function(e) {
      if (e.originalEvent && e.originalEvent.target.closest('.leaflet-popup-content')) {
        return;
      }
      attractions[idx].visited = true;
      updateStats();
      showPlaceDetailsOnMarkerClick(spot, idx);
    });
    
    return { spot, marker };
  });

  updateStats();

  // EVENT LISTENERS
  searchInput.addEventListener('input', function() {
    const query = this.value;
    if (query.length >= 1) {
      const results = searchPlaces(query);
      displaySearchResults(results);
    } else {
      searchResults.classList.remove('active');
    }
  });

  document.addEventListener('click', function(e) {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('active');
    }
  });

  nearestBtn.addEventListener('click', () => {
    if (!window.__userPos) {
      setStatus("Please detect your location first to find the nearest place.", 'warning');
      return;
    }
    
    const ul = window.__userPos.lat, uln = window.__userPos.lng;
    let best = null, bestD = Infinity;
    
    markers.forEach(({spot}, idx) => {
      const d = haversine(ul, uln, spot.lat, spot.lng);
      if (d < bestD) { bestD = d; best = { idx, d }; }
    });
    
    if (best) {
      attractions[best.idx].visited = true;
      updateStats();
      showDestinationPanel(attractions[best.idx]);
      map.flyTo([attractions[best.idx].lat, attractions[best.idx].lng], 16, { duration: 1 });
      setStatus(`Nearest spot: ${markers[best.idx].spot.name} (${(best.d/1000).toFixed(2)} km away)`, 'success');
    }
  });

  locateBtnMap.addEventListener("click", detectLocation);
  resetViewBtn.addEventListener("click", () => {
    map.flyTo(defaultCenter, 14, { duration: 1 });
    setStatus("Map centered on Peñaranda", 'info');
  });
  clearRouteBtn.addEventListener("click", clearRoute);
  closeRouteBtn.addEventListener("click", clearRoute);
  closePanelBtn.addEventListener("click", clearRoute);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => changeUITheme(btn.dataset.theme));
  });

  mapThemeButtons.forEach(btn => {
    btn.addEventListener('click', () => changeMapTheme(btn.dataset.theme));
  });

  // Close modal when clicking outside
  imageModal.addEventListener('click', function(e) {
    if (e.target === this) {
      closeImageModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && imageModal.classList.contains('active')) {
      closeImageModal();
    }
  });

  setStatus("Welcome to Peñaranda Explorer! Click any marker to see details or use 'Get Route' for directions.", 'info');
}

// GET EMOJI FOR TYPE
function getEmojiForType(type) {
  const emojiMap = {
    'Landmark': '🏞️',
    'Resort': '🏖️',
    'Restaurant': '🍽️',
    'Church': '⛪',
    'Farm': '🚜',
    'Cafe': '☕',
  };
  return emojiMap[type] || '📍';
}

// INITIALIZE APP WHEN LIBRARIES ARE LOADED
if (typeof L === "undefined") {
  setStatus("Map library failed to load. Please check your internet connection.", 'error');
} else {
  initApp();
}

// MAKE FUNCTIONS AVAILABLE GLOBALLY
window.focusPlace = focusPlace;
window.calculateRoute = calculateRoute;
window.showPlaceDetailsOnMarkerClick = showPlaceDetailsOnMarkerClick;
window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;
window.clearRoute = clearRoute;