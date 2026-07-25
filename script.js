// ==========================================================================
// ParcelExpress Delivery Tracking & Rider Navigation System - JavaScript Logic
// ==========================================================================

// 1. Comprehensive Sample Delivery Database
const deliveryDatabase = {
    'TRK123456': {
        id: 'TRK123456',
        recipient: {
            name: 'Ahmad Faiz bin Abdullah',
            phone: '012-3456789'
        },
        address: {
            state: 'Selangor',
            area: 'Taman Mutiara Heights',
            street: 'Jalan MH 2/3A',
            house: 'No. 15',
            postcodeCity: '43000 Kajang',
            full: 'No. 15, Jalan MH 2/3A, Taman Mutiara Heights, 43000 Kajang, Selangor'
        },
        location: {
            lat: 2.9853,
            lng: 101.7189,
            riderLat: 2.9910,
            riderLng: 101.7250,
            name: 'Kajang, Selangor'
        },
        status: 'In Transit',
        estDelivery: 'Today by 4:30 PM',
        timeline: [
            { time: '08:15 AM', date: 'Today', event: 'Package picked up from Shah Alam Central Hub', location: 'Shah Alam Sorting Hub', status: 'completed' },
            { time: '10:45 AM', date: 'Today', event: 'In transit to Kajang Distribution Center', location: 'Federal Highway Route', status: 'completed' },
            { time: '01:30 PM', date: 'Today', event: 'Arrived at Kajang Delivery Hub & assigned to rider', location: 'Kajang Hub', status: 'current' },
            { time: 'Pending', date: 'Estimated 04:30 PM', event: 'Out for delivery to recipient address', location: 'Taman Mutiara Heights', status: 'upcoming' }
        ],
        media: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80', caption: 'Warehouse Sorting Scan Photo' }
        ]
    },
    'TRK789012': {
        id: 'TRK789012',
        recipient: {
            name: 'Siti Nor Aishah binti Razak',
            phone: '019-8765432'
        },
        address: {
            state: 'Kuala Lumpur',
            area: 'Taman Desa',
            street: 'Jalan 1/108C',
            house: 'No. 8',
            postcodeCity: '58100 Kuala Lumpur',
            full: 'No. 8, Jalan 1/108C, Taman Desa, 58100 Kuala Lumpur, W.P. Kuala Lumpur'
        },
        location: {
            lat: 3.1090,
            lng: 101.6839,
            riderLat: 3.1090,
            riderLng: 101.6839,
            name: 'Taman Desa, KL'
        },
        status: 'Delivered',
        estDelivery: 'Delivered Today at 11:20 AM',
        timeline: [
            { time: '07:30 AM', date: 'Today', event: 'Dispatched from KL Gateway Depot', location: 'KL Hub', status: 'completed' },
            { time: '09:15 AM', date: 'Today', event: 'Out for delivery with Rider Encik Razali', location: 'Taman Desa Route', status: 'completed' },
            { time: '11:20 AM', date: 'Today', event: 'Delivered & signed by recipient (Siti Nor Aishah)', location: 'No. 8 Doorstep', status: 'completed' }
        ],
        media: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=600&q=80', caption: 'Proof of Delivery (POD) - Received' }
        ]
    },
    'TRK456789': {
        id: 'TRK456789',
        recipient: {
            name: 'Raj Kumar a/l Muthu',
            phone: '016-2345678'
        },
        address: {
            state: 'Penang',
            area: 'Taman Bukit Jambul',
            street: 'Jalan Tembaga',
            house: 'No. 22',
            postcodeCity: '11900 Bayan Lepas',
            full: 'No. 22, Jalan Tembaga, Taman Bukit Jambul, 11900 Bayan Lepas, Penang'
        },
        location: {
            lat: 5.3348,
            lng: 100.2805,
            riderLat: 5.3200,
            riderLng: 100.2950,
            name: 'Bayan Lepas, Penang'
        },
        status: 'Pending',
        estDelivery: 'Tomorrow by 12:00 PM',
        timeline: [
            { time: '06:00 PM', date: 'Yesterday', event: 'Item processed at Butterworth Sorting Facility', location: 'Penang Hub', status: 'completed' },
            { time: '08:45 AM', date: 'Today', event: 'On hold - Address verification in progress', location: 'Bayan Lepas Depot', status: 'current' }
        ],
        media: []
    },
    'MY987654321': {
        id: 'MY987654321',
        recipient: {
            name: 'Tan Wei Sheng',
            phone: '017-8899123'
        },
        address: {
            state: 'Johor',
            area: 'Taman Molek',
            street: 'Jalan Molek 2/15',
            house: 'No. 88',
            postcodeCity: '81100 Johor Bahru',
            full: 'No. 88, Jalan Molek 2/15, Taman Molek, 81100 Johor Bahru, Johor'
        },
        location: {
            lat: 1.5227,
            lng: 103.7886,
            riderLat: 1.5250,
            riderLng: 103.7840,
            name: 'Johor Bahru'
        },
        status: 'Out for Delivery',
        estDelivery: 'Arriving in 15 mins (Est. 3:15 PM)',
        timeline: [
            { time: '07:00 AM', date: 'Today', event: 'Arrived at JB Central Hub', location: 'JB Sorting Hub', status: 'completed' },
            { time: '01:00 PM', date: 'Today', event: 'Loaded into delivery van - Out for delivery', location: 'Taman Molek Zone', status: 'current' }
        ],
        media: []
    }
};

// Global state tracking
let activeMapInstance = null;
let destinationMarker = null;
let riderMarker = null;
let currentDeliveryObject = null;
let uploadedMediaItems = [];

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initLiveClock();
    initTheme();
    setupInputListeners();
});

// 2. Live Header Clock
function initLiveClock() {
    const clockEl = document.getElementById('liveClock');
    const updateTime = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-MY', { hour12: false });
    };
    updateTime();
    setInterval(updateTime, 1000);
}

// 3. Theme Toggle (Light / Dark Mode)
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

// 4. Input Listener & Clear Button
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
        if (e.key === 'Enter') {
            trackDelivery();
        }
    });
}

// 5. Quick Sample Track Trigger
function quickTrack(id) {
    const input = document.getElementById('trackingInput');
    input.value = id;
    document.getElementById('btnClearInput').style.display = 'block';
    trackDelivery();
}

// 6. Main Track Delivery Function
function trackDelivery() {
    const input = document.getElementById('trackingInput');
    const trackingId = input.value.trim().toUpperCase();

    if (!trackingId) {
        alert('Sila masukkan No. Resi / Tracking ID number.');
        input.focus();
        return;
    }

    // Show Skeleton Loader State
    document.getElementById('loadingState').style.display = 'block';
    document.getElementById('deliveryCard').style.display = 'none';
    document.getElementById('errorState').style.display = 'none';

    // Simulate API Network Delay (600ms)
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
            document.getElementById('deliveryCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            currentDeliveryObject = null;
            document.getElementById('errorMessageText').textContent = `No shipment found matching tracking number "${trackingId}". Please check the ID and try again or select one of our demo sample tracking codes.`;
            document.getElementById('errorState').style.display = 'flex';
        }
    }, 600);
}

// 7. Display Delivery Details & Address Breakdown
function displayDeliveryDetails(delivery) {
    // ID & Est Delivery
    document.getElementById('resTrackingId').textContent = delivery.id;
    document.getElementById('estDelivery').innerHTML = `<i class="fa-regular fa-clock"></i> ${delivery.estDelivery}`;

    // Status Badge Styling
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

    // Recipient Details
    document.getElementById('recipientName').textContent = delivery.recipient.name;
    document.getElementById('recipientPhone').textContent = delivery.recipient.phone;

    // Phone Action Links
    const cleanPhone = delivery.recipient.phone.replace(/[^0-9]/g, '');
    const formattedPhone = cleanPhone.startsWith('0') ? '60' + cleanPhone.substring(1) : cleanPhone;
    
    document.getElementById('btnCall').href = `tel:${delivery.recipient.phone}`;
    document.getElementById('btnWhatsapp').href = `https://wa.me/${formattedPhone}?text=Salam%20${encodeURIComponent(delivery.recipient.name)},%20saya%20rider%20ParcelExpress%20berkenaan%20penghantaran%20resi%20${delivery.id}.`;

    // Complete Address Breakdown
    document.getElementById('addrState').textContent = delivery.address.state;
    document.getElementById('addrArea').textContent = delivery.address.area;
    document.getElementById('addrStreet').textContent = delivery.address.street;
    document.getElementById('addrHouse').textContent = delivery.address.house;
    document.getElementById('addrFull').textContent = delivery.address.full;

    // Timeline Rendering
    renderTimeline(delivery.timeline);
}

// 8. Render Delivery Timeline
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
            <div class="timeline-icon">
                <i class="${iconClass}"></i>
            </div>
            <div class="timeline-content">
                <div class="timeline-time">${item.time} (${item.date})</div>
                <div class="timeline-event">${item.event}</div>
                <div class="timeline-location"><i class="fa-solid fa-location-dot"></i> ${item.location}</div>
            </div>
        `;
        container.appendChild(step);
    });
}

// 9. Copy Address Helper
function copyFullAddress() {
    if (!currentDeliveryObject) return;

    const fullAddr = currentDeliveryObject.address.full;
    navigator.clipboard.writeText(fullAddr).then(() => {
        const btnText = document.getElementById('copyBtnText');
        const originalText = btnText.textContent;
        btnText.textContent = 'Copied!';
        setTimeout(() => {
            btnText.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Copy failed:', err);
    });
}

// 10. Leaflet Map Initialization & Custom Markers
function initLeafletMap(destLat, destLng, riderLat, riderLng, recipientName, status) {
    const mapContainer = document.getElementById('map');
    
    // Reset existing map instance if any
    if (activeMapInstance) {
        activeMapInstance.remove();
        activeMapInstance = null;
    }

    // Center point between destination & rider
    const centerLat = (destLat + (riderLat || destLat)) / 2;
    const centerLng = (destLng + (riderLng || destLng)) / 2;

    activeMapInstance = L.map(mapContainer).setView([centerLat, centerLng], 14);

    // OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(activeMapInstance);

    // Destination Pin Custom Icon (Red Pin)
    const destIcon = L.divIcon({
        className: 'custom-map-icon dest-pin',
        html: `<div style="background:#ef4444;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-house"></i></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });

    destinationMarker = L.marker([destLat, destLng], { icon: destIcon }).addTo(activeMapInstance);
    destinationMarker.bindPopup(`
        <div style="font-family:sans-serif;padding:4px;">
            <strong style="color:#2563eb;">Destination Address</strong><br>
            <b>Recipient:</b> ${recipientName}<br>
            <small>${currentDeliveryObject.address.full}</small>
        </div>
    `).openPopup();

    // Rider Pin Custom Icon (Blue Motorcycle Icon)
    if (riderLat && riderLng && status !== 'Delivered') {
        const riderIcon = L.divIcon({
            className: 'custom-map-icon rider-pin',
            html: `<div style="background:#2563eb;color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-motorcycle"></i></div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        riderMarker = L.marker([riderLat, riderLng], { icon: riderIcon }).addTo(activeMapInstance);
        riderMarker.bindPopup(`<strong>Delivery Rider Live Location</strong><br>Status: ${status}`);

        // Draw connecting line route
        const latlngs = [
            [riderLat, riderLng],
            [destLat, destLng]
        ];
        L.polyline(latlngs, { color: '#3b82f6', weight: 4, opacity: 0.7, dashArray: '8, 8' }).addTo(activeMapInstance);
    }
}

// 11. Navigation Helpers (Waze & Google Maps)
function openInWaze() {
    if (!currentDeliveryObject) {
        alert('Please track a parcel first.');
        return;
    }
    const { lat, lng } = currentDeliveryObject.location;
    // Deep link Waze app navigation
    const wazeUrl = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
    window.open(wazeUrl, '_blank');
}

function openInGoogleMaps() {
    if (!currentDeliveryObject) {
        alert('Please track a parcel first.');
        return;
    }
    const { lat, lng } = currentDeliveryObject.location;
    const address = encodeURIComponent(currentDeliveryObject.address.full);
    // Google Maps direction link
    const googleUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${address}`;
    window.open(googleUrl, '_blank');
}

// 12. Media Upload & Simulated AI Label OCR Scanner
function handleMediaSelect(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
        const isVideo = file.type.startsWith('video/');
        const reader = new FileReader();

        reader.onload = (e) => {
            const fileUrl = e.target.result;
            uploadedMediaItems.push({
                type: isVideo ? 'video' : 'image',
                url: fileUrl,
                name: file.name
            });

            // If it's an image, attempt OCR simulation scan for tracking ID
            if (!isVideo) {
                simulateOCRScan(file.name);
            }

            renderMediaGallery();
        };

        reader.readAsDataURL(file);
    });

    event.target.value = '';
}

// Simulated OCR Scanner that finds sample tracking numbers inside filenames or image upload
function simulateOCRScan(filename) {
    const uppercaseName = filename.toUpperCase();
    let foundId = null;

    Object.keys(deliveryDatabase).forEach(id => {
        if (uppercaseName.includes(id)) {
            foundId = id;
        }
    });

    if (foundId) {
        quickTrack(foundId);
    }
}

function renderMediaGallery() {
    const grid = document.getElementById('mediaGrid');
    const count = document.getElementById('mediaCount');
    
    grid.innerHTML = '';
    count.textContent = uploadedMediaItems.length;

    if (uploadedMediaItems.length === 0) {
        grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;grid-column:1/-1;">No proof of delivery photos or videos uploaded yet.</p>';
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
            thumb.onclick = () => openMediaModal(item.url, true, item.caption || item.name);
        } else {
            thumb.innerHTML = `
                <img src="${item.url}" alt="Delivery photo">
                <button class="btn-remove-media" onclick="event.stopPropagation(); removeMedia(${index})"><i class="fa-solid fa-xmark"></i></button>
            `;
            thumb.onclick = () => openMediaModal(item.url, false, item.caption || item.name);
        }

        grid.appendChild(thumb);
    });
}

function removeMedia(index) {
    uploadedMediaItems.splice(index, 1);
    renderMediaGallery();
}

// 13. Lightbox Media Modal
function openMediaModal(url, isVideo, caption) {
    const modal = document.getElementById('mediaModal');
    const body = document.getElementById('modalBody');
    const captionEl = document.getElementById('modalCaption');

    if (isVideo) {
        body.innerHTML = `<video src="${url}" controls autoplay></video>`;
    } else {
        body.innerHTML = `<img src="${url}" alt="Delivery Proof">`;
    }

    captionEl.textContent = caption || 'Proof of Delivery Photo / Shipping Label';
    modal.classList.add('active');
}

function closeMediaModal() {
    const modal = document.getElementById('mediaModal');
    const body = document.getElementById('modalBody');
    body.innerHTML = '';
    modal.classList.remove('active');
}
