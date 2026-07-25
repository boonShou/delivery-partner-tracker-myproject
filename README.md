# 🚚 Delivery Partner Express Tracker (No. Resi Tracker & Navigation)

A web application designed for delivery partners (riders/drivers) and customers in Malaysia to track parcels by ID number (No. Resi), view complete address details broken down by state, area, street, and house number, navigate with Waze or Google Maps with 1-click, inspect live Leaflet interactive maps, upload proof-of-delivery (POD) photos/videos, and manage delivery timelines.

---

## ✨ Features Checklist

- [x] **Track by ID Number (No. Resi)**: Fast search with Enter key support & quick sample ID chips.
- [x] **Recipient Name Display**: Clear display of recipient details.
- [x] **Recipient Phone Number**: Includes 1-click **Call** and **WhatsApp Chat** buttons.
- [x] **Complete Address Breakdown**:
  - 📍 **Negeri (State)** (e.g. Selangor, W.P. Kuala Lumpur, Penang, Johor)
  - 🏡 **Area / Taman** (e.g. Taman Mutiara Heights, Taman Desa)
  - 🛣️ **Jalan (Street)** (e.g. Jalan MH 2/3A, Jalan 1/108C)
  - 🏠 **No. Rumah (House Number)** (e.g. No. 15, No. 8)
  - 📮 **Poskod & Bandar** (e.g. 43000 Kajang)
- [x] **Full Address Display & 1-Click Copy**: Easily copy complete address to clipboard for delivery riders.
- [x] **Live Interactive Map with Markers**: Powered by Leaflet.js with custom destination & live driver position pins.
- [x] **1-Tap Navigation with Waze**: Opens Waze app or web GPS directly.
- [x] **1-Tap Navigation with Google Maps**: Opens Google Maps turn-by-turn route directly.
- [x] **Status Badges**: Distinct color-coded badges for `In Transit`, `Out for Delivery`, `Delivered`, and `Pending`.
- [x] **Delivery Timeline**: Step-by-step progress timeline with dates, timestamps, and locations.
- [x] **Image & Video Upload (Proof of Delivery & Label Reader)**:
  - Drag & drop or upload photos/videos of delivered parcels.
  - Image Lightbox gallery viewer.
  - Automatic OCR label scanner simulation for uploaded shipping label images.
- [x] **Dark / Light Mode**: Nighttime mode toggle for night delivery riders.
- [x] **Error Handling & Loading States**: Friendly error card for invalid IDs and skeleton loader shimmer effect.
- [x] **Responsive Design**: Mobile-first UI optimized for smartphone screens, tablets, and desktop.

---

## 🧪 Sample Tracking IDs for Testing

Try searching for any of the following demo tracking numbers:

| Tracking ID (No. Resi) | State / Location | Status | Key Feature |
| :--- | :--- | :--- | :--- |
| `TRK123456` | Selangor (Kajang) | `In Transit` | Active route & delivery timeline |
| `TRK789012` | W.P. Kuala Lumpur | `Delivered` | Delivered status & POD photo attached |
| `TRK456789` | Penang (Bayan Lepas) | `Pending` | On-hold status badge |
| `MY987654321` | Johor (Johor Bahru) | `Out for Delivery` | Rider pin moving on map |

---

## 🚀 How to Run Locally

Since this is a lightweight standard Web App built with HTML5, CSS3, and JavaScript:

1. Double-click `index.html` in your file explorer to open it in Google Chrome, Edge, Safari, or Firefox.
2. Or serve it locally using Python or Node static server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Or using npx
   npx serve .
   ```
3. Open `http://localhost:8000` in your web browser.

---

## 🔒 How to Host Publicly while Keeping your GitHub Repository PRIVATE

You requested: *"i want this project can use in public but in github is private, can it do?"*

**Yes! Absolutely.** You can keep your source code private on GitHub while allowing anyone in the public to access and use the live web app online.

Here are the 3 best methods to achieve this:

### Method 1: Host on Vercel (Recommended - 100% Free & Easy)
1. Push your code to a **Private Repository** on your GitHub account.
2. Go to [Vercel.com](https://vercel.com) and sign in with your GitHub account.
3. Click **"Add New"** -> **"Project"**.
4. Select your **Private GitHub Repository** from the list.
5. Click **"Deploy"**.
6. Vercel will give you a public URL (e.g. `https://your-delivery-tracker.vercel.app`).
7. ✅ Your GitHub code remains **Private**, but the website is **Public** for anyone to use!

### Method 2: Host on Netlify
1. Push your code to your **Private GitHub Repository**.
2. Sign in to [Netlify.com](https://netlify.com) using GitHub.
3. Click **"Add new site"** -> **"Import an existing project"**.
4. Choose GitHub and select your Private repository.
5. Click **"Deploy site"**.
6. Netlify will generate a public link for your application.

### Method 3: GitHub Pages with GitHub Pro/Team OR Cloudflare Pages
- Standard free GitHub Pages requires public repos, but **Cloudflare Pages** or **Vercel** lets you connect private GitHub repos for free public hosting.

---

## 📁 Project Structure

```
├── index.html        # Main HTML layout & user interface
├── style.css         # CSS design system, dark mode, glassmorphism, responsive grid
├── script.js        # Logic, database, Leaflet map, Waze/Google Maps links, upload scanner
└── README.md         # Documentation & deployment guide
```
