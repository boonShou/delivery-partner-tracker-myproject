# Delivery Partner Tracking Web App

## Project Setup

### 1. HTML Structure (index.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Delivery Partner Tracker</title>
    <link rel="stylesheet" href="style.css" />
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    <!-- Google Maps API (replace YOUR_API_KEY with your actual key) -->
    <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places">
    </script>
</head>
<body>

    <div class="container">
        <!-- Header -->
        <header>
            <h1><i class="fas fa-truck"></i> Delivery Tracker</h1>
            <p>Real-time delivery partner tracking system</p>
        </header>

        <!-- Search Section -->
        <section class="search-section">
            <div class="search-box">
                <input type="text" id="trackingInput" placeholder="Enter Tracking ID / No. Resi" />
                <button onclick="trackDelivery()"><i class="fas fa-search"></i> Track</button>
            </div>
        </section>

        <!-- Delivery Details Card -->
        <div id="deliveryCard" class="delivery-card" style="display: none;">
            <!-- Status Badge -->
            <div class="status-badge" id="statusBadge">In Transit</div>

            <!-- Recipient Info -->
            <div class="recipient-info">
                <h2><i class="fas fa-user"></i> Recipient Details</h2>
                <p><strong>Name:</strong> <span id="recipientName">-</span></p>
                <p><strong>Phone:</strong> <span id="recipientPhone">-</span></p>
            </div>

            <!-- Address Details -->
            <div class="address-details">
                <h2><i class="fas fa-map-pin"></i> Delivery Address</h2>
                <div class="address-line">
                    <span class="label">Negeri:</span>
                    <span id="addressState">-</span>
                </div>
                <div class="address-line">
                    <span class="label">Area / Taman:</span>
                    <span id="addressArea">-</span>
                </div>
                <div class="address-line">
                    <span class="label">Jalan:</span>
                    <span id="addressStreet">-</span>
                </div>
                <div class="address-line">
                    <span class="label">No. Rumah:</span>
                    <span id="addressHouse">-</span>
                </div>
                <div class="address-line full">
                    <span class="label">Full Address:</span>
                    <span id="addressFull">-</span>
                </div>
            </div>

            <!-- Map Section -->
            <div class="map-section">
                <h2><i class="fas fa-map"></i> Live Location</h2>
                <div id="map" style="height: 300px; width: 100%; border-radius: 10px;"></div>
                <div class="map-actions">
                    <button onclick="openInWaze()" class="btn-waze">
                        <i class="fab fa-waze"></i> Navigate with Waze
                    </button>
                    <button onclick="openInGoogleMaps()" class="btn-google">
                        <i class="fab fa-google"></i> Navigate with Google Maps
                    </button>
                </div>
            </div>

            <!-- Delivery Timeline -->
            <div class="timeline">
                <h2><i class="fas fa-clock"></i> Delivery Timeline</h2>
                <div class="timeline-item">
                    <span class="time">09:00</span>
                    <span class="event">Picked up from warehouse</span>
                </div>
                <div class="timeline-item">
                    <span class="time">10:30</span>
                    <span class="event">In transit to destination</span>
                </div>
                <div class="timeline-item">
                    <span class="time">12:00</span>
                    <span class="event">Arrived at delivery area</span>
                </div>
            </div>
        </div>

        <!-- Loading State -->
        <div id="loading" class="loading" style="display: none;">
            <i class="fas fa-spinner fa-spin"></i> Loading delivery details...
        </div>

        <!-- Error State -->
        <div id="errorMessage" class="error-message" style="display: none;">
            <i class="fas fa-exclamation-circle"></i>
            <span>Tracking ID not found. Please check and try again.</span>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>