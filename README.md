# Google Pay PG Rent Tracker & Generative UI Spectrum

A pixel-perfect, interactive clone of **Google Pay** featuring an innovative **Generative UI PG Rent Tracker** with a smooth **1.0 to 10.0 Visual Metaphor Spectrum Slider**, built in adherence to the official Google Pay design guidelines.

---

## 🌟 Key Features

### 1. 🏠 Generative UI PG Rent Orbit Tracker (1.0 – 10.0 Spectrum)
Accessible directly from **Transaction History** via the **Gen AI Initiator Card**:
- **Continuous Metaphor Spectrum Slider (1.0 to 10.0)**: Smooth fractional blending across 10 distinct physical/visual metaphors:
  - **1.0 The Switches**: Modular electrical switches with glowing toggles and sparks.
  - **2.0 The Windows**: Isometric building facade with warm interior light illumination.
  - **3.0 The Doors**: PG hostel doors (Room 101, 102, 201, 202, 205, 304) with dynamic brass handles and room tags.
  - **4.0 The Keys**: Vintage brass key rack with hanging keys, tags, and key hooks.
  - **5.0 The Movie Tickets**: Golden perforated cinema tickets with official stamps.
  - **6.0 The Clothesline**: Hanging laundry on clotheslines with wooden clothespins.
  - **7.0 The Spices**: Traditional kitchen spice jars (turmeric, chili, cardamom) with brass lids.
  - **8.0 The Beer Fridge**: Chilled craft soda / beer bottles with bubbling frost.
  - **9.0 The Diwali Lanterns**: Glowing traditional *Kandils* (Diwali paper lanterns) with festive tassels.
  - **10.0 The Celestial Orbit**: Concentric orbital planetarium with glowing core, paid terminal ring, and orbital tracks.
- **Dynamic Member Settlement**:
  - Top **Paid Members Tray** dynamically auto-scales (4, 5, or 6 members) across all 10 metaphors when tenants are marked as paid.
  - Lower floor dynamically isolates remaining pending tenants (Tanvi, Kabir) with urgency indicators ("Overdue", "Due Soon").
  - Tenant inspection modal with **WhatsApp / UPI Nudge** and **Mark as Paid** celebration action with confetti!
  - 100% settlement celebration banner when all tenants pay.

---

### 2. 📱 Google Pay Home Screen & Dashboard
- **Top App Bar**: Official Google Pay multi-color logo mark, user profile avatar, and "Pay friends and merchants" search.
- **8 Primary Action Grid**:
  - 📷 **Scan any QR code** (interactive viewfinder with laser animation)
  - 👥 **Pay contacts**
  - 📱 **Pay phone number**
  - 🏦 **Bank transfer**
  - 🆔 **Pay UPI ID or number**
  - 🔄 **Self transfer**
  - 📄 **Pay bills**
  - ⚡ **Mobile recharge**
- **People & Businesses**: Recent contacts (Priya Patel, Rahul Sharma, Neha Singh) and partner merchants (Swiggy, Zomato, Uber, Starbucks).
- **Offers & Rewards**: Interactive scratch card reveal with confetti.
- **Manage Your Money**: Check Bank Balance (4-digit PIN dialog) and free CIBIL score gauge (785).

---

### 3. 📜 Interleaved 3-Month Transaction History
- Realistic ledger across **November 2026, October 2026, and September 2026**.
- PG rent credits naturally mixed with everyday transactions (Starbucks, Zomato, Swiggy, Uber, Blinkit, utilities).
- Category filtering (`All`, `Paid`, `Received`, `PG Rent`, `Gen AI`).
- Detailed transaction receipt sheets with 1-click UPI ID copying and "Pay again" action.

---

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/ausekararyan/Gpay-Rent-Tracker.git
cd Gpay-Rent-Tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3002` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3** with custom SVG filter pipelines
- **Lucide React Icons**
- **Canvas Confetti** for payment celebrations
