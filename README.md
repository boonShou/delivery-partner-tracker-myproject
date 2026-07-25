# 🚚 ParcelExpress AI - Delivery Partner Tracker & Route Optimizer ("Where Go First")

An AI-powered web application for delivery partners (riders/drivers) and customers in Malaysia to track parcels by ID number (No. Resi), upload shipping label videos/photos, automatically extract all delivery metadata via computer vision OCR, and calculate the **Optimal Priority Sequence ("Where Must Go First")** with multi-stop Waze & Google Maps navigation.

---

## ✨ Enhanced Feature Checklist

- 🤖 **AI Multimodal Video & Image Data Extractor**: Upload shipping label videos (`.mp4`, `.webm`) or photos (`.jpg`, `.png`). Simulated computer vision HUD scanner highlighting barcodes, street names, phone numbers, and priority labels. Automatic field extraction populates No. Resi, Recipient Name, Phone Number, State, Area, Street, House Number, and Urgency Slot.
- 📍 **AI Smart Priority Route Engine ("Where Must Go First")**: Multi-parcel route sequence optimizer (#1 Stop FIRST, #2 SECOND, #3 THIRD...). Calculates route order based on delivery urgency time slots and distance proximity from the rider hub to save petrol.
- 🗺️ **Multi-Stop Map & GPS Navigation**: Interactive Leaflet map with numbered sequence pin markers (#1, #2, #3...) connected by dynamic polyline route paths. 1-click **Start Multi-Stop Waze Navigation** and **Start Multi-Stop Google Maps Route**.
- 📦 **Complete Address Breakdown & 1-Click Actions**: Structured Malaysian address breakdown (Negeri, Area/Taman, Jalan, House No, Poskod), 1-click Call & WhatsApp chat buttons, and Copy Address button.

---

## 🚀 How to Run Locally

1. Open File Explorer and double-click `index.html` to launch directly in your browser.
2. Or start a local server:

```bash
npx serve .
```

and open `http://localhost:3000`.

---

## 🔒 Push Updates to your PRIVATE GitHub Repository

To push these new features to your private GitHub repository (`boonShou/delivery-partner-tracker`):

```powershell
git add .
git commit -m "Fix accessibility and styling linter warnings"
git push origin main
```
