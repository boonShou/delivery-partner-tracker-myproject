// Sample delivery database (simulating API response)
const deliveryData = {
    'TRK123456': {
        id: 'TRK123456',
        recipient: {
            name: 'Ahmad Faiz bin Abdullah',
            phone: '012-3456789'
        },
        address: {
            state: 'Selangor',
            area: 'Taman Mutiara',
            street: 'Jalan 2/3A',
            house: 'No. 15',
            full: 'No. 15, Jalan 2/3A, Taman Mutiara, 43000 Kajang, Selangor'
        },
        location: {
            lat: 2.9853,
            lng: 101.7189,
            name: 'Kajang, Selangor'
        },
        status: 'In Transit',
        timeline: [
            { time: '09:00', event: 'Picked up from warehouse' },
            { time: '10:30', event: 'In transit to destination' },
            { time: '12:00', event: 'Arrived at delivery area' }
        ]
    },
    'TRK789012': {
        id: 'TRK789012',
        recipient: {
            name: 'Siti Nor Aishah',
            phone: '019-8765432'
        },
        address: {
            state: 'Kuala Lumpur',
            area: 'Taman Desa',
            street: 'Jalan 1/3',
            house: 'No. 8',
            full: 'No. 8, Jalan 1/3, Taman Desa, 58100 Kuala Lumpur'
        },
        location: {
            lat: 3.1390,
            lng: 101.6869,
            name: 'Taman Desa, KL'
        },
        status: 'Delivered',
        timeline: [
            { time: '08:00', event: 'Picked up from warehouse' },
            { time: '09:30', event: 'In transit to destination' },
            { time: '10:45', event: 'Arrived at delivery area' },
            { time: '11:20', event: 'Delivered to recipient ✓' }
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
            full: 'No. 22, Jalan Tembaga, Taman Bukit Jambul, 11900 Bayan Lepas, Penang'
        },
        location: {
            lat: 5.3348,
            lng: 100.2805,
            name: 'Bayan Lepas, Penang'
        },
        status: 'Pending',
        timeline: [
            { time: '07:30', event: 'Picked up from warehouse' },
            { time: '08:45', event: 'In transit to destination' }
        ]
    }
};

// Current map instance
let mapInstance = null;
let markerInstance = null;
let currentDelivery = null;

// Function to track delivery
function trackDelivery() {
    const input = document.getElementById('trackingInput');
    const trackingId = input.value.trim().toUpperCase();

    if (!trackingId) {
        alert('Please enter a tracking ID.');
        return;
    }

    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('deliveryCard').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'none';

    // Simulate API call with setTimeout
    setTimeout(() => {
        const delivery = deliveryData[trackingId];

        if (delivery) {
            currentDelivery = delivery;
            displayDeliveryDetails(delivery);
            initMap(delivery.location.lat, delivery.location.lng, delivery.recipient.name);
            document.getElementById('loading').style.display = 'none';
            document.getElementById('deliveryCard').style.display = 'block';
        } else {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('errorMessage').style.display = 'flex';
            document.getElementById('deliveryCard').style.display = 'none';
        }
    }, 800);
}

// Function to display delivery details
function displayDeliveryDetails(delivery) {
    // Status badge
    const badge = document.getElementById('statusBadge');
    badge.textContent = delivery.status;
    badge.className = 'status-badge';
    if (delivery.status === 'Delivered') {
        badge.classList.add('delivered');
    } else if (delivery.status === 'Pending') {
        badge.classList.add('pending');
    }

    // Recipient info
    document.getElementById('recipientName').textContent = delivery.recipient.name;
    document.getElementById('recipientPhone').textContent = delivery.recipient.phone;

    // Address details
    document.getElementById('addressState').textContent = delivery.address.state;
    document.getElementById('addressArea').textContent = delivery.address.area;
    document.getElementById('addressStreet').textContent = delivery.address.street;
    document.getElementById('addressHouse').textContent = delivery.address.house;
    document.getElementById('addressFull').textContent = delivery.address.full;

    // Timeline
    const timelineContainer = document.querySelector('.timeline');
    // Clear existing timeline items (keep the h2)
    const timelineItems = timelineContainer.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => item.remove());

    delivery.timeline.forEach(event => {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.innerHTML = `
            <span class="time">${event.time}</span>
            <span class="event">${event.event}</span>
        `;
        timelineContainer.appendChild(div);
    });
}

// Initialize Google Map
function initMap(lat, lng, title) {
    const location = { lat: lat, lng: lng };

    // If map already exists, update marker position
    if (mapInstance) {
        mapInstance.setCenter(location);
        if (markerInstance) {
            markerInstance.setPosition(location);
            markerInstance.setTitle(title);
        } else {
            markerInstance = new google.maps.Marker({
                position: location,
                map: mapInstance,
                title: title,
                animation: google.maps.Animation.DROP
            });
        }
        return;
    }

    // Create new map
    mapInstance = new google.maps.Map(document.getElementById('map'), {
        center: location,
        zoom: 14,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true
    });

    // Add marker
    markerInstance = new google.maps.Marker({
        position: location,
        map: mapInstance,
        title: title,
        animation: google.maps.Animation.DROP
    });

    // Add info window
    const infoWindow = new google.maps.InfoWindow({
        content: `<strong>${title}</strong><br>${currentDelivery.address.full}`
    });

    markerInstance.addListener('click', () => {
        infoWindow.open(mapInstance, markerInstance);
    });
}

// Open in Waze
function openInWaze() {
    if (!currentDelivery) {
        alert('Please track a delivery first.');
        return;
    }

    const { lat, lng } = currentDelivery.location;
    const url = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
    window.open(url, '_blank');
}

// Open in Google Maps
function openInGoogleMaps() {
    if (!currentDelivery) {
        alert('Please track a delivery first.');
        return;
    }

    const { lat, lng } = currentDelivery.location;
    const address = encodeURIComponent(currentDelivery.address.full);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${address}`;
    window.open(url, '_blank');
}

// Enter key support
document.getElementById('trackingInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        trackDelivery();
    }
});

// Handle Google Maps API loading error
function handleMapError() {
    console.warn('Google Maps API not loaded. Using fallback coordinates.');
    // Provide a fallback message or use static map
    const mapDiv = document.getElementById('map');
    mapDiv.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;height:100%;background:#ecf0f1;border-radius:10px;color:#2c3e50;text-align:center;padding:20px;">
            <div>
                <i class="fas fa-map-marked-alt" style="font-size:2rem;margin-bottom:10px;"></i>
                <p>Google Maps is loading...<br>
                <small>Please ensure you have a valid API key.</small></p>
            </div>
        </div>
    `;
}

// Check if Google Maps loaded correctly
window.initMap = function() {
    // This function is called by Google Maps API
    console.log('Google Maps loaded successfully.');
};

// Fallback if map doesn't load
window.addEventListener('load', function() {
    // Check if map is loaded after 5 seconds
    setTimeout(() => {
        if (typeof google === 'undefined' || !google.maps) {
            handleMapError();
        }
    }, 5000);
});

// Example: Auto-demo tracking (optional)
// Uncomment to auto-load a demo on page load
// window.addEventListener('load', () => {
//     document.getElementById('trackingInput').value = 'TRK123456';
//     trackDelivery();
// });