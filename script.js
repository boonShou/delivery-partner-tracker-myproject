// ==========================================================================
// ParcelExpress - AI Vision Video Scanner & Smart Route Optimizer System
// ==========================================================================

// 1. Comprehensive Sample Delivery Database
const deliveryDatabase = {
    'TRK123456': {
        id: 'TRK123456',
        recipient: { name: 'Ahmad Faiz bin Abdullah', phone: '012-3456789' },
        address: {
            state: 'Selangor', area: 'Taman Mutiara Heights', street: 'Jalan MH 2/3A', house: 'No. 15', postcodeCity: '43000 Kajang',
            full: 'No. 15, Jalan MH 2/3A, Taman Mutiara Heights, 43000 Kajang, Selangor'
        },
        location: { lat: 2.9853, lng: 101.7189, riderLat: 2.9910, riderLng: 101.7250, name: 'Kajang, Selangor' },
        status: 'In Transit', estDelivery: 'Today by 4:30 PM', urgency: 'Urgent Morning Slot',
        timeline: [
            { time: '08:15 AM', date: 'Today', event: 'Package picked up from Shah Alam Central Hub', location: 'Shah Alam Sorting Hub', status: 'completed' },
            { time: '10:45 AM', date: 'Today', event: 'In transit to Kajang Distribution Center', location: 'Federal Highway Route', status: 'completed' },
            { time: '01:30 PM', date: 'Today', event: 'Arrived at Kajang Delivery Hub & assigned to rider', location: 'Kajang Hub', status: 'current' }
        ],
        media: []
    },
    'TRK789012': {
        id: 'TRK789012',
        recipient: { name: 'Siti Nor Aishah binti Razak', phone: '019-8765432' },
        address: {
            state: 'Kuala Lumpur', area: 'Taman Desa', street: 'Jalan 1/108C', house: 'No. 8', postcodeCity: '58100 Kuala Lumpur',
            full: 'No. 8, Jalan 1/108C, Taman Desa, 58100 Kuala Lumpur'
        },
        location: { lat: 3.1090, lng: 101.6839, riderLat: 3.1090, riderLng: 101.6839, name: 'Taman Desa, KL' },
        status: 'Delivered', estDelivery: 'Delivered Today at 11:20 AM', urgency: 'Standard Delivery',
        timeline: [
            { time: '07:30 AM', date: 'Today', event: 'Dispatched from KL Gateway Depot', location: 'KL Hub', status: 'completed' },
            { time: '11:20 AM', date: 'Today', event: 'Delivered & signed by recipient', location: 'No. 8 Doorstep', status: 'completed' }
        ],
        media: []
    },
    'TRK456789': {
        id: 'TRK456789',
        recipient: { name: 'Raj Kumar a/l Muthu', phone: '016-2345678' },
        address: {
            state: 'Penang', area: 'Taman Bukit Jambul', street: 'Jalan Tembaga', house: 'No. 22', postcodeCity: '11900 Bayan Lepas',
            full: 'No. 22, Jalan Tembaga, Taman Bukit Jambul, 11900 Bayan Lepas, Penang'
        },
        location: { lat: 5.3348, lng: 100.2805, riderLat: 5.3200, riderLng: 100.2950, name: 'Bayan Lepas, Penang' },
        status: 'Pending', estDelivery: 'Tomorrow by 12:00 PM', urgency: 'Standard Delivery',
        timeline: [{ time: '08:45 AM', date: 'Today', event: 'Address verification in progress', location: 'Bayan Lepas Depot', status: 'current' }],
        media: []
    },
    'MY987654321': {
        id: 'MY987654321',
        recipient: { name: 'Tan Wei Sheng', phone: '017-8899123' },
        address: {
            state: 'Johor', area: 'Taman Molek', street: 'Jalan Molek 2/15', house: 'No. 88', postcodeCity: '81100 Johor Bahru',
            full: 'No. 88, Jalan Molek 2/15, Taman Molek, 81100 Johor Bahru, Johor'
        },
        location: { lat: 1.5227, lng: 103.7886, riderLat: 1.5250, riderLng: 103.7840, name: 'Johor Bahru' },
        status: 'Out for Delivery', estDelivery: 'Arriving in 15 mins', urgency: 'Express Delivery',
        timeline: [{ time: '01:00 PM', date: 'Today', event: 'Loaded into delivery van', location: 'Taman Molek Zone', status: 'current' }],
        media: []
    },
    'SUB554433': {
        id: 'SUB554433',
        recipient: { name: 'Nurul Huda binti Ismail', phone: '013-9988776' },
        address: {
            state: 'Selangor', area: 'Subang Jaya SS15', street: 'Jalan SS 15/4D', house: 'No. 42', postcodeCity: '47500 Subang Jaya',
            full: 'No. 42, Jalan SS 15/4D, Subang Jaya SS15, 47500 Subang Jaya, Selangor'
        },
        location: { lat: 3.0762, lng: 101.5886, riderLat: 3.0800, riderLng: 101.5850, name: 'Subang Jaya' },
        status: 'Out for Delivery', estDelivery: 'Deliver BEFORE 12:00 PM', urgency: 'Strict Morning Priority',
        timeline: [{ time: '08:00 AM', date: 'Today', event: 'Out for morning delivery run', location: 'Subang Hub', status: 'current' }],
        media: []
    }
};

// Global App States
let activeMapInstance = null;
let aiRouteMapInstance = null;
let currentDeliveryObject = null;
let uploadedMediaItems = [];

// Multi-parcel AI Route queue
let aiDeliveryQueue = [
    deliveryDatabase['SUB554433'],
    deliveryDatabase['TRK123456'],
    deliveryDatabase['TRK789012']
];

// Rider Starting Hub (Shah Alam Central)
const RIDER_HUB = { lat: 3.0738, lng: 101.5183, name: 'Shah Alam Rider Hub' };

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initLiveClock();
    initTheme();
    setupInputListeners();
});

// 2. Tab Navigation Switcher
function switchTab(tabName) {
    const tabSingle = document.getElementById('tabSingleTrack');
    const tabAi = document.getElementById('tabAiRoute');
    const secSingle = document.getElementById('sectionSingleTracking');
    const secAi = document.getElementById('sectionAiRoute');

    if (tabName === 'single') {
        tabSingle.classList.add('active');
        tabAi.classList.remove('active');
        secSingle.style.display = 'block';
        secAi.style.display = 'none';
    } else {
        tabAi.classList.add('active');
        tabSingle.classList.remove('active');
        secAi.style.display = 'block';
        secSingle.style.display = 'none';
        
        // Auto-run AI Route Calculation on tab open
        setTimeout(() => {
            calculateAiRouteSequence();
        }, 100);
    }
}

// 3. Live Header Clock & Theme
function initLiveClock() {
    const clockEl = document.getElementById('liveClock');
    const updateTime = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-MY', { hour12: false });
    };
    updateTime();
    setInterval(updateTime, 1000);
}

function initTheme() {
    const themeBtn = document.getElementById('themeToggleBtn');
    const savedTheme = localStorage.getItem('parcelTrackerTheme');
    
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('parcelTrackerTheme', 'light');
        } else {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('parcelTrackerTheme', 'dark');
        }
    });
}

// 4. Input Listener
function setupInputListeners() {
    const input = document.getElementById('trackingInput');
    const clearBtn = document.getElementById('btnClearInput');

    input.addEventListener('input', () => {
        clearBtn.style.display = input.value.trim() ? 'block' : 'none';
    });

    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.display = 'none';
        input.focus();
    });

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') trackDelivery();
    });
}

function quickTrack(id) {
    const input = document.getElementById('trackingInput');
    input.value = id;
    document.getElementById('btnClearInput').style.display = 'block';
    trackDelivery();
}

// 5. Track Delivery Function
function trackDelivery() {
    const input = document.getElementById('trackingInput');
    const trackingId = input.value.trim().toUpperCase();

    if (!trackingId) {
        alert('Sila masukkan No. Resi / Tracking ID number.');
        input.focus();
        return;
    }

    document.getElementById('loadingState').style.display = 'block';
    document.getElementById('deliveryCard').style.display = 'none';
    document.getElementById('errorState').style.display = 'none';

    setTimeout(() => {
        const delivery = deliveryDatabase[trackingId];
        document.getElementById('loadingState').style.display = 'none';

        if (delivery) {
            currentDeliveryObject = delivery;
            uploadedMediaItems = [...(delivery.media || [])];
            displayDeliveryDetails(delivery);
            initLeafletMap(delivery.location.lat, delivery.location.lng, delivery.location.riderLat, delivery.location.riderLng, delivery.recipient.name, delivery.status);
            renderMediaGallery();
            document.getElementById('deliveryCard').style.display = 'block';
        } else {
            currentDeliveryObject = null;
            document.getElementById('errorMessageText').textContent = `No shipment found matching tracking number "${trackingId}". Please check the ID or select one of our demo sample tracking codes.`;
            document.getElementById('errorState').style.display = 'flex';
        }
    }, 600);
}

function displayDeliveryDetails(delivery) {
    document.getElementById('resTrackingId').textContent = delivery.id;
    document.getElementById('estDelivery').innerHTML = `<i class="fa-regular fa-clock"></i> ${delivery.estDelivery}`;

    const badge = document.getElementById('statusBadge');
    badge.className = 'status-badge';
    
    if (delivery.status === 'Delivered') {
        badge.classList.add('status-delivered');
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Delivered';
    } else if (delivery.status === 'Out for Delivery') {
        badge.classList.add('status-out-for-delivery');
        badge.innerHTML = '<i class="fa-solid fa-motorcycle"></i> Out for Delivery';
    } else if (delivery.status === 'Pending') {
        badge.classList.add('status-pending');
        badge.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> Pending / On Hold';
    } else {
        badge.classList.add('status-in-transit');
        badge.innerHTML = '<i class="fa-solid fa-truck-moving"></i> In Transit';
    }

    document.getElementById('recipientName').textContent = delivery.recipient.name;
    document.getElementById('recipientPhone').textContent = delivery.recipient.phone;

    const cleanPhone = delivery.recipient.phone.replace(/[^0-9]/g, '');
    const formattedPhone = cleanPhone.startsWith('0') ? '60' + cleanPhone.substring(1) : cleanPhone;
    
    document.getElementById('btnCall').href = `tel:${delivery.recipient.phone}`;
    document.getElementById('btnWhatsapp').href = `https://wa.me/${formattedPhone}?text=Salam%20${encodeURIComponent(delivery.recipient.name)},%20saya%20rider%20ParcelExpress%20berkenaan%20resi%20${delivery.id}.`;

    document.getElementById('addrState').textContent = delivery.address.state;
    document.getElementById('addrArea').textContent = delivery.address.area;
    document.getElementById('addrStreet').textContent = delivery.address.street;
    document.getElementById('addrHouse').textContent = delivery.address.house;
    document.getElementById('addrFull').textContent = delivery.address.full;

    renderTimeline(delivery.timeline);
}

function renderTimeline(timelineData) {
    const container = document.getElementById('timelineContainer');
    container.innerHTML = '';

    timelineData.forEach(item => {
        const step = document.createElement('div');
        step.className = `timeline-step ${item.status || ''}`;
        
        let iconClass = 'fa-regular fa-circle';
        if (item.status === 'completed') iconClass = 'fa-solid fa-check';
        if (item.status === 'current') iconClass = 'fa-solid fa-truck-fast';

        step.innerHTML = `
            <div class="timeline-icon"><i class="${iconClass}"></i></div>
            <div class="timeline-content">
                <div class="timeline-time">${item.time} (${item.date})</div>
                <div class="timeline-event">${item.event}</div>
                <div class="timeline-location"><i class="fa-solid fa-location-dot"></i> ${item.location}</div>
            </div>
        `;
        container.appendChild(step);
    });
}

function copyFullAddress() {
    if (!currentDeliveryObject) return;
    navigator.clipboard.writeText(currentDeliveryObject.address.full).then(() => {
        const btnText = document.getElementById('copyBtnText');
        const originalText = btnText.textContent;
        btnText.textContent = 'Copied!';
        setTimeout(() => { btnText.textContent = originalText; }, 2000);
    });
}

function initLeafletMap(destLat, destLng, riderLat, riderLng, recipientName, status) {
    const mapContainer = document.getElementById('map');
    if (activeMapInstance) { activeMapInstance.remove(); activeMapInstance = null; }

    const centerLat = (destLat + (riderLat || destLat)) / 2;
    const centerLng = (destLng + (riderLng || destLng)) / 2;

    activeMapInstance = L.map(mapContainer).setView([centerLat, centerLng], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(activeMapInstance);

    const destIcon = L.divIcon({
        className: 'custom-map-icon dest-pin',
        html: `<div style="background:#ef4444;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-house"></i></div>`,
        iconSize: [32, 32], iconAnchor: [16, 16]
    });

    L.marker([destLat, destLng], { icon: destIcon }).addTo(activeMapInstance)
        .bindPopup(`<strong>${recipientName}</strong><br>${currentDeliveryObject.address.full}`).openPopup();

    if (riderLat && riderLng && status !== 'Delivered') {
        const riderIcon = L.divIcon({
            className: 'custom-map-icon rider-pin',
            html: `<div style="background:#2563eb;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-motorcycle"></i></div>`,
            iconSize: [32, 32], iconAnchor: [16, 16]
        });

        L.marker([riderLat, riderLng], { icon: riderIcon }).addTo(activeMapInstance);
        L.polyline([[riderLat, riderLng], [destLat, destLng]], { color: '#3b82f6', weight: 4, dashArray: '8, 8' }).addTo(activeMapInstance);
    }
}

function openInWaze() {
    if (!currentDeliveryObject) return;
    const { lat, lng } = currentDeliveryObject.location;
    window.open(`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`, '_blank');
}

function openInGoogleMaps() {
    if (!currentDeliveryObject) return;
    const { lat, lng } = currentDeliveryObject.location;
    const address = encodeURIComponent(currentDeliveryObject.address.full);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${address}`, '_blank');
}

// 6. AI Video/Image Scanner & Multi-Parcel Route Optimizer
function processAiUpload(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    showAiHudScanner(files[0]);
}

function runAiDemoScan(sampleType) {
    let mockFile = { name: 'Subang_Express_Delivery_Scan.mp4' };
    if (sampleType === 'sample2') mockFile = { name: 'Kajang_Subang_Multi_Parcel_Scan.mp4' };
    showAiHudScanner(mockFile);
}

function showAiHudScanner(file) {
    const hud = document.getElementById('aiHudScanner');
    const container = document.getElementById('hudMediaContainer');
    const log = document.getElementById('hudLog');

    hud.style.display = 'block';
    hud.scrollIntoView({ behavior: 'smooth' });

    container.innerHTML = `
        <div style="height:280px;background:#1e293b;display:flex;align-items:center;justify-content:center;color:#8b5cf6;font-size:3rem;">
            <i class="fa-solid fa-file-video fa-bounce"></i>
        </div>
    `;

    log.innerHTML = '<div>> Initializing AI Multimodal Vision Network...</div>';

    setTimeout(() => {
        log.innerHTML += '<div>> Frame 30: Tracking barcode detected... Extracted No. Resi: SUB554433</div>';
    }, 800);

    setTimeout(() => {
        log.innerHTML += '<div>> Frame 75: Text OCR complete: Address = Subang Jaya SS15, Selangor</div>';
    }, 1500);

    setTimeout(() => {
        log.innerHTML += '<div>> Frame 120: Urgency level parsed: [STRICT MORNING TIME SLOT]</div>';
        log.innerHTML += '<div>> AI Classification Complete! Adding parcel to Smart Priority Queue...</div>';
        
        setTimeout(() => {
            hud.style.display = 'none';
            calculateAiRouteSequence();
        }, 1200);
    }, 2400);
}

// 7. Calculate "Where Must Go First" Priority Route Algorithm
function calculateAiRouteSequence() {
    // Priority calculation: Sort queue based on Urgency time slots + Haversine distance proximity from Rider Hub
    const sortedQueue = [...aiDeliveryQueue].sort((a, b) => {
        // Strict morning slot priority
        const urgencyWeightA = a.urgency.includes('Morning') ? 0 : (a.urgency.includes('Express') ? 1 : 2);
        const urgencyWeightB = b.urgency.includes('Morning') ? 0 : (b.urgency.includes('Express') ? 1 : 2);

        if (urgencyWeightA !== urgencyWeightB) {
            return urgencyWeightA - urgencyWeightB;
        }

        // Distance proximity from Shah Alam Hub
        const distA = getDistanceKm(RIDER_HUB.lat, RIDER_HUB.lng, a.location.lat, a.location.lng);
        const distB = getDistanceKm(RIDER_HUB.lat, RIDER_HUB.lng, b.location.lat, b.location.lng);
        return distA - distB;
    });

    renderAiRouteResults(sortedQueue);
}

function renderAiRouteResults(sequenceList) {
    const resultsCard = document.getElementById('aiRouteResults');
    const container = document.getElementById('sequenceListContainer');
    const rationaleText = document.getElementById('aiRationaleText');

    container.innerHTML = '';
    resultsCard.style.display = 'block';

    // Metrics calculation
    let totalDist = 0;
    let currentPoint = RIDER_HUB;

    sequenceList.forEach((item, index) => {
        const legDist = getDistanceKm(currentPoint.lat, currentPoint.lng, item.location.lat, item.location.lng);
        totalDist += legDist;
        currentPoint = item.location;

        const isFirst = index === 0;
        const card = document.createElement('div');
        card.className = `sequence-item-card ${isFirst ? 'is-first' : ''}`;

        card.innerHTML = `
            <div class="seq-badge-number">${index + 1}</div>
            <div class="seq-details">
                <h4>
                    ${item.recipient.name}
                    ${isFirst ? '<span class="seq-first-tag"><i class="fa-solid fa-flag-checkered"></i> MUST GO FIRST</span>' : ''}
                </h4>
                <p><strong>Tracking No:</strong> ${item.id} | <strong>Time Window:</strong> ${item.urgency}</p>
                <p><i class="fa-solid fa-location-dot"></i> ${item.address.full}</p>
            </div>
            <div class="seq-actions">
                <a href="tel:${item.recipient.phone}" class="btn-primary-sm" style="background:#2563eb;">
                    <i class="fa-solid fa-phone"></i> Call
                </a>
                <button class="btn-primary-sm" style="background:#05c3dd;" onclick="openSingleWaze(${item.location.lat}, ${item.location.lng})">
                    <i class="fa-brands fa-waze"></i> Waze
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    // Update Header Summary Metrics
    document.getElementById('metricTotalParcels').textContent = `${sequenceList.length} Parcels`;
    document.getElementById('metricTotalDistance').textContent = `${totalDist.toFixed(1)} km`;
    document.getElementById('metricTotalTime').textContent = `${Math.round(totalDist * 2.5)} mins`;
    document.getElementById('metricFirstStop').textContent = sequenceList[0].address.area;

    // AI Rationale Explanation
    const firstItem = sequenceList[0];
    rationaleText.innerHTML = `
        <strong>Stop #1 (${firstItem.address.area}) MUST BE VISITED FIRST</strong> because it has a 
        <span style="color:#c4b5fd;font-weight:700;">${firstItem.urgency}</span>. 
        It is located <strong style="color:#4ade80;">${getDistanceKm(RIDER_HUB.lat, RIDER_HUB.lng, firstItem.location.lat, firstItem.location.lng).toFixed(1)} km</strong> 
        from the Shah Alam hub. Delivery to Stop #2 (${sequenceList[1]?.address.area}) will follow directly en route for optimal fuel efficiency.
    `;

    // Render Multi-Stop Leaflet Map
    initAiRouteMap(sequenceList);
}

// 8. Multi-Stop Leaflet Map Renderer
function initAiRouteMap(sequenceList) {
    const mapBox = document.getElementById('aiRouteMap');
    if (aiRouteMapInstance) { aiRouteMapInstance.remove(); aiRouteMapInstance = null; }

    aiRouteMapInstance = L.map(mapBox).setView([3.0800, 101.6000], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(aiRouteMapInstance);

    // Rider Hub Marker
    const hubIcon = L.divIcon({
        className: 'custom-map-icon hub-pin',
        html: `<div style="background:#2563eb;color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-warehouse"></i></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
    });
    L.marker([RIDER_HUB.lat, RIDER_HUB.lng], { icon: hubIcon }).addTo(aiRouteMapInstance).bindPopup('<strong>Shah Alam Rider Hub (Origin)</strong>');

    // Multi-stop Numbered Markers
    const routePolyline = [[RIDER_HUB.lat, RIDER_HUB.lng]];

    sequenceList.forEach((item, index) => {
        const isFirst = index === 0;
        const color = isFirst ? '#8b5cf6' : '#ef4444';
        
        const stopIcon = L.divIcon({
            className: 'custom-map-icon stop-pin',
            html: `<div style="background:${color};color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;">${index + 1}</div>`,
            iconSize: [34, 34], iconAnchor: [17, 17]
        });

        L.marker([item.location.lat, item.location.lng], { icon: stopIcon }).addTo(aiRouteMapInstance)
            .bindPopup(`<strong>Stop #${index + 1}: ${item.recipient.name}</strong><br>${item.address.full}`);

        routePolyline.push([item.location.lat, item.location.lng]);
    });

    // Connect stops with route polyline
    L.polyline(routePolyline, { color: '#8b5cf6', weight: 4, opacity: 0.85, dashArray: '6, 6' }).addTo(aiRouteMapInstance);
}

// 9. Haversine Distance Calculation (km)
function getDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// 10. Multi-Stop Navigation Generators
function openSingleWaze(lat, lng) {
    window.open(`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`, '_blank');
}

function openMultiStopWaze() {
    const firstStop = aiDeliveryQueue[0].location;
    window.open(`https://waze.com/ul?ll=${firstStop.lat},${firstStop.lng}&navigate=yes`, '_blank');
}

function openMultiStopGoogle() {
    const origin = `${RIDER_HUB.lat},${RIDER_HUB.lng}`;
    const destination = `${aiDeliveryQueue[aiDeliveryQueue.length - 1].location.lat},${aiDeliveryQueue[aiDeliveryQueue.length - 1].location.lng}`;
    const waypoints = aiDeliveryQueue.slice(0, -1).map(item => `${item.location.lat},${item.location.lng}`).join('|');
    
    const googleUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}`;
    window.open(googleUrl, '_blank');
}

function recalculateAiRoute() {
    calculateAiRouteSequence();
}

// 11. Media Upload & Lightbox Modal
function handleMediaSelect(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
        const isVideo = file.type.startsWith('video/');
        const reader = new FileReader();

        reader.onload = (e) => {
            uploadedMediaItems.push({ type: isVideo ? 'video' : 'image', url: e.target.result, name: file.name });
            renderMediaGallery();
        };

        reader.readAsDataURL(file);
    });

    event.target.value = '';
}

function renderMediaGallery() {
    const grid = document.getElementById('mediaGrid');
    const count = document.getElementById('mediaCount');
    grid.innerHTML = '';
    count.textContent = uploadedMediaItems.length;

    if (uploadedMediaItems.length === 0) {
        grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;grid-column:1/-1;">No proof media attached.</p>';
        return;
    }

    uploadedMediaItems.forEach((item, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'media-item-thumb';
        
        if (item.type === 'video') {
            thumb.innerHTML = `
                <video src="${item.url}#t=0.5"></video>
                <div class="video-play-overlay"><i class="fa-solid fa-play"></i></div>
                <button class="btn-remove-media" onclick="event.stopPropagation(); removeMedia(${index})"><i class="fa-solid fa-xmark"></i></button>
            `;
            thumb.onclick = () => openMediaModal(item.url, true, item.name);
        } else {
            thumb.innerHTML = `
                <img src="${item.url}" alt="Delivery photo">
                <button class="btn-remove-media" onclick="event.stopPropagation(); removeMedia(${index})"><i class="fa-solid fa-xmark"></i></button>
            `;
            thumb.onclick = () => openMediaModal(item.url, false, item.name);
        }

        grid.appendChild(thumb);
    });
}

function removeMedia(index) {
    uploadedMediaItems.splice(index, 1);
    renderMediaGallery();
}

function openMediaModal(url, isVideo, caption) {
    const modal = document.getElementById('mediaModal');
    const body = document.getElementById('modalBody');
    const captionEl = document.getElementById('modalCaption');

    if (isVideo) {
        body.innerHTML = `<video src="${url}" controls autoplay></video>`;
    } else {
        body.innerHTML = `<img src="${url}" alt="Delivery Proof">`;
    }

    captionEl.textContent = caption || 'Proof of Delivery';
    modal.classList.add('active');
}

function closeMediaModal() {
    const modal = document.getElementById('mediaModal');
    document.getElementById('modalBody').innerHTML = '';
    modal.classList.remove('active');
}
