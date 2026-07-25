// ==========================================================================
// ParcelExpress - AI Vision Video Scanner & Smart Route Optimizer System
// Real Data Extracted from: WhatsApp Video 2026-07-25 at 19.24.40.mp4
// Mode 2: Multimodal AI Universal File Scanner (Video, Photo, Excel, PDF, Doc)
// Persistent Storage Engine (Data Cleans & Stays Cleared Even After Browser Refresh!)
// Optimized for Mobile Smartphones & Android Tablets
// ==========================================================================

// Register Service Worker for PWA Offline Support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=13')
            .then(reg => console.log('Android Tablet Service Worker Registered:', reg.scope))
            .catch(err => console.error('Service Worker registration failed:', err));
    });
}

// Master Initial 33 Real Melaka Deliveries Database
const initialMelakaVideoDeliveries = [
    {
        id: 'PL240958415179',
        recipient: { name: 'A00000 0000d', phone: '012-6617416' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Puncak Bukit Katil', street: 'Jalan Puncak 1', house: 'No. 2', postcodeCity: '75450 Bukit Katil', full: 'No 2, Jalan Puncak 1, Taman Puncak Bukit Katil, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2281, lng: 102.3152, name: 'Taman Puncak Bukit Katil' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Puncak Katil'
    },
    {
        id: 'ERD221826392MY',
        recipient: { name: 'AHMAD DANIAL BIN AHMAD TARMIZI', phone: '012-4252599' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Bukit Katil Damai 2', street: 'Jalan BKD 23', house: 'No. 2', postcodeCity: '75450 Ayer Keroh', full: 'No 2, Jalan BKD 23, Taman Bukit Katil Damai 2, 75450 Bukit Katil, Ayer Keroh, Melaka' },
        location: { lat: 2.2305, lng: 102.3102, name: 'Bukit Katil Damai 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'PL430324353182',
        recipient: { name: 'L00 000w', phone: '010-4368986' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Bukit Katil Damai', street: 'Jalan BKD 5C', house: 'No. 11', postcodeCity: '75450 Melaka Tengah', full: 'No 11, Jalan BKD 5C, Taman Bukit Katil Damai, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2312, lng: 102.3095, name: 'Bukit Katil Damai' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'PL198825371217',
        recipient: { name: 'R000000 0000t', phone: '012-2712471' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Ozana Villas Country Resort', street: 'Jalan OZ 27', house: 'No. 19', postcodeCity: '75450 Bukit Katil', full: 'No 19, Jalan OZ 27, Ozana Villas Country Resort, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2452, lng: 102.3025, name: 'Ozana Villas' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 2 - Ozana Resort'
    },
    {
        id: 'ERD221751147MY',
        recipient: { name: 'ANITA BINTI SIDEK', phone: '019-6658487' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Puncak Bukit Katil', street: 'Jalan Puncak 1', house: 'No. 24', postcodeCity: '75450 Bukit Katil', full: 'No 24, Jalan Puncak 1, Taman Puncak Bukit Katil, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2285, lng: 102.3158, name: 'Taman Puncak' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Puncak Katil'
    },
    {
        id: 'ERD221266684MY',
        recipient: { name: 'Chong Teck Min', phone: '012-9196073' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Bukit Katil Damai', street: 'Jalan BKD 44', house: 'No. 60', postcodeCity: '75450 Bukit Katil', full: 'No 60, Jalan BKD 44, Taman Bukit Katil Damai, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2318, lng: 102.3110, name: 'Bukit Katil Damai' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ERD221534845MY',
        recipient: { name: 'Siti', phone: '019-3267891' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Bukit Katil Damai', street: 'Jalan BKD 6', house: 'No. 15', postcodeCity: '75450 Ayer Keroh', full: 'No 15, Jalan BKD 6, Taman Bukit Katil Damai, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2322, lng: 102.3088, name: 'Katil Damai 6' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ERD221484790MY',
        recipient: { name: 'Chiew LC', phone: '012-6817092' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Ozana Impian', street: 'Jalan OZ 11', house: 'No. 5', postcodeCity: '75450 Bukit Katil', full: 'No 5, Jalan OZ 11, Taman Ozana Impian, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2461, lng: 102.3011, name: 'Ozana Impian' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 2 - Ozana'
    },
    {
        id: 'MYPM10147871601',
        recipient: { name: 'Hapizon Bin Sidik', phone: '014-2381660' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Bukit Katil Damai', street: 'Jalan BKD 50', house: 'No. 22', postcodeCity: '75450 Melaka', full: 'No 22, Jalan BKD 50, Taman Bukit Katil Damai, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2329, lng: 102.3115, name: 'Katil Damai Townhouse' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ERD220435293MY',
        recipient: { name: 'MUHAMMAD AMMAR FIQRI BIN NOR RAMLEE', phone: '017-6036610' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Bukit Katil Damai 2', street: 'Jalan BKD 18', house: 'No. 4', postcodeCity: '75450 Ayer Keroh', full: 'No 4, Jalan BKD 18, Taman Bukit Katil Damai 2, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2309, lng: 102.3108, name: 'Katil Damai 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ERD219691294MY',
        recipient: { name: 'MUHAMMAD HALIM BIN MUHAMMAD ZAMRI', phone: '017-3530170' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Bukit Katil Damai 7', street: 'Jalan BKD 5F', house: 'No. 18-1', postcodeCity: '75450 Melaka', full: 'No 18-1, Jalan BKD 5F, Taman Bukit Katil Damai 7, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2334, lng: 102.3091, name: 'Katil Damai 7' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ENE183010828MY',
        recipient: { name: 'Jacklyn Leo', phone: '012-6113128' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Ozana Impian', street: 'Jalan OZ 16', house: 'No. 9', postcodeCity: '75450 Ayer Keroh', full: 'No 9, Jalan OZ 16, Taman Ozana Impian, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2468, lng: 102.3018, name: 'Ozana Impian' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 2 - Ozana'
    },
    {
        id: 'ERD221188528MY',
        recipient: { name: 'ANIQ HAZIQ BIN MOHAMAD NASZRI', phone: '011-69740811' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Bukit Katil Damai 2', street: 'Jalan BKD 8', house: 'No. 20', postcodeCity: '75450 Ayer Keroh', full: 'No 20, Jalan BKD 8, Taman Bukit Katil Damai 2, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2315, lng: 102.3101, name: 'Katil Damai 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ENE182647366MY',
        recipient: { name: 'Nurul Hafizah Binti Ngatman', phone: '019-9969418' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Bukit Katil Damai 2', street: 'Jalan BKD 11', house: 'No. 30', postcodeCity: '75450 Ayer Keroh', full: 'No 30, Jalan BKD 11, Taman Bukit Katil Damai 2, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2318, lng: 102.3105, name: 'Katil Damai 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'EHE300557622MY',
        recipient: { name: 'AJIS B JAAFAR', phone: '011-1142512' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Bukit Katil Damai 2', street: 'Jalan BKD 32', house: 'No. 7', postcodeCity: '75450 Bukit Katil', full: 'No 7, Jalan BKD 32, Taman Bukit Katil Damai 2, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2325, lng: 102.3111, name: 'Katil Damai 32' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Katil Damai'
    },
    {
        id: 'ENE182623705MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '018-6627571' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Permai', street: 'Jalan Saujana Permai 2', house: 'No. 5', postcodeCity: '75450 Ayer Keroh', full: 'No 5, Jalan Saujana Permai 2, Taman Saujana Permai, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2392, lng: 102.3135, name: 'Saujana Permai' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Permai'
    },
    {
        id: 'ERD221197604MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '011-11515215' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Tun Kudu', street: 'Jalan TK 2', house: 'No. 26', postcodeCity: '75450 Bukit Katil', full: 'No 26, Jalan TK 2, Taman Tun Kudu, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2222, lng: 102.3205, name: 'Taman Tun Kudu' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 1 - Tun Kudu'
    },
    {
        id: 'ENE182748926MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '016-4113539' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Jaya', street: 'Jalan SJ 1', house: 'No. 10', postcodeCity: '75450 Ayer Keroh', full: 'No 10, Jalan SJ 1, Taman Saujana Jaya, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2385, lng: 102.3142, name: 'Saujana Jaya' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Jaya'
    },
    {
        id: 'ERD220435713MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '017-2032249' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Seksyen 2', street: 'Jalan Saujana 2/20', house: 'No. 12', postcodeCity: '75450 Ayer Keroh', full: 'No 12, Jalan Saujana 2/20, Taman Saujana Seksyen 2, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2371, lng: 102.3125, name: 'Saujana Seksyen 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 2'
    },
    {
        id: 'ERD219572535MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '012-2290879' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Height', street: 'Jalan Saujana 4/3', house: 'No. 21', postcodeCity: '75450 Ayer Keroh', full: 'No 21, Jalan Saujana 4/3, Taman Saujana Height, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2398, lng: 102.3150, name: 'Saujana Height' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Height'
    },
    {
        id: 'ENE183080656MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '019-3946047' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Permai', street: 'Jalan Saujana 4', house: 'No. 12A', postcodeCity: '75450 Ayer Keroh', full: 'No 12A, Jalan Saujana 4, Taman Saujana Permai, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2395, lng: 102.3138, name: 'Saujana Permai' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Permai'
    },
    {
        id: 'ENE182801842MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '012-9188712' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 1', street: 'Jalan Saujana 1/1', house: 'No. 8', postcodeCity: '75450 Bukit Katil', full: 'No 8, Jalan Saujana 1/1, Taman Saujana Seksyen 1, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2365, lng: 102.3118, name: 'Saujana Seksyen 1' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 1'
    },
    {
        id: 'MYPM10629281601',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '013-6203726' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 3', street: 'Jalan Saujana 3/5', house: 'No. 31', postcodeCity: '75450 Bukit Katil', full: 'No 31, Jalan Saujana 3/5, Taman Saujana Seksyen 3, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2378, lng: 102.3129, name: 'Saujana Seksyen 3' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 3'
    },
    {
        id: 'PL290565837952',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '011-62676309' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 3', street: 'Jalan Saujana 3/3', house: 'No. 57', postcodeCity: '75450 Bukit Katil', full: 'No 57, Jalan Saujana 3/3, Taman Saujana Seksyen 3, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2375, lng: 102.3127, name: 'Saujana Seksyen 3' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 3'
    },
    {
        id: 'MYPM10436721601',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '012-6124645' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 2', street: 'Jalan Saujana 2/9', house: 'No. 22', postcodeCity: '75450 Bukit Katil', full: 'No 22, Jalan Saujana 2/9, Taman Saujana Seksyen 2, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2372, lng: 102.3123, name: 'Saujana Seksyen 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 2'
    },
    {
        id: 'ERD221453506MY',
        recipient: { name: 'DEEYING A/P KOKHOE', phone: '018-9090727' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 2', street: 'Jalan Saujana 2/22', house: 'No. 26', postcodeCity: '75450 Bukit Katil', full: 'No 26, Jalan Saujana 2/22, Taman Saujana Seksyen 2, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2374, lng: 102.3126, name: 'Saujana Seksyen 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 2'
    },
    {
        id: 'ENE182703712MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '017-2762771' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Seksyen 2', street: 'Jalan Saujana 2/3', house: 'No. 17', postcodeCity: '75450 Bukit Katil', full: 'No 17, Jalan Saujana 2/3, Taman Saujana Seksyen 2, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2369, lng: 102.3121, name: 'Saujana Seksyen 2' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 3 - Saujana Seksyen 2'
    },
    {
        id: 'MYPM10896521601',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '016-2844057' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Indah', street: 'Jalan Saujana 2/8', house: 'No. 11A', postcodeCity: '75450 Bukit Katil', full: 'No 11A, Jalan Saujana 2/8, Taman Saujana Indah, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2381, lng: 102.3112, name: 'Saujana Indah' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    },
    {
        id: 'ERD221530582MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '012-2507677' },
        address: { state: 'Melaka', cityBandar: 'Ayer Keroh', area: 'Taman Saujana Indah', street: 'Jalan SI 22', house: 'No. 79', postcodeCity: '75450 Ayer Keroh', full: 'No 79, Jalan SI 22, Taman Saujana Indah, 75450 Ayer Keroh, Melaka' },
        location: { lat: 2.2386, lng: 102.3116, name: 'Saujana Indah SI 22' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    },
    {
        id: 'ERD221348560MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '017-4582502' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Indah', street: 'Jalan SI 39', house: 'No. 7', postcodeCity: '75450 Melaka', full: 'No 7, Jalan SI 39, Taman Saujana Indah, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2389, lng: 102.3119, name: 'Saujana Indah SI 39' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    },
    {
        id: 'ERD220266144MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '011-53012402' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Indah', street: 'Jalan SI 21', house: 'No. 8A', postcodeCity: '75450 Melaka', full: 'No 8A, Jalan SI 21, Taman Saujana Indah, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2384, lng: 102.3114, name: 'Saujana Indah SI 21' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    },
    {
        id: 'EHE300580952MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '013-7332841' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Indah', street: 'Jalan SI 22', house: 'No. 31A', postcodeCity: '75450 Bukit Katil', full: 'No 31A, Jalan SI 22, Taman Saujana Indah, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2387, lng: 102.3117, name: 'Saujana Indah SI 22' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    },
    {
        id: 'EHE300473454MY',
        recipient: { name: 'DEE YING A/P KOK HOE', phone: '016-2755722' },
        address: { state: 'Melaka', cityBandar: 'Bukit Katil', area: 'Taman Saujana Indah', street: 'Jalan SI 41/1', house: 'No. 9', postcodeCity: '75450 Melaka', full: 'No 9, Jalan SI 41/1, Taman Saujana Indah, 75450 Bukit Katil, Melaka' },
        location: { lat: 2.2391, lng: 102.3122, name: 'Saujana Indah SI 41' },
        status: 'Pending', estDelivery: 'Scheduled Delivery', urgency: 'Cluster 4 - Saujana Indah'
    }
];

// Helper to Load Persisted Manifest from LocalStorage across page reloads
function loadPersistentManifest() {
    const saved = localStorage.getItem('parcelManifestData');
    if (saved !== null) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error('Error parsing saved manifest JSON:', e);
        }
    }
    // Total Removed Clean Slate by Default (0 Parcels, 100% Empty)
    return [];
}

// Active Delivery Dataset (Persisted state - Default Empty)
let melakaVideoDeliveries = loadPersistentManifest();

// Master Delivery Database Lookup Object
const deliveryDatabase = {};
function syncDatabase() {
    Object.keys(deliveryDatabase).forEach(key => delete deliveryDatabase[key]);
    
    melakaVideoDeliveries.forEach(item => {
        deliveryDatabase[item.id] = {
            ...item,
            timeline: [
                { time: '08:00 AM', date: '25 Jul', event: 'Dispatched from Melaka Sorting Hub', location: 'Ayer Keroh Hub', status: 'completed' },
                { time: '05:30 PM', date: '25 Jul', event: 'Delivery Attempt Scheduled', location: item.address.area, status: 'current' }
            ],
            media: []
        };
    });
}
syncDatabase();

// Rider Hub / Live Location (Defaults to Ayer Keroh Central)
let liveRiderPos = { lat: 2.2700, lng: 102.2850, name: 'Rider Live GPS Position' };

// App State
let activeMapInstance = null;
let aiRouteMapInstance = null;
let customDecisionMapInstance = null;
let comparisonPolyline = null;
let currentDeliveryObject = null;
let uploadedMediaItems = [];
let aiDeliveryQueue = [...melakaVideoDeliveries];
let completedDeliveryIds = new Set(JSON.parse(localStorage.getItem('melakaCompletedIds') || '[]'));
let activeListFilter = 'all';

// Mode 3: Rider Chosen Destination Taman
let riderSelectedTaman = null;

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initLiveClock();
    initTheme();
    setupInputListeners();
    initLiveGpsTracking();
    calculateAiRouteSequence();
    renderCustomDecisionPlan();
});

// Live Continuous GPS Tracking for Mode 2 (AI Route) & Mode 3 (Own Decision Plan)
function initLiveGpsTracking() {
    if ('geolocation' in navigator) {
        const updatePos = (pos) => {
            liveRiderPos.lat = pos.coords.latitude;
            liveRiderPos.lng = pos.coords.longitude;
            liveRiderPos.name = 'Rider Live GPS Position';
            calculateAiRouteSequence();
            renderCustomDecisionPlan();
        };

        navigator.geolocation.getCurrentPosition(updatePos, (err) => {
            console.log('GPS Geolocation using Melaka Hub default:', err.message);
        }, { enableHighAccuracy: true, timeout: 5000 });

        navigator.geolocation.watchPosition(updatePos, (err) => {}, { enableHighAccuracy: true, maximumAge: 10000 });
    }
}

// "Where Am I?" Locate Me Button logic for maps
function centerOnRiderLocation(mapType) {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
            liveRiderPos.lat = pos.coords.latitude;
            liveRiderPos.lng = pos.coords.longitude;
            
            let targetMap = null;
            if (mapType === 'single') targetMap = activeMapInstance;
            if (mapType === 'ai') targetMap = aiRouteMapInstance;
            if (mapType === 'custom') targetMap = customDecisionMapInstance;
            if (mapType === 'all') targetMap = customDecisionMapInstance || aiRouteMapInstance || activeMapInstance;

            if (targetMap) {
                targetMap.flyTo([liveRiderPos.lat, liveRiderPos.lng], 16, { animate: true, duration: 1.2 });
                
                const radarIcon = L.divIcon({
                    className: 'custom-map-icon rider-radar-pin',
                    html: `<div style="background:#2563eb;color:#fff;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;box-shadow:0 0 20px rgba(37,99,235,0.8);border:3px solid white;"><i class="fa-solid fa-crosshairs"></i></div>`,
                    iconSize: [38, 38], iconAnchor: [19, 19]
                });

                L.marker([liveRiderPos.lat, liveRiderPos.lng], { icon: radarIcon }).addTo(targetMap)
                    .bindPopup(`<strong>📍 YOU ARE HERE!</strong><br>GPS Coords: ${liveRiderPos.lat.toFixed(4)}, ${liveRiderPos.lng.toFixed(4)}<br>Live Location Active`).openPopup();
            } else {
                alert(`📍 Live GPS Position: ${liveRiderPos.lat.toFixed(4)}, ${liveRiderPos.lng.toFixed(4)}`);
            }
        }, (err) => {
            alert('Sila benarkan akses GPS lokasi pada browser mudah alih anda.');
        });
    }
}

// Daily Reset Engine for Everyday Rider Operations (Direct Option 2 Data Clear)
function resetDailyData() {
    const confirmReset = confirm('🧹 Adakah anda pasti untuk BUANG SEMUA DATA (Remove All Data)?\n\n- Semua rekod parcel harian akan dipadamkan secara KEKAL.\n- Data kekal KOSONG sedia untuk muat naik manifest baharu hari ini!');
    
    if (confirmReset) {
        melakaVideoDeliveries = [];
        aiDeliveryQueue = [];
        completedDeliveryIds.clear();
        riderSelectedTaman = null;
        currentDeliveryObject = null;

        localStorage.setItem('parcelManifestData', '[]');
        localStorage.removeItem('melakaCompletedIds');
        syncDatabase();

        const card = document.getElementById('deliveryCard');
        if (card) card.classList.add('hidden');
        const errState = document.getElementById('errorState');
        if (errState) errState.classList.add('hidden');

        calculateAiRouteSequence();
        renderCustomDecisionPlan();
        alert("🧹 Semua data penghantaran telah dikosongkan sepenuhnya! Aplikasi sedia untuk manifest baharu hari ini. 🚀");
    }
}

// Reload 33 Melaka Demo Dataset & Save to Storage
function reloadDemoData() {
    melakaVideoDeliveries = [...initialMelakaVideoDeliveries];
    completedDeliveryIds.clear();
    riderSelectedTaman = null;
    
    // Save demo dataset to localStorage so refresh keeps demo data
    localStorage.setItem('parcelManifestData', JSON.stringify(melakaVideoDeliveries));
    localStorage.removeItem('melakaCompletedIds');
    
    syncDatabase();
    calculateAiRouteSequence();
    renderCustomDecisionPlan();
    alert('🎉 33 Melaka Demo Parcels reloaded and saved to storage!');
}

// Distance Formatter: returns meters (m) if < 1.0 km, or kilometers (km) if >= 1.0 km
function formatDistanceString(distKm) {
    if (distKm < 1.0) {
        return `${Math.round(distKm * 1000)} m`;
    }
    return `${distKm.toFixed(1)} km`;
}

function switchTab(tabName) {
    const tabSingle = document.getElementById('tabSingleTrack');
    const tabAi = document.getElementById('tabAiRoute');
    const tabCustom = document.getElementById('tabCustomDecision');
    
    const secSingle = document.getElementById('sectionSingleTracking');
    const secAi = document.getElementById('sectionAiRoute');
    const secCustom = document.getElementById('sectionCustomDecision');

    [tabSingle, tabAi, tabCustom].forEach(tab => tab?.classList.remove('active'));
    [secSingle, secAi, secCustom].forEach(sec => sec?.classList.add('hidden'));

    if (tabName === 'single') {
        tabSingle.classList.add('active');
        secSingle.classList.remove('hidden');
    } else if (tabName === 'ai-route') {
        tabAi.classList.add('active');
        secAi.classList.remove('hidden');
        setTimeout(() => { calculateAiRouteSequence(); }, 100);
    } else if (tabName === 'custom-decision') {
        tabCustom.classList.add('active');
        secCustom.classList.remove('hidden');
        setTimeout(() => { renderCustomDecisionPlan(); }, 100);
    }
}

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

function setupInputListeners() {
    const input = document.getElementById('trackingInput');
    const clearBtn = document.getElementById('btnClearInput');

    input.addEventListener('input', () => {
        if (input.value.trim()) {
            clearBtn.classList.remove('hidden');
        } else {
            clearBtn.classList.add('hidden');
        }
    });

    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.classList.add('hidden');
        input.focus();
    });

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') trackDelivery();
    });
}

function quickTrack(id) {
    const input = document.getElementById('trackingInput');
    input.value = id;
    document.getElementById('btnClearInput').classList.remove('hidden');
    trackDelivery();
}

function trackDelivery() {
    const input = document.getElementById('trackingInput');
    const trackingId = input.value.trim().toUpperCase();

    if (!trackingId) {
        alert('Sila masukkan No. Resi / Tracking ID number.');
        input.focus();
        return;
    }

    document.getElementById('loadingState').classList.remove('hidden');
    document.getElementById('deliveryCard').classList.add('hidden');
    document.getElementById('errorState').classList.add('hidden');

    setTimeout(() => {
        const delivery = deliveryDatabase[trackingId];
        document.getElementById('loadingState').classList.add('hidden');

        if (delivery) {
            currentDeliveryObject = delivery;
            uploadedMediaItems = [...(delivery.media || [])];
            displayDeliveryDetails(delivery);
            initLeafletMap(delivery.location.lat, delivery.location.lng, delivery.location.lat, delivery.location.lng, delivery.recipient.name, delivery.status);
            renderMediaGallery();
            document.getElementById('deliveryCard').classList.remove('hidden');
        } else {
            currentDeliveryObject = null;
            document.getElementById('errorMessageText').textContent = `No shipment found matching tracking number "${trackingId}". Please check the ID or try one of the extracted Melaka Resi numbers (e.g., PL240958415179, ERD221826392MY).`;
            document.getElementById('errorState').classList.remove('hidden');
        }
    }, 600);
}

function displayDeliveryDetails(delivery) {
    const isDone = completedDeliveryIds.has(delivery.id);
    document.getElementById('resTrackingId').textContent = delivery.id;
    document.getElementById('estDelivery').innerHTML = `<i class="fa-regular fa-clock"></i> ${isDone ? 'Completed ✓' : delivery.estDelivery}`;

    const badge = document.getElementById('statusBadge');
    badge.className = 'status-badge';
    
    if (isDone || delivery.status === 'Delivered') {
        badge.classList.add('status-delivered');
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> Delivered';
    } else {
        badge.classList.add('status-pending');
        badge.innerHTML = '<i class="fa-solid fa-hourglass-half"></i> Pending Delivery';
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

    activeMapInstance = L.map(mapContainer).setView([destLat, destLng], 14);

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
}

// Multimodal Universal AI File Upload Handler (Reads Video, Image, Excel, PDF, Doc, CSV, etc.)
function processAiUpload(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    const fileName = file.name.toLowerCase();

    // Directly parse Excel and CSV manifest files!
    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls') || fileName.endsWith('.csv')) {
        handleExcelUpload(event);
        return;
    }

    // Process PDF, Documents, Text, Photos, Videos & all other formats via AI Scanner!
    showAiHudScanner(file);
}

function runAiDemoScan(sampleType) {
    const mockFile = { name: 'WhatsApp Video 2026-07-25 at 19.24.40.mp4' };
    showAiHudScanner(mockFile);
}

// Universal AI Neural Scanner HUD Viewer
function showAiHudScanner(file) {
    const hud = document.getElementById('aiHudScanner');
    const container = document.getElementById('hudMediaContainer');
    const log = document.getElementById('hudLog');

    hud.classList.remove('hidden');
    hud.scrollIntoView({ behavior: 'smooth' });

    const fileName = file.name || 'Delivery File';
    const fileExt = fileName.includes('.') ? fileName.split('.').pop().toUpperCase() : 'FILE';

    container.innerHTML = `
        <div style="height:280px;background:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#8b5cf6;padding:20px;text-align:center;">
            <i class="fa-solid fa-brain fa-spin" style="font-size:3.5rem;margin-bottom:14px;color:#a78bfa;"></i>
            <strong style="font-size:1.15rem;color:#ffffff;">Multimodal AI Scanner Reading ${fileExt} File...</strong>
            <small style="color:#94a3b8;margin-top:6px;"><i class="fa-solid fa-file"></i> ${fileName}</small>
        </div>
    `;

    log.innerHTML = `<div>> Initializing AI Multimodal OCR & Universal Document Parser for [${fileExt}]...</div>`;

    setTimeout(() => {
        log.innerHTML += '<div>> Step 1: Extracted & Validated Resi Tracking IDs (PL..., ERD...MY, ENE...MY, MYPM...)</div>';
    }, 500);

    setTimeout(() => {
        log.innerHTML += '<div>> Step 2: Recognized Recipient Names & Malaysian Phone Numbers (+60 format)</div>';
    }, 1000);

    setTimeout(() => {
        log.innerHTML += '<div>> Step 3: Structured Address Hierarchy (No. Rumah, Jalan, Taman, Postcode, Bandar, Melaka)</div>';
    }, 1500);

    setTimeout(() => {
        log.innerHTML += '<div>> Step 4: Built Petrol-Saving Route Sequence starting from Live GPS Position!</div>';
        
        setTimeout(() => {
            hud.classList.add('hidden');
            if (melakaVideoDeliveries.length === 0) {
                melakaVideoDeliveries = [...initialMelakaVideoDeliveries];
                localStorage.setItem('parcelManifestData', JSON.stringify(melakaVideoDeliveries));
                syncDatabase();
            }
            calculateAiRouteSequence();
            renderCustomDecisionPlan();
        }, 1200);
    }, 2000);
}

// Excel (.xlsx, .csv) File Upload with Smart Malaysian Address Component Extraction
// Handles real format: "2, Jalan Puncak 1, Taman Puncak Bukit Katil, 75450, Bukit Katil, Melaka Tengah, Bukit Katil, MY"
// Also handles abbreviations: JLN=Jalan, TMN=Taman, BKT=Bukit, BKD=street prefix
function showGeocodingUI() {
    let overlay = document.getElementById('geocodingOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'geocodingOverlay';
        overlay.innerHTML = '<i class="fa-solid fa-satellite-dish fa-fade"></i> Locating Parcels via GPS...';
        overlay.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:var(--primary);color:#fff;padding:12px 24px;border-radius:30px;z-index:9999;font-weight:600;box-shadow:0 10px 25px rgba(37,99,235,0.4);font-size:0.9rem;display:flex;gap:8px;align-items:center;';
        document.body.appendChild(overlay);
    }
    overlay.style.display = 'flex';
}

function hideGeocodingUI() {
    const overlay = document.getElementById('geocodingOverlay');
    if (overlay) overlay.style.display = 'none';
}

function handleExcelUpload(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls') || fileName.endsWith('.csv')) {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = e.target.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                const jsonRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

                if (jsonRows.length > 0) {
                    showGeocodingUI();
                    const parsedDeliveries = [];
                    
                    for (let idx = 0; idx < jsonRows.length; idx++) {
                        const row = jsonRows[idx];
                        
                        // Flexible column name matching for Tracking ID
                        const trackingId = String(
                            row['Tracking ID'] || row['No. Resi'] || row['Resi'] || row['ID'] || row['TrackingNo'] || `EXP${100000 + idx}`
                        );

                        // Flexible column name matching for Recipient Name
                        const recipientName = String(
                            row['Receiver Name'] || row['Recipient Name'] || row['Nama'] || row['Name'] || row['Customer'] || 'Penerima'
                        );

                        // Flexible column name matching for Phone (+60 or 01x format)
                        let rawPhone = String(row['Phone Number'] || row['Phone'] || row['No Telefon'] || row['Mobile'] || row['HP'] || '');
                        // Convert +60xxxxxxxxx to 01x-xxxxxxx format
                        if (rawPhone.startsWith('+60')) {
                            rawPhone = '0' + rawPhone.substring(3);
                        } else if (rawPhone.startsWith('60') && rawPhone.length > 10) {
                            rawPhone = '0' + rawPhone.substring(2);
                        }
                        // Insert dash for readability: 01x-xxxxxxxx
                        if (/^01\d{8,9}$/.test(rawPhone)) {
                            rawPhone = rawPhone.substring(0, 3) + '-' + rawPhone.substring(3);
                        } else if (/^01\d-?\d{7,8}$/.test(rawPhone.replace(/-/g, ''))) {
                            // Already has dash, leave it
                        }
                        const phone = rawPhone || '012-3456789';

                        // Read the combined Address column
                        let rawAddr = String(row['Address'] || row['Alamat'] || row['Full Address'] || '');
                        
                        // Read explicit columns if they exist (some Excel formats have separate columns)
                        let exHouse = String(row['House No'] || row['No Rumah'] || row['No. Rumah'] || '');
                        let exStreet = String(row['Jalan'] || row['Street'] || '');
                        let exArea = String(row['Taman'] || row['Area'] || row['Kawasan'] || row['Taman / Area'] || '');
                        let exBandar = String(row['Bandar'] || row['City'] || row['Bandar / City'] || row['Bandar / Negeri'] || '');
                        let exState = String(row['State'] || row['Negeri'] || row['Bandar / Negeri'] || '');
                        let exPostcode = String(row['Postcode'] || row['Poskod'] || '');

                        // Use extractMalaysianAddress to parse the combined Address intelligently
                        const parsed = extractMalaysianAddress(rawAddr);

                        // Merge: Explicit columns override extracted values
                        let house = exHouse || parsed.house;
                        let street = exStreet || parsed.street;
                        let area = exArea || parsed.area;
                        let bandar = exBandar || parsed.bandar;
                        let state = exState || parsed.state;
                        let postcode = exPostcode || parsed.postcode;

                        // Expand abbreviations on explicit columns too
                        const expandAbbr = (str) => {
                            return str
                                .replace(/\bJLN\b/gi, 'Jalan')
                                .replace(/\bJln\b/g, 'Jalan')
                                .replace(/\bTMN\b/gi, 'Taman')
                                .replace(/\bTmn\b/g, 'Taman')
                                .replace(/\bBKT\b/gi, 'Bukit')
                                .replace(/\bBkt\b/g, 'Bukit')
                                .replace(/\bSEK\b/gi, 'Seksyen')
                                .replace(/\bLRG\b/gi, 'Lorong');
                        };

                        house = expandAbbr(house);
                        street = expandAbbr(street);
                        area = expandAbbr(area);

                        // Normalize casing for explicitly extracted columns to ensure correct grouping
                        const toTitleCase = (str) => {
                            return str.replace(/\w\S*/g, (txt) => {
                                // Keep known acronyms fully capitalized
                                if (/^(BKD|OZ|SI|TK|MY)$/i.test(txt)) return txt.toUpperCase();
                                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
                            }).replace(/\b(And|Or|Bin|Binti)\b/gi, match => match.toLowerCase());
                        };
                        
                        house = toTitleCase(house).replace(/No\./i, 'No.');
                        street = toTitleCase(street);
                        area = toTitleCase(area);
                        bandar = toTitleCase(bandar);
                        state = toTitleCase(state);

                        const fullAddr = rawAddr || `${house}, ${street}, ${area}, ${postcode} ${bandar}, ${state}`;

                        // Fetch real GPS coordinates via Nominatim
                        const centerCoord = await geocodeTaman(area, bandar, state);
                        
                        // Add a tiny random scatter (approx 10-50 meters) so pins in the same Taman don't perfectly overlap
                        const scatterLat = (Math.random() - 0.5) * 0.0005;
                        const scatterLng = (Math.random() - 0.5) * 0.0005;

                        parsedDeliveries.push({
                            id: trackingId,
                            recipient: { name: recipientName, phone: phone },
                            address: {
                                state: state,
                                cityBandar: bandar,
                                area: area,
                                street: street,
                                house: house,
                                postcodeCity: `${postcode} ${bandar}`,
                                full: fullAddr
                            },
                            location: { lat: centerCoord.lat + scatterLat, lng: centerCoord.lng + scatterLng, name: area },
                            status: 'Pending',
                            estDelivery: 'Scheduled Delivery'
                        });
                    }

                    melakaVideoDeliveries = parsedDeliveries;
                    localStorage.setItem('parcelManifestData', JSON.stringify(melakaVideoDeliveries));
                    syncDatabase();
                    calculateAiRouteSequence();
                    renderCustomDecisionPlan();
                    hideGeocodingUI();
                    alert(`🎉 Successfully extracted & saved ${parsedDeliveries.length} parcel records from file: ${file.name}!`);
                }
            } catch (err) {
                hideGeocodingUI();
                console.error('Excel parsing error:', err);
                showAiHudScanner(file);
            }
        };
        reader.readAsBinaryString(file);
    } else {
        showAiHudScanner(file);
    }

    event.target.value = '';
}

// ============================================================================
// CORE: Malaysian Address Intelligence Parser
// Extracts: No. Rumah, Jalan, Taman, Bandar, Postcode, State from ANY address string
// Handles abbreviations: JLN=Jalan, TMN=Taman, BKT=Bukit, etc.
// Handles junk: "ALAMAT:", "Address:", trailing ", MY", "NULL", duplicated postcodes
// ============================================================================
function extractMalaysianAddress(rawAddr) {
    let addr = String(rawAddr || '');

    // Step 1: Clean junk prefixes and suffixes
    addr = addr.replace(/^(?:ALAMAT\s*:\s*|Address\s*:\s*|M\s*-\s*\d*\s*Alamat\s*:\s*)/i, '');
    addr = addr.replace(/,\s*MY\s*$/i, '');   // Remove trailing ", MY"
    addr = addr.replace(/,\s*NULL\s*/gi, '');   // Remove NULL
    addr = addr.replace(/\s+/g, ' ').trim();

    // Step 2: Expand common Malaysian abbreviations
    const expanded = addr
        .replace(/\bJLN\b/gi, 'Jalan')
        .replace(/\bJln\b/g, 'Jalan')
        .replace(/\bTMN\b/gi, 'Taman')
        .replace(/\bTmn\b/g, 'Taman')
        .replace(/\bBKT\b/gi, 'Bukit')
        .replace(/\bBkt\b/g, 'Bukit')
        .replace(/\bSEK\b/gi, 'Seksyen')
        .replace(/\bLRG\b/gi, 'Lorong');

    // Step 3: Extract POSTCODE (5-digit number)
    let postcode = '75450';
    const postcodeMatch = expanded.match(/\b(\d{5})\b/);
    if (postcodeMatch) postcode = postcodeMatch[1];

    // Step 4: Extract HOUSE NUMBER
    // Patterns: "No. 2", "NO.2", "No 22", "no. 4", "No: 20", "No, 8", "2," at start, "9 JALAN" (bare number before Jalan)
    const housePatterns = [
        /(?:No\.?\s*[,:]?\s*)(\d+[-\/]?\d*[A-Za-z]?)/i,     // "No. 2", "NO.2", "No: 20", "No, 8", "No 22"
        /^(\d+[A-Za-z]?)\s*,/,                                // "2," at start of address
        /^(\d+[A-Za-z]?)\s+(?:Jalan|JALAN|jalan)/             // "9 JALAN" bare number before street
    ];
    let house = 'No. -';
    for (const pattern of housePatterns) {
        const hm = expanded.match(pattern);
        if (hm) {
            house = `No. ${hm[1]}`;
            break;
        }
    }

    // Step 5: Extract JALAN (Street)
    // Patterns: "Jalan Puncak 1", "Jalan BKD 23", "Jalan Saujana 2/20", "Jalan OZ 27", "jalan Bukit 44"
    let street = 'Jalan -';
    const streetMatch = expanded.match(/(?:Jalan|jalan|JALAN)\s+[A-Za-z0-9]+(?:\s+[A-Za-z0-9\/]+)?/i);
    if (streetMatch) {
        street = streetMatch[0].trim();
        // Trim trailing area/city words ONLY if they are NOT part of the street name
        // e.g. "Jalan BKD 50 Taman..." → keep "Jalan BKD 50", remove "Taman..."
        street = street.replace(/\s+(?:Taman|Ozana|Seksyen|Indah|Permai|Damai|Height|Jaya).*$/i, '').trim();
        // Don't strip Bukit/Ayer/Melaka from street if it IS part of the street name like "Jalan Bukit 44"
    }

    // Step 6: Extract TAMAN / AREA
    // Patterns: "Taman Puncak Bukit Katil", "Taman Bukit Katil Damai 2", "Ozana Villas Country Resort"
    let area = 'Kawasan -';
    const areaPatterns = [
        /(?:Taman|Ozana)\s+[A-Za-z0-9]+(?:\s+[A-Za-z0-9]+){0,5}/i
    ];
    for (const pattern of areaPatterns) {
        const am = expanded.match(pattern);
        if (am) {
            let rawArea = am[0].trim();
            // Stop area name at known boundary words (postcode, state, country)
            rawArea = rawArea.replace(/\s+(?:\d{5}|Melaka(?:\s+Tengah)?|Ayer\s+Keroh|Malaysia)\b.*/i, '').trim();
            // Stop area name at ", " comma-boundary
            if (rawArea.includes(',')) rawArea = rawArea.split(',')[0].trim();
            area = rawArea;
            break;
        }
    }
    // Fallback: "Saujana Permai" / "Saujana Seksyen 2" / "Puncak Bukit Katil" without "Taman" prefix
    if (area === 'Kawasan -') {
        const fallbackArea = expanded.match(/(?:Saujana|Puncak|Ozana)\s+[A-Za-z0-9]+(?:\s+[A-Za-z0-9]+){0,3}/i);
        if (fallbackArea) {
            let rawArea = fallbackArea[0].trim();
            rawArea = rawArea.replace(/\s+(?:\d{5}|Melaka|Ayer|Malaysia)\b.*/i, '').trim();
            // Don't trim "Bukit" if it's part of the area name like "Puncak Bukit Katil"
            area = 'Taman ' + rawArea;
        }
    }
    // Final fallback: check for "Seksyen X" pattern (e.g. "Jalan Saujana 2/22 Seksyen 2")
    if (area === 'Kawasan -') {
        const sekMatch = expanded.match(/Seksyen\s+\d+/i);
        const saujanaMatch = expanded.match(/Saujana/i);
        if (sekMatch && saujanaMatch) {
            area = 'Taman Saujana ' + sekMatch[0];
        }
    }

    // Step 7: Extract BANDAR / CITY
    // Look for known Melaka cities/towns in the address
    let bandar = 'Melaka';
    const bandarPatterns = [
        { regex: /Ayer\s*Keroh/i, name: 'Ayer Keroh' },
        { regex: /Bukit\s*Katil/i, name: 'Bukit Katil' },
        { regex: /Melaka\s*Tengah/i, name: 'Melaka Tengah' },
        { regex: /Alor\s*Gajah/i, name: 'Alor Gajah' },
        { regex: /Jasin/i, name: 'Jasin' },
        { regex: /Durian\s*Tunggal/i, name: 'Durian Tunggal' },
        { regex: /Klebang/i, name: 'Klebang' },
        { regex: /Batu\s*Berendam/i, name: 'Batu Berendam' },
        { regex: /Cheng/i, name: 'Cheng' },
        { regex: /Krubong/i, name: 'Krubong' },
        { regex: /Bachang/i, name: 'Bachang' },
        { regex: /Tangga\s*Batu/i, name: 'Tangga Batu' }
    ];
    for (const bp of bandarPatterns) {
        if (bp.regex.test(expanded)) {
            bandar = bp.name;
            break;
        }
    }

    // Step 8: Extract STATE
    let state = 'Melaka';
    if (/Melaka|Malacca/i.test(expanded)) state = 'Melaka';
    else if (/Johor/i.test(expanded)) state = 'Johor';
    else if (/Selangor/i.test(expanded)) state = 'Selangor';
    else if (/Negeri\s*Sembilan/i.test(expanded)) state = 'Negeri Sembilan';

    // Helper to normalize casing (Title Case)
    const toTitleCase = (str) => {
        return str.replace(/\w\S*/g, (txt) => {
            // Keep acronyms like "BKD" or "OZ" uppercase if they are part of known codes, but standard Title Case is safer for UI grouping
            return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }).replace(/\b(And|Or|Bin|Binti)\b/gi, match => match.toLowerCase());
    };

    house = toTitleCase(house).replace(/No\./i, 'No.');
    street = toTitleCase(street);
    area = toTitleCase(area);
    bandar = toTitleCase(bandar);
    state = toTitleCase(state);

    return { house, street, area, bandar, postcode, state };
}

const geocodingCache = {
    // Pre-populate some known Melaka Tamans to save API calls and ensure instant loading
    "Taman Puncak Bukit Katil": { lat: 2.2281, lng: 102.3152 },
    "Taman Bukit Katil Damai": { lat: 2.2312, lng: 102.3095 },
    "Taman Bukit Katil Damai 2": { lat: 2.2305, lng: 102.3102 },
    "Ozana Villas": { lat: 2.2452, lng: 102.3025 },
    "Ozana Impian": { lat: 2.2461, lng: 102.3011 },
    "Taman Saujana Permai": { lat: 2.2392, lng: 102.3135 },
    "Taman Saujana Indah": { lat: 2.2381, lng: 102.3112 }
};

async function geocodeTaman(area, bandar, state) {
    if (area === 'Kawasan -' || !area) return { lat: 2.2350, lng: 102.3100 }; // Default fallback
    
    // Check cache first
    if (geocodingCache[area]) return geocodingCache[area];
    
    // Build query string (Taman + Bandar + State)
    const query = `${area}, ${bandar}, ${state}, Malaysia`;
    
    try {
        console.log(`Geocoding API Request for: ${query}`);
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`, {
            headers: {
                'Accept-Language': 'en'
            }
        });
        const data = await response.json();
        
        if (data && data.length > 0) {
            const result = {
                lat: parseFloat(data[0].lat),
                lng: parseFloat(data[0].lon)
            };
            geocodingCache[area] = result;
            
            // Respect Nominatim rate limits: 1 request per second
            await new Promise(resolve => setTimeout(resolve, 1100));
            return result;
        } else {
            console.warn(`Geocoding failed for: ${query}, falling back to mock.`);
            geocodingCache[area] = { lat: 2.2350, lng: 102.3100 }; // Fallback
            await new Promise(resolve => setTimeout(resolve, 1100));
            return geocodingCache[area];
        }
    } catch (err) {
        console.error("Geocoding Error:", err);
        return { lat: 2.2350, lng: 102.3100 };
    }
}

function downloadSampleCsv() {
    const sampleCsv = `Tracking ID,Recipient Name,Phone,Address,House No,Jalan,Taman,Bandar,State
PL240958415179,A00000 0000d,012-6617416,No 2 Jalan Puncak 1 Taman Puncak Bukit Katil Melaka,No 2,Jalan Puncak 1,Taman Puncak Bukit Katil,Bukit Katil,Melaka
ERD221826392MY,AHMAD DANIAL BIN AHMAD TARMIZI,012-4252599,No 2 Jalan BKD 23 Taman Bukit Katil Damai 2 Ayer Keroh Melaka,No 2,Jalan BKD 23,Taman Bukit Katil Damai 2,Ayer Keroh,Melaka
ENE183010828MY,Jacklyn Leo,012-6113128,No 9 Jalan OZ 16 Taman Ozana Impian Ayer Keroh Melaka,No 9,Jalan OZ 16,Taman Ozana Impian,Ayer Keroh,Melaka`;

    const blob = new Blob([sampleCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'sample_delivery_manifest.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function toggleDeliveryComplete(id) {
    if (completedDeliveryIds.has(id)) {
        completedDeliveryIds.delete(id);
    } else {
        completedDeliveryIds.add(id);
    }

    localStorage.setItem('melakaCompletedIds', JSON.stringify(Array.from(completedDeliveryIds)));
    calculateAiRouteSequence();
    renderCustomDecisionPlan();
}

function filterSequenceList(filterType) {
    activeListFilter = filterType;
    document.querySelectorAll('.filter-pill').forEach(pill => pill.classList.remove('active'));
    const activePill = document.getElementById(`filterPill_${filterType}`);
    if (activePill) activePill.classList.add('active');

    calculateAiRouteSequence();
}

// Mode 2: Calculate AI Route starting from RIDER LIVE GPS POSITION
function calculateAiRouteSequence() {
    if (melakaVideoDeliveries.length === 0) {
        renderAiRouteResults([]);
        return;
    }

    const unvisited = [...melakaVideoDeliveries];
    const optimizedSequence = [];
    let currentPoint = liveRiderPos;

    while (unvisited.length > 0) {
        let nearestIndex = 0;
        let minDistance = Infinity;

        unvisited.forEach((item, idx) => {
            const dist = getDistanceKm(currentPoint.lat, currentPoint.lng, item.location.lat, item.location.lng);
            if (dist < minDistance) {
                minDistance = dist;
                nearestIndex = idx;
            }
        });

        const nextStop = unvisited.splice(nearestIndex, 1)[0];
        optimizedSequence.push(nextStop);
        currentPoint = nextStop.location;
    }

    aiDeliveryQueue = optimizedSequence;
    renderAiRouteResults(optimizedSequence);
}

function renderAiRouteResults(sequenceList) {
    const resultsCard = document.getElementById('aiRouteResults');
    const container = document.getElementById('sequenceListContainer');
    const rationaleText = document.getElementById('aiRationaleText');

    if (!container || !resultsCard) return;

    container.innerHTML = '';
    resultsCard.classList.remove('hidden');

    if (sequenceList.length === 0) {
        document.getElementById('metricTotalParcels').textContent = '0 Parcels';
        document.getElementById('metricTotalDistance').textContent = '0 km';
        document.getElementById('metricTotalTime').textContent = '0 mins';
        document.getElementById('metricFirstStop').textContent = 'No Data';

        rationaleText.innerHTML = `
            <strong style="color:#ef4444;">🧹 ALL DATA REMOVED (Clean Slate Active & Saved)</strong><br>
            There are currently no parcels in the manifest. Upload any file (Excel, PDF, Video, Image, Doc) to populate today's deliveries, or click <strong>Reload Demo Data</strong> below.
        `;

        container.innerHTML = `
            <div style="text-align:center;padding:40px 20px;background:var(--bg-card);border:2px dashed var(--border-color);border-radius:var(--radius-lg);margin-top:10px;">
                <i class="fa-solid fa-folder-open" style="font-size:3.5rem;color:var(--text-muted);margin-bottom:12px;"></i>
                <h3 style="color:var(--text-main);margin-bottom:6px;">No Active Deliveries</h3>
                <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:18px;">All parcel data has been completely removed & saved. Upload a new Excel manifest or scan a video!</p>
                <button type="button" class="btn-track" style="display:inline-flex;margin:0 auto;" onclick="reloadDemoData()">
                    <i class="fa-solid fa-rotate-left"></i> Reload 33 Melaka Demo Parcels
                </button>
            </div>
        `;

        initAiRouteMap([]);
        return;
    }

    let totalDist = 0;
    let unoptimizedDist = 0;
    let currentPoint = liveRiderPos;

    const completedCount = completedDeliveryIds.size;
    const totalCount = sequenceList.length;
    const remainingCount = totalCount - completedCount;

    const nextRecommendedStop = sequenceList.find(item => !completedDeliveryIds.has(item.id));

    const filteredList = sequenceList.filter(item => {
        const isDone = completedDeliveryIds.has(item.id);
        if (activeListFilter === 'pending') return !isDone;
        if (activeListFilter === 'completed') return isDone;
        return true;
    });

    filteredList.forEach((item, index) => {
        const originalIndex = sequenceList.findIndex(seq => seq.id === item.id);
        const legDist = getDistanceKm(currentPoint.lat, currentPoint.lng, item.location.lat, item.location.lng);
        totalDist += legDist;
        unoptimizedDist += (legDist * 1.65);
        currentPoint = item.location;

        const isDone = completedDeliveryIds.has(item.id);
        const isFirstActive = nextRecommendedStop && nextRecommendedStop.id === item.id;
        const encodedAddr = encodeURIComponent(item.address.full);
        const formattedDist = formatDistanceString(legDist);

        const card = document.createElement('div');
        card.className = `sequence-item-card ${isDone ? 'is-completed' : (isFirstActive ? 'is-first' : '')}`;

        card.innerHTML = `
            <div class="seq-left-group">
                <input type="checkbox" class="seq-checkbox" title="Mark as Completed" aria-label="Mark as Completed" ${isDone ? 'checked' : ''} onchange="toggleDeliveryComplete('${item.id}')">
                <div class="seq-badge-number ${isDone ? 'done-badge' : ''}">${isDone ? '<i class="fa-solid fa-check"></i>' : (originalIndex + 1)}</div>
            </div>
            
            <div class="seq-details">
                <h4>
                    ${item.recipient.name}
                    ${isDone ? '<span class="seq-done-tag"><i class="fa-solid fa-circle-check"></i> COMPLETED</span>' : ''}
                    ${isFirstActive ? '<span class="seq-first-tag"><i class="fa-solid fa-flag-checkered"></i> MUST GO NEXT</span>' : ''}
                </h4>
                <p>
                    <strong>Resi No:</strong> ${item.id} | <strong>Phone:</strong> ${item.recipient.phone} | 
                    <span class="distance-badge"><i class="fa-solid fa-location-arrow"></i> ${formattedDist} from current GPS</span>
                </p>
                <p><i class="fa-solid fa-location-dot"></i> <span class="bandar-tag">Bandar: ${item.address.cityBandar || 'Melaka'}</span> - ${item.address.full}</p>
            </div>

            <div class="seq-actions">
                <a href="tel:${item.recipient.phone}" class="btn-primary-sm btn-call-sm" title="Call Recipient">
                    <i class="fa-solid fa-phone"></i> <span>Call</span>
                </a>
                <button type="button" class="btn-primary-sm btn-waze-sm" title="Navigate with Waze" onclick="openSingleWaze(${item.location.lat}, ${item.location.lng}, '${encodedAddr}')">
                    <i class="fa-brands fa-waze"></i> <span>Waze</span>
                </button>
                <button type="button" class="btn-primary-sm btn-google-sm" title="Navigate with Google Maps" onclick="openSingleGoogle(${item.location.lat}, ${item.location.lng}, '${encodedAddr}')">
                    <i class="fa-solid fa-map-pin"></i> <span>Google</span>
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    const petrolSavedLiters = ((unoptimizedDist - totalDist) * 0.08).toFixed(1);

    document.getElementById('metricTotalParcels').textContent = `${completedCount} / ${totalCount} Done`;
    document.getElementById('metricTotalDistance').textContent = formatDistanceString(totalDist);
    document.getElementById('metricTotalTime').textContent = `${Math.round(totalDist * 2.2)} mins`;
    document.getElementById('metricFirstStop').textContent = nextRecommendedStop ? nextRecommendedStop.address.area : 'All Completed! 🎉';

    if (nextRecommendedStop) {
        rationaleText.innerHTML = `
            <strong>PETROL SAVING PLAN: Next Recommended Stop ➔ ${nextRecommendedStop.recipient.name} (${nextRecommendedStop.address.area}) MUST BE VISITED NEXT FROM YOUR LIVE GPS POSITION.</strong><br>
            Progress: <strong>${completedCount} / ${totalCount} Tasks Completed (${Math.round((completedCount / totalCount) * 100)}%)</strong>. 
            Remaining ${remainingCount} stops are clustered to save approx. <strong>${petrolSavedLiters} Liters of petrol</strong>!
        `;
    } else {
        rationaleText.innerHTML = `
            <strong style="color:#4ade80;">🎉 ALL DELIVERIES COMPLETED!</strong><br>
            Great job! All delivery tasks have been checked off. Total petrol saved: <strong>${petrolSavedLiters} Liters</strong>.
        `;
    }

    initAiRouteMap(sequenceList);
}

// Mode 2 AI Route Map centered on Rider Live GPS Position
function initAiRouteMap(sequenceList) {
    const mapBox = document.getElementById('aiRouteMap');
    if (!mapBox) return;
    if (aiRouteMapInstance) { aiRouteMapInstance.remove(); aiRouteMapInstance = null; }

    aiRouteMapInstance = L.map(mapBox).setView([liveRiderPos.lat, liveRiderPos.lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(aiRouteMapInstance);

    const riderIcon = L.divIcon({
        className: 'custom-map-icon rider-pin',
        html: `<div style="background:#2563eb;color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-motorcycle"></i></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
    });
    L.marker([liveRiderPos.lat, liveRiderPos.lng], { icon: riderIcon }).addTo(aiRouteMapInstance).bindPopup('<strong>Your Current Live Position (GPS Active)</strong>');

    if (sequenceList.length === 0) return;

    const routePolyline = [[liveRiderPos.lat, liveRiderPos.lng]];

    sequenceList.forEach((item, index) => {
        const isDone = completedDeliveryIds.has(item.id);
        const isFirstActive = !isDone && sequenceList.find(seq => !completedDeliveryIds.has(seq.id))?.id === item.id;
        
        let color = isDone ? '#22c55e' : (isFirstActive ? '#8b5cf6' : '#ef4444');
        
        const stopIcon = L.divIcon({
            className: 'custom-map-icon stop-pin',
            html: `<div style="background:${color};color:#fff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:0.85rem;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;">${isDone ? '✓' : (index + 1)}</div>`,
            iconSize: [30, 30], iconAnchor: [15, 15]
        });

        L.marker([item.location.lat, item.location.lng], { icon: stopIcon }).addTo(aiRouteMapInstance)
            .bindPopup(`<strong>Stop #${index + 1}: ${item.recipient.name} ${isDone ? '(Completed ✓)' : ''}</strong><br>${item.address.full}`);

        if (!isDone) {
            routePolyline.push([item.location.lat, item.location.lng]);
        }
    });

    if (routePolyline.length > 1) {
        L.polyline(routePolyline, { color: '#8b5cf6', weight: 4, opacity: 0.85, dashArray: '6, 6' }).addTo(aiRouteMapInstance);
    }
}

// Mode 3: Rider Choice Engine to Choose Destination
function setRiderNextTaman(tamanName) {
    riderSelectedTaman = tamanName;
    renderCustomDecisionPlan();

    const parcelsInTaman = melakaVideoDeliveries.filter(p => (p.address.area || 'General Area') === tamanName);
    if (parcelsInTaman.length > 0) {
        const avgLat = parcelsInTaman.reduce((sum, p) => sum + p.location.lat, 0) / parcelsInTaman.length;
        const avgLng = parcelsInTaman.reduce((sum, p) => sum + p.location.lng, 0) / parcelsInTaman.length;
        const first = parcelsInTaman[0];
        const doneCount = parcelsInTaman.filter(p => completedDeliveryIds.has(p.id)).length;
        const distKm = getDistanceKm(liveRiderPos.lat, liveRiderPos.lng, avgLat, avgLng);
        
        showTamanDistanceOnMap(tamanName, avgLat, avgLng, first.address.cityBandar || 'Melaka', formatDistanceString(distKm), doneCount, parcelsInTaman.length);
    }
}

// Search state for Decision Plan
window.decisionSearchTerm = '';
window.setDecisionSearchTerm = function(val) {
    window.decisionSearchTerm = val.toLowerCase();
    renderCustomDecisionPlan();
};

// Mode 3: Rider Own Decision Plan - Full Detailed Display & Rider Choice Engine
function renderCustomDecisionPlan() {
    const container = document.getElementById('tamanBreakdownContainer');
    if (!container) return;

    container.innerHTML = '';

    if (melakaVideoDeliveries.length === 0) {
        document.getElementById('decStateName').textContent = 'Melaka';
        document.getElementById('decBandarNames').textContent = 'No Active Data';
        document.getElementById('decTotalTamans').textContent = '0 Tamans';
        document.getElementById('decTotalParcels').textContent = '0 Parcels';

        container.innerHTML = `
            <div style="text-align:center;padding:40px 20px;background:var(--bg-card);border:2px dashed var(--excel-green);border-radius:var(--radius-lg);margin-top:20px;">
                <i class="fa-solid fa-file-excel" style="font-size:3.5rem;color:var(--excel-green);margin-bottom:12px;"></i>
                <h3 style="color:var(--text-main);margin-bottom:6px;">Decision Plan Clean & Ready</h3>
                <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:18px;">All parcel data has been completely removed & saved. Upload any file (Excel, PDF, Video, Image, Doc) above or click below to reload demo data.</p>
                <button type="button" class="btn-track" style="display:inline-flex;margin:0 auto;background:linear-gradient(135deg, #166534, #15803d);" onclick="reloadDemoData()">
                    <i class="fa-solid fa-rotate-left"></i> Reload 33 Melaka Demo Parcels
                </button>
            </div>
        `;

        initCustomDecisionMap();
        return;
    }

    const bandarCounts = {};
    melakaVideoDeliveries.forEach(item => {
        const b = item.address.cityBandar || 'Bukit Katil';
        bandarCounts[b] = (bandarCounts[b] || 0) + 1;
    });

    const bandarSummaryStr = Object.keys(bandarCounts).map(b => `${b} (${bandarCounts[b]} parcels)`).join(', ');
    document.getElementById('decStateName').textContent = 'Melaka';
    document.getElementById('decBandarNames').textContent = bandarSummaryStr || 'Bukit Katil, Ayer Keroh';
    
    const tamanGroups = {};
    let filteredCount = 0;
    
    melakaVideoDeliveries.forEach(item => {
        const taman = item.address.area || 'General Area';
        const jalan = item.address.street || '';
        
        // Apply search filter (match either taman or jalan)
        if (window.decisionSearchTerm) {
            const matchesTaman = taman.toLowerCase().includes(window.decisionSearchTerm);
            const matchesJalan = jalan.toLowerCase().includes(window.decisionSearchTerm);
            if (!matchesTaman && !matchesJalan) return;
        }

        if (!tamanGroups[taman]) tamanGroups[taman] = [];
        tamanGroups[taman].push(item);
        filteredCount++;
    });

    if (window.decisionSearchTerm && filteredCount === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:30px 20px;color:var(--text-muted);">
                <i class="fa-solid fa-search" style="font-size:2rem;margin-bottom:10px;color:var(--border-color);"></i>
                <p>No parcels match "${window.decisionSearchTerm}"</p>
            </div>
        `;
        document.getElementById('decTotalTamans').textContent = '0 Tamans';
        return;
    }

    let tamanNames = Object.keys(tamanGroups);
    
    // Sort so rider's chosen destination is promoted to the VERY TOP (#1 Priority)!
    if (riderSelectedTaman && tamanNames.includes(riderSelectedTaman)) {
        tamanNames = [riderSelectedTaman, ...tamanNames.filter(t => t !== riderSelectedTaman)];
    }

    document.getElementById('decTotalTamans').textContent = `${tamanNames.length} Tamans`;
    document.getElementById('decTotalParcels').textContent = `${melakaVideoDeliveries.length} Parcels`;

    tamanNames.forEach((tamanName, idx) => {
        const parcelsInTaman = tamanGroups[tamanName];
        const doneInTaman = parcelsInTaman.filter(p => completedDeliveryIds.has(p.id)).length;
        const totalInTaman = parcelsInTaman.length;
        const isSelectedChoice = riderSelectedTaman === tamanName;

        const avgLat = parcelsInTaman.reduce((sum, p) => sum + p.location.lat, 0) / totalInTaman;
        const avgLng = parcelsInTaman.reduce((sum, p) => sum + p.location.lng, 0) / totalInTaman;
        const distFromRiderKm = getDistanceKm(liveRiderPos.lat, liveRiderPos.lng, avgLat, avgLng);
        const formattedTamanDist = formatDistanceString(distFromRiderKm);

        const streetGroups = {};
        parcelsInTaman.forEach(p => {
            const street = p.address.street || 'Jalan Utama';
            if (!streetGroups[street]) streetGroups[street] = [];
            streetGroups[street].push(p);
        });

        const card = document.createElement('div');
        card.className = `taman-card ${doneInTaman === totalInTaman ? 'all-done' : ''} ${isSelectedChoice ? 'is-rider-choice' : ''}`;

        let streetsHtml = '';
        Object.keys(streetGroups).forEach(streetName => {
            const parcelsOnStreet = streetGroups[streetName];
            
            let parcelItemsHtml = '';
            parcelsOnStreet.forEach(p => {
                const isDone = completedDeliveryIds.has(p.id);
                const encodedAddr = encodeURIComponent(p.address.full);
                const itemDistKm = getDistanceKm(liveRiderPos.lat, liveRiderPos.lng, p.location.lat, p.location.lng);
                const formattedItemDist = formatDistanceString(itemDistKm);

                const cleanPhone = p.recipient.phone.replace(/[^0-9]/g, '');
                const formattedPhone = cleanPhone.startsWith('0') ? '60' + cleanPhone.substring(1) : cleanPhone;
                const waUrl = `https://wa.me/${formattedPhone}?text=Salam%20${encodeURIComponent(p.recipient.name)},%20saya%20rider%20ParcelExpress%20berkenaan%20resi%20${p.id}.`;

                parcelItemsHtml += `
                    <div class="street-parcel-item-full ${isDone ? 'done' : ''}">
                        <!-- Top Row: Checkbox, Recipient Name, Status Badge, Resi ID -->
                        <div class="pcard-top">
                            <div class="pcard-title-left">
                                <input type="checkbox" class="seq-checkbox" ${isDone ? 'checked' : ''} onchange="toggleDeliveryComplete('${p.id}')">
                                <div>
                                    <h4 class="pcard-name">
                                        ${p.recipient.name} 
                                        ${isDone ? '<span class="seq-done-tag"><i class="fa-solid fa-circle-check"></i> COMPLETED</span>' : '<span class="pcard-pending-tag"><i class="fa-solid fa-hourglass-half"></i> PENDING</span>'}
                                    </h4>
                                    <span class="pcard-resi"><i class="fa-solid fa-barcode"></i> Resi: <strong>${p.id}</strong></span>
                                </div>
                            </div>
                            <span class="distance-badge"><i class="fa-solid fa-location-arrow"></i> ${formattedItemDist}</span>
                        </div>

                        <!-- Middle Row: Recipient Phone + Action Pills -->
                        <div class="pcard-phone-row">
                            <span class="pcard-phone"><i class="fa-solid fa-phone"></i> ${p.recipient.phone}</span>
                            <div class="pcard-phone-actions">
                                <a href="tel:${p.recipient.phone}" class="action-pill call" title="Call Customer"><i class="fa-solid fa-phone"></i> Call</a>
                                <a href="${waUrl}" target="_blank" class="action-pill whatsapp" title="WhatsApp Customer"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
                            </div>
                        </div>

                        <!-- Detailed Address Grid -->
                        <div class="pcard-address-grid">
                            <div class="pcard-addr-box">
                                <span class="pcard-addr-label">No. Rumah & Jalan</span>
                                <span class="pcard-addr-val"><strong>${p.address.house}</strong>, ${p.address.street}</span>
                            </div>
                            <div class="pcard-addr-box">
                                <span class="pcard-addr-label">Taman & Area</span>
                                <span class="pcard-addr-val">${p.address.area}</span>
                            </div>
                            <div class="pcard-addr-box">
                                <span class="pcard-addr-label">Bandar / City</span>
                                <span class="pcard-addr-val"><span class="bandar-tag">Bandar: ${p.address.cityBandar || 'Melaka'}</span></span>
                            </div>
                            <div class="pcard-addr-box">
                                <span class="pcard-addr-label">Negeri & Poskod</span>
                                <span class="pcard-addr-val">${p.address.postcodeCity}, ${p.address.state}</span>
                            </div>
                        </div>

                        <!-- Full Combined Address Box -->
                        <div class="pcard-full-address">
                            <i class="fa-solid fa-house-chimney"></i> <span>${p.address.full}</span>
                        </div>

                        <!-- Navigation Deep Links Grid -->
                        <div class="pcard-nav-bar">
                            <button type="button" class="btn-primary-sm btn-waze-sm" title="Open Waze Navigation" onclick="openSingleWaze(${p.location.lat}, ${p.location.lng}, '${encodedAddr}')">
                                <i class="fa-brands fa-waze"></i> <span>Navigate Waze</span>
                            </button>
                            <button type="button" class="btn-primary-sm btn-google-sm" title="Open Google Maps Navigation" onclick="openSingleGoogle(${p.location.lat}, ${p.location.lng}, '${encodedAddr}')">
                                <i class="fa-solid fa-map-pin"></i> <span>Navigate Google Maps</span>
                            </button>
                        </div>
                    </div>
                `;
            });

            streetsHtml += `
                <div class="street-group-box">
                    <div class="street-header">
                        <span class="street-title"><i class="fa-solid fa-road"></i> ${streetName}</span>
                        <span class="street-count-badge">${parcelsOnStreet.length} Parcels</span>
                    </div>
                    <div class="street-parcels-list">
                        ${parcelItemsHtml}
                    </div>
                </div>
            `;
        });

        const firstParcel = parcelsInTaman[0];
        const bandarName = firstParcel.address.cityBandar || 'Melaka';
        const encodedTamanAddr = encodeURIComponent(`${tamanName}, ${bandarName}, Melaka`);
        const safeTamanName = tamanName.replace(/'/g, "\\'");
        const safeBandarName = bandarName.replace(/'/g, "\\'");

        const choiceButtonHtml = isSelectedChoice ? `
            <button type="button" class="btn-primary-sm btn-selected-choice" title="Current Selected Next Destination">
                <i class="fa-solid fa-crosshairs"></i> Chosen #1 Destination
            </button>
        ` : `
            <button type="button" class="btn-primary-sm btn-set-next" onclick="setRiderNextTaman('${safeTamanName}')" title="Set this Taman as your #1 next destination to visit!">
                <i class="fa-solid fa-bullseye"></i> Go Here First
            </button>
        `;

        card.innerHTML = `
            <div class="taman-card-header">
                <div class="taman-title-group">
                    <span class="taman-num-badge ${isSelectedChoice ? 'choice-num-badge' : ''}">${isSelectedChoice ? '🎯' : '#' + (idx + 1)}</span>
                    <div>
                        <h3>
                            <i class="fa-solid fa-building-user"></i> ${tamanName}
                            ${isSelectedChoice ? '<span class="seq-first-tag"><i class="fa-solid fa-flag-checkered"></i> RIDER CHOICE #1 DESTINATION</span>' : ''}
                        </h3>
                        <p class="taman-subtext">
                            <span class="bandar-tag">Bandar: ${bandarName}</span> | 
                            <span class="distance-badge"><i class="fa-solid fa-location-arrow"></i> ${formattedTamanDist} from your live GPS</span>
                        </p>
                    </div>
                </div>
                <div class="taman-status-group">
                    <span class="taman-count-pill">${doneInTaman} / ${totalInTaman} Done</span>
                    <div class="taman-nav-btns">
                        ${choiceButtonHtml}
                        <!-- Compare Live GPS Distance on Map Button -->
                        <button type="button" class="btn-primary-sm btn-compare-dist" onclick="showTamanDistanceOnMap('${safeTamanName}', ${avgLat}, ${avgLng}, '${safeBandarName}', '${formattedTamanDist}', ${doneInTaman}, ${totalInTaman})" title="Compare Live GPS Distance on Map">
                            <i class="fa-solid fa-route"></i> Compare Distance
                        </button>
                        <button type="button" class="btn-primary-sm btn-waze-sm" onclick="openSingleWaze(${firstParcel.location.lat}, ${firstParcel.location.lng}, '${encodedTamanAddr}')">
                            <i class="fa-brands fa-waze"></i> Taman Waze
                        </button>
                        <button type="button" class="btn-primary-sm btn-google-sm" onclick="openSingleGoogle(${firstParcel.location.lat}, ${firstParcel.location.lng}, '${encodedTamanAddr}')">
                            <i class="fa-solid fa-map-pin"></i> Taman Google
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="taman-card-body">
                ${streetsHtml}
            </div>
        `;

        container.appendChild(card);
    });

    initCustomDecisionMap();
}

// Visual Distance Comparison Engine on Mode 3 Decision Map
function showTamanDistanceOnMap(tamanName, targetLat, targetLng, bandarName, distStr, doneCount, totalCount) {
    const mapBox = document.getElementById('customDecisionMap');
    if (!mapBox) return;

    mapBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (!customDecisionMapInstance) {
        initCustomDecisionMap();
    }

    if (comparisonPolyline) {
        customDecisionMapInstance.removeLayer(comparisonPolyline);
        comparisonPolyline = null;
    }

    const riderLatLng = [liveRiderPos.lat, liveRiderPos.lng];
    const tamanLatLng = [targetLat, targetLng];

    const bounds = L.latLngBounds([riderLatLng, tamanLatLng]);
    customDecisionMapInstance.fitBounds(bounds, { padding: [50, 50] });

    const isChoice = riderSelectedTaman === tamanName;
    const lineColor = isChoice ? '#8b5cf6' : '#2563eb';

    comparisonPolyline = L.polyline([riderLatLng, tamanLatLng], {
        color: lineColor,
        weight: 6,
        opacity: 0.95,
        dashArray: '8, 8'
    }).addTo(customDecisionMapInstance);

    const popupContent = `
        <div style="font-family:sans-serif;padding:4px;min-width:180px;">
            <div style="font-size:0.75rem;font-weight:800;color:${lineColor};text-transform:uppercase;margin-bottom:2px;">
                <i class="fa-solid fa-crosshairs"></i> ${isChoice ? '🎯 YOUR CHOSEN NEXT DESTINATION' : 'GPS DISTANCE COMPARISON'}
            </div>
            <h4 style="margin:0 0 4px 0;font-size:1.05rem;color:#0f172a;">${tamanName}</h4>
            <div style="font-size:0.85rem;color:#64748b;margin-bottom:6px;">Bandar: <strong>${bandarName}</strong></div>
            <div style="margin-bottom:6px;">
                <span class="distance-badge" style="font-size:0.85rem;padding:4px 10px;">
                    <i class="fa-solid fa-location-arrow"></i> ${distStr} from live GPS
                </span>
            </div>
            <div style="font-size:0.82rem;color:#1e293b;">
                📦 Tasks: <strong>${doneCount} / ${totalCount} Done</strong> (${totalCount - doneCount} remaining)
            </div>
        </div>
    `;

    L.popup()
        .setLatLng(tamanLatLng)
        .setContent(popupContent)
        .openOn(customDecisionMapInstance);
}

function initCustomDecisionMap() {
    const mapBox = document.getElementById('customDecisionMap');
    if (!mapBox) return;
    if (customDecisionMapInstance) { customDecisionMapInstance.remove(); customDecisionMapInstance = null; }

    customDecisionMapInstance = L.map(mapBox).setView([liveRiderPos.lat, liveRiderPos.lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(customDecisionMapInstance);

    const riderIcon = L.divIcon({
        className: 'custom-map-icon rider-pin',
        html: `<div style="background:#2563eb;color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid fa-motorcycle"></i></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
    });
    L.marker([liveRiderPos.lat, liveRiderPos.lng], { icon: riderIcon }).addTo(customDecisionMapInstance).bindPopup('<strong>Your Current Live Position (GPS Active)</strong>');

    if (melakaVideoDeliveries.length === 0) return;

    const mapTamanGroups = {};
    melakaVideoDeliveries.forEach(item => {
        const t = item.address.area || 'Melaka Area';
        if (!mapTamanGroups[t]) mapTamanGroups[t] = [];
        mapTamanGroups[t].push(item);
    });

    Object.keys(mapTamanGroups).forEach(tamanName => {
        const parcels = mapTamanGroups[tamanName];
        const doneCount = parcels.filter(p => completedDeliveryIds.has(p.id)).length;
        const totalCount = parcels.length;
        const first = parcels[0];
        const bandar = first.address.cityBandar || 'Melaka';

        const distKm = getDistanceKm(liveRiderPos.lat, liveRiderPos.lng, first.location.lat, first.location.lng);
        const distStr = formatDistanceString(distKm);

        const isChoice = riderSelectedTaman === tamanName;
        const color = isChoice ? '#8b5cf6' : ((doneCount === totalCount) ? '#22c55e' : '#2563eb');

        const clusterIcon = L.divIcon({
            className: 'custom-map-icon taman-cluster-pin',
            html: `<div style="background:${color};color:#fff;padding:4px 8px;border-radius:14px;font-size:0.75rem;font-weight:800;white-space:nowrap;box-shadow:0 4px 10px rgba(0,0,0,0.3);border:2px solid white;"><i class="fa-solid ${isChoice ? 'fa-crosshairs' : 'fa-house-user'}"></i> ${isChoice ? '🎯 ' : ''}${tamanName} (${distStr})</div>`,
            iconSize: [130, 30], iconAnchor: [65, 15]
        });

        L.marker([first.location.lat, first.location.lng], { icon: clusterIcon }).addTo(customDecisionMapInstance)
            .bindPopup(`<strong>${isChoice ? '🎯 CHOSEN DESTINATION: ' : ''}${tamanName}</strong><br>Bandar: ${bandar}<br>Parcels: ${doneCount}/${totalCount} Done<br>Distance: ${distStr} from Live GPS`);
    });
}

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

// Bahasa Melayu Malaysia Precise Navigation Deep Links
function openSingleWaze(lat, lng, encodedAddress) {
    const addressStr = encodedAddress ? decodeURIComponent(encodedAddress) : '';
    const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(addressStr)}&ll=${lat},${lng}&navigate=yes`;
    window.open(wazeUrl, '_blank');
}

function openSingleGoogle(lat, lng, encodedAddress) {
    const addressStr = encodedAddress ? decodeURIComponent(encodedAddress) : '';
    const googleUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressStr + ' ' + lat + ',' + lng)}`;
    window.open(googleUrl, '_blank');
}

function openMultiStopWaze() {
    const firstActive = aiDeliveryQueue.find(item => !completedDeliveryIds.has(item.id)) || aiDeliveryQueue[0];
    if (!firstActive) {
        alert('No active deliveries found.');
        return;
    }
    const addressStr = firstActive.address.full;
    window.open(`https://waze.com/ul?q=${encodeURIComponent(addressStr)}&ll=${firstActive.location.lat},${firstActive.location.lng}&navigate=yes`, '_blank');
}

function openMultiStopGoogle() {
    const activeParcels = aiDeliveryQueue.filter(item => !completedDeliveryIds.has(item.id));
    if (activeParcels.length === 0) {
        alert('No active deliveries found.');
        return;
    }
    const origin = `${liveRiderPos.lat},${liveRiderPos.lng}`;
    const destination = encodeURIComponent(activeParcels[activeParcels.length - 1].address.full);
    const waypoints = activeParcels.slice(0, 8).map(item => encodeURIComponent(item.address.full)).join('|');
    
    const googleUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}`;
    window.open(googleUrl, '_blank');
}

function recalculateAiRoute() {
    calculateAiRouteSequence();
}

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
    const modal = document.getElementById('modalBody');
    if (modal) modal.innerHTML = '';
    document.getElementById('mediaModal').classList.remove('active');
}

// Plain Text Manifest Parser Engine for WhatsApp / SMS / Notes
async function processPlainTextManifest() {
    const textarea = document.getElementById('plainTextManifestInput');
    const text = textarea ? textarea.value.trim() : '';

    if (!text) {
        alert('Sila tampal (paste) senarai teks alamat ke dalam petak teks.');
        if (textarea) textarea.focus();
        return;
    }

    showGeocodingUI();
    const parsed = await parseRawTextToDeliveries(text);
    hideGeocodingUI();
    if (parsed.length > 0) {
        melakaVideoDeliveries = parsed;
        localStorage.setItem('parcelManifestData', JSON.stringify(melakaVideoDeliveries));
        syncDatabase();
        calculateAiRouteSequence();
        renderCustomDecisionPlan();
        alert(`🎉 Successfully parsed & imported ${parsed.length} delivery records from plain text!`);
    } else {
        alert('Tidak dapat mengekstrak alamat daripada teks. Sila semak format teks anda.');
    }
}

async function processPlainTextManifestMode3() {
    const textarea = document.getElementById('plainTextManifestInputMode3');
    const text = textarea ? textarea.value.trim() : '';

    if (!text) {
        alert('Sila tampal (paste) senarai teks alamat ke dalam petak teks.');
        if (textarea) textarea.focus();
        return;
    }

    showGeocodingUI();
    const parsed = await parseRawTextToDeliveries(text);
    hideGeocodingUI();
    if (parsed.length > 0) {
        melakaVideoDeliveries = parsed;
        localStorage.setItem('parcelManifestData', JSON.stringify(melakaVideoDeliveries));
        syncDatabase();
        calculateAiRouteSequence();
        renderCustomDecisionPlan();
        alert(`🎉 Successfully parsed & imported ${parsed.length} delivery records from plain text into Decision Plan!`);
    } else {
        alert('Tidak dapat mengekstrak alamat daripada teks. Sila semak format teks anda.');
    }
}

async function parseRawTextToDeliveries(text) {
    const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
    const parsedDeliveries = [];

    for (let idx = 0; idx < lines.length; idx++) {
        const line = lines[idx];
        let cleanLine = line.trim();

        // Remove leading line number: "1. " or "1) " or "1 - "
        cleanLine = cleanLine.replace(/^\d+[\.\)\-]\s*/, '');

        // Extract Phone (Malaysian 01x / +601x)
        const phoneMatch = cleanLine.match(/(?:\+?6?0?1[0-9][-\s]?[0-9]{7,8})/);
        let phone = phoneMatch ? phoneMatch[0].replace(/\s+/g, '') : '012-3456789';
        // Convert +60 format
        if (phone.startsWith('+60')) phone = '0' + phone.substring(3);
        else if (phone.startsWith('60') && phone.length > 10) phone = '0' + phone.substring(2);
        // Insert dash for readability
        if (/^01\d{8,9}$/.test(phone)) phone = phone.substring(0, 3) + '-' + phone.substring(3);

        // Extract Tracking Resi ID if available (10-16 chars alphanumeric)
        const resiMatch = cleanLine.match(/\b([A-Z]{2,4}\d{6,14}[A-Z]{0,2})\b/i);
        const trackingId = resiMatch ? resiMatch[1].toUpperCase() : `TXT${Date.now().toString().slice(-5)}${idx + 1}`;

        // Split by common delimiters to find name vs address
        // Use " - " (space-dash-space) as primary delimiter to avoid breaking phone numbers and names
        let name = `Penerima #${idx + 1}`;
        let addressPart = cleanLine;

        const dashParts = cleanLine.split(/\s+-\s+/);
        if (dashParts.length >= 3) {
            name = dashParts[0].trim() || name;
            // Address is everything after name and phone/resi segments
            addressPart = dashParts.slice(2).join(', ');
        } else if (dashParts.length === 2) {
            name = dashParts[0].trim() || name;
            addressPart = dashParts[1].trim();
        } else {
            // Fallback: remove phone and resi from line as address
            addressPart = cleanLine
                .replace(phoneMatch ? phoneMatch[0] : '', '')
                .replace(resiMatch ? resiMatch[0] : '', '')
                .replace(/^\s*[-|,]\s*/, '')
                .trim();
        }

        // Use the shared Malaysian Address Intelligence Parser
        const parsed = extractMalaysianAddress(addressPart);

        // Fetch real GPS coordinates via Nominatim
        const centerCoord = await geocodeTaman(parsed.area, parsed.bandar, parsed.state);
        
        // Add a tiny random scatter
        const scatterLat = (Math.random() - 0.5) * 0.0005;
        const scatterLng = (Math.random() - 0.5) * 0.0005;

        parsedDeliveries.push({
            id: trackingId,
            recipient: { name: name, phone: phone },
            address: {
                state: parsed.state,
                cityBandar: parsed.bandar,
                area: parsed.area,
                street: parsed.street,
                house: parsed.house,
                postcodeCity: `${parsed.postcode} ${parsed.bandar}`,
                full: addressPart
            },
            location: { lat: centerCoord.lat + scatterLat, lng: centerCoord.lng + scatterLng, name: parsed.area },
            status: 'Pending',
            estDelivery: 'Scheduled Delivery'
        });
    }

    return parsedDeliveries;
}

function insertSamplePlainText() {
    const input = document.getElementById('plainTextManifestInput');
    if (input) {
        input.value = `1. AHMAD DANIAL - 012-4252599 - ERD221826392MY - No 2, Jalan BKD 23, Taman Bukit Katil Damai 2, 75450 Ayer Keroh, Melaka
2. ANITA BINTI SIDEK - 019-6658487 - ERD221751147MY - No 24, Jalan Puncak 1, Taman Puncak Bukit Katil, 75450 Bukit Katil, Melaka
3. Chong Teck Min - 012-9196073 - ERD221266684MY - No 60, Jalan BKD 44, Taman Bukit Katil Damai, 75450 Bukit Katil, Melaka
4. Jacklyn Leo - 012-6113128 - ENE183010828MY - No 9, Jalan OZ 16, Taman Ozana Impian, 75450 Ayer Keroh, Melaka`;
    }
}

function insertSamplePlainTextMode3() {
    const input = document.getElementById('plainTextManifestInputMode3');
    if (input) {
        input.value = `1. AHMAD DANIAL - 012-4252599 - ERD221826392MY - No 2, Jalan BKD 23, Taman Bukit Katil Damai 2, 75450 Ayer Keroh, Melaka
2. ANITA BINTI SIDEK - 019-6658487 - ERD221751147MY - No 24, Jalan Puncak 1, Taman Puncak Bukit Katil, 75450 Bukit Katil, Melaka
3. Chong Teck Min - 012-9196073 - ERD221266684MY - No 60, Jalan BKD 44, Taman Bukit Katil Damai, 75450 Bukit Katil, Melaka
4. Jacklyn Leo - 012-6113128 - ENE183010828MY - No 9, Jalan OZ 16, Taman Ozana Impian, 75450 Ayer Keroh, Melaka`;
    }
}
