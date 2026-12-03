<div align="center">

# 🌾 Rythu Sethu — రైతు సేతు — ریتھو سیتھو
### **Government of Andhra Pradesh • Department of Agriculture & Cooperation**
**Smart Visual & Conversational Agricultural Portal for Andhra Pradesh Farmers**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)](https://vitejs.dev)
[![Gemini AI](https://img.shields.io/badge/Gemini-2.5-orange?logo=google)](https://ai.google.dev)
[![Languages](https://img.shields.io/badge/Languages-Telugu%20%7C%20English%20%7C%20Urdu-brightgreen)](#-multilingual-support)

</div>

---

## 🏛️ About Rythu Sethu (AP Government Edition)

**Rythu Sethu** ("రైతు సేతు" / "Farmer's Bridge") is an integrated, single-window digital advisor platform developed for the **Government of Andhra Pradesh**. It directly connects farmers across all 26 districts of Andhra Pradesh with verified state schemes, **Acharya N.G. Ranga Agricultural University (ANGRAU)** agronomic recommendations, **Rythu Bharosa Kendralu (RBKs)**, Krishi Vigyan Kendras (KVKs), and real-time Agricultural Market Committee (AMC) spot prices.

Built for low-cost mobile smartphones under bright sunlight, the UI features high-contrast rendering, tactile touch targets (>= 44px), voice synthesis ("Speakout"), and visual image leaf diagnostics.

---

## 📦 Application Structure: Ordered Modules

The platform is structured into **8 sequential modules** accessible via the top navigation bar:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      RYTHU SETHU — AP GOVT PORTAL                      │
├────────┬────────┬────────┬────────┬────────┬────────┬────────┬────────┤
│ Mod 1  │ Mod 2  │ Mod 3  │ Mod 4  │ Mod 5  │ Mod 6  │ Mod 7  │ Mod 8  │
│  AI    │ Scheme │ RBK &  │  Soil  │  NPK   │ Mandi  │ Agro-  │ State  │
│ Doctor │  Quiz  │  KVK   │ Health │  Calc  │ Rates  │ Weather│  G.O.s │
└────────┴────────┴────────┴────────┴────────┴────────┴────────┴────────┘
```

### 🔹 Module 1: AI Agri-Advisor & Crop Doctor (`src/modules/module-1-ai-advisor/Chatbot.tsx`)
- Powered by **Google Gemini 2.5 Flash** with AP-specific agronomy context.
- **Visual Leaf Disease Diagnosis**: Farmers can upload or capture photos of infected crop leaves (Paddy yellowing, Chilli leaf curl, Cotton boll rot) for instant symptom identification and remedial spray advice.
- **Speakout Audio Output**: Speech synthesis in Telugu (`te-IN`), Urdu (`ur-IN`), and Indian English (`en-IN`) with browser lock guard.
- Pre-loaded with AP seasonal advisories: *Sarva* (Kharif), *Dalva* (Rabi), and *Karu* (Summer).

### 🔹 Module 2: AP Scheme Eligibility Checker (`src/modules/module-2-scheme-quiz/SchemeQuiz.tsx`)
- 5-question interactive questionnaire evaluating landholding and tenant card status.
- Evaluates eligibility for flagship Andhra Pradesh Government welfare programs:
  1. **Annadata Sukhibhava / Rythu Bharosa** (₹20,000 annual direct input assistance).
  2. **Dr. YSR Free Crop Insurance** (100% state-paid premium via e-Crop / e-Panta booking).
  3. **Sunna Vaddi Panta Runalu** (100% zero-interest crop loans up to ₹1,00,000 upon timely repayment).
  4. **AP-MIP (AP Micro Irrigation Project)** (90% subsidy for drip/sprinklers for SC/ST/Small/Marginal farmers).
  5. **Farm Mechanization & APCNF (Natural Farming)** subsidies.

### 🔹 Module 3: Village RBK & KVK Center Locator (`src/modules/module-3-center-finder/CenterFinder.tsx`)
- Searchable directory of **10,778 Village Rythu Bharosa Kendralu (RBKs)** and regional **Krishi Vigyan Kendras (KVKs)** across all 26 AP districts.
- Filterable by district (Guntur, Kurnool, Krishna, West Godavari, Chittoor, etc.) and facility type.
- One-touch phone dialing to Village Agriculture Assistants (VAAs) and Village Horticulture Assistants (VHAs).
- GPS geolocation to compute nearest centers with interactive coordinates.

### 🔹 Module 4: Soil Health Card AI Analysis (`src/modules/module-4-soil-health/SoilHealthCard.tsx`)
- Analyzes soil parameters based on ANGRAU soil testing benchmarks:
  - Soil Reaction: pH (alkaline, neutral, acidic), Electrical Conductivity (EC).
  - Primary Nutrients: Available Nitrogen (N), Phosphorus (P₂O₅), and Potassium (K₂O).
  - Secondary & Micronutrients: Zinc (Zn), Iron (Fe), Organic Carbon (OC %).
- Generates corrective soil reclamation recommendations (Gypsum for alkali soils, Lime for acidic soils, and organic green manuring with Dhaincha/Sunnhemp).

### 🔹 Module 5: ANGRAU NPK Fertilizer Calculator (`src/modules/module-5-npk-calculator/NpkCalculator.tsx`)
- Agronomic fertilizer dosage calculator based on **ANGRAU (Acharya N.G. Ranga Agricultural University)** standards.
- Supports AP key crops: **Paddy (వరి)**, **Cotton (ప్రత్తి)**, **Chilli (మిరప)**, and **Maize (మొక్కజొన్న)**.
- Computes exact bag requirements for:
  - Urea (45 kg bags)
  - DAP (50 kg bags)
  - MOP / Potash (50 kg bags)
- Generates 3-stage split application schedules (Basal Dose, 1st Top Dressing at tillering, 2nd Top Dressing at panicle initiation/boll development).
- Applies seasonal adjustments (e.g., 5% nitrogen rebate for Rabi season conditions).

### 🔹 Module 6: AP Mandi Market Tracker & Helplines (`src/modules/module-6-mandi-market/MandiTracker.tsx`)
- Tracks spot prices vs. Central Government Minimum Support Prices (MSP) across major Andhra Pradesh Agricultural Market Committees (AMCs):
  - Guntur Chilli Yard (Asia's largest chilli market)
  - Kurnool AMC (Cotton & Pulses)
  - Madanapalle AMC (Tomato & Vegetables)
  - Duggirala AMC (Turmeric)
  - Tadepalligudem AMC (Paddy & Oilseeds)
- Direct 24x7 toll-free helpline contacts:
  - **1800-425-1969**: ANGRAU Kisan Call Center
  - **1800-425-0302**: Free Crop Insurance & e-Panta Grievance Desk
  - **1912**: AP Centralized Power Grievance Desk for Free 9-Hour Farm Electricity

### 🔹 Module 7: Agro-Weather Outlook & Advisory (`src/modules/module-7-weather-advisory/WeatherAdvisory.tsx`)
- District-level microclimate simulation across 26 AP districts.
- Deterministic rainfall probability, temperature range, and wind speed.
- ANGRAU crop spray advisory (safe spraying conditions vs. high drift/washout alerts).
- 3-day regional outlook with localized days in Telugu, Urdu, and English.

### 🔹 Module 8: Government Orders (G.O.) Policy Library (`src/modules/module-8-knowledge-base/KnowledgeBase.tsx`)
- Retrieval-Augmented Generation (RAG) policy circular repository.
- Stores Andhra Pradesh Government Orders (G.O.s) from the Agriculture & Cooperation Department.
- Allows field officers to load new circulars dynamically; the Gemini AI model automatically cites policies in farmer answers.

---

## 🌐 Multilingual Accessibility

Full localized support across all 3 official state regional communication languages:

| Language | Script | Code | Design & Typography Rules |
|---|---|---|---|
| **Telugu** | తెలుగు | `te` | `leading-[1.95] tracking-[0.035em]` to prevent conjunct stacking overlap |
| **English** | Latin | `en` | Clean geometric sans-serif with accessible high-contrast ratio |
| **Urdu** | اردو | `ur` | `leading-[1.95] tracking-[0.04em]` for Nastaliq glyph clarity |

---

## 📂 Project Directory Structure (Modular Architecture)

The codebase is organized into **clean, decoupled modules** in `src/modules/`:

```
cropshield_ai/
├── render.yaml                  # Render.com Blueprint configuration
├── server.ts                    # Backend Express API server & Gemini RAG proxy (dynamic PORT)
├── index.html                   # HTML entry point with regional font imports
├── package.json                 # Dependencies and build scripts
├── tsconfig.json                # TypeScript strict configuration
├── vite.config.ts               # Vite bundler configuration
├── vitest.config.ts             # Vitest test suite configuration
├── AGENTS.md                    # AI agent guidelines & accessibility constraints
├── README.md                    # This documentation file
├── src/
│   ├── App.tsx                  # Clean single-window farmer portal layout
│   ├── main.tsx                 # React DOM root mounting
│   ├── index.css                # Tailwind CSS v4 custom styling & font rules
│   ├── types.ts                 # Shared TypeScript interfaces
│   ├── modules/                 # Modular project structure
│   │   ├── module-1-ai-advisor/        # Module 1: AI Chatbot & Leaf Doctor
│   │   ├── module-2-scheme-quiz/       # Module 2: AP Scheme Eligibility Checker
│   │   ├── module-3-center-finder/     # Module 3: Village RBK & KVK Locator
│   │   ├── module-4-soil-health/       # Module 4: Soil Health Card AI Analysis
│   │   ├── module-5-npk-calculator/    # Module 5: ANGRAU NPK Fertilizer Calculator
│   │   ├── module-6-mandi-market/      # Module 6: Mandi Spot Prices & Helplines
│   │   ├── module-7-weather-advisory/  # Module 7: Agro-Weather Outlook & Alerts
│   │   ├── module-8-knowledge-base/    # Module 8: State G.O. Circular Library (RAG)
│   │   └── index.ts                    # Consolidated module exports
│   ├── components/              # Backwards-compatible utility wrappers
│   ├── data/
│   │   ├── staticData.ts        # 26 AP districts, RBKs, KVKs, and AP schemes
│   │   └── translations.ts      # Multilingual dictionaries (en, te, ur)
│   └── utils/
│       ├── agriHelpers.ts       # ANGRAU NPK formulas & Weather engine
│       └── agriHelpers.test.ts  # Vitest unit test suite
```

---

## ☁️ Deploying to Render (Step-by-Step)

The project includes built-in Render support with dynamic `process.env.PORT` binding and production static serving.

### Option 1: Blueprint Deployment via `render.yaml` (Recommended)
1. Push your repository to **GitHub** or **GitLab**.
2. Go to your [Render Dashboard](https://dashboard.render.com/) and click **New +** > **Blueprint**.
3. Connect your repository. Render will automatically detect [`render.yaml`](render.yaml).
4. Add the secret environment variable:
   - `GEMINI_API_KEY`: Your Google Gemini API key.
5. Click **Apply**. Render will automatically build and deploy your app!

### Option 2: Manual Web Service Creation
1. In [Render Dashboard](https://dashboard.render.com/), click **New +** > **Web Service**.
2. Connect your GitHub repository.
3. Configure the settings:
   - **Name**: `rythu-sethu-ap`
   - **Runtime**: `Node`
   - **Branch**: `master` (or `main`)
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
4. Under **Environment Variables**, add:
   - `NODE_ENV`: `production`
   - `GEMINI_API_KEY`: `your-gemini-api-key-here`
5. Click **Deploy Web Service**.

Once deployed, your service will be live at `https://<your-service-name>.onrender.com`.

---

## 🚀 Local Getting Started

### Prerequisites
- **Node.js** v20+ or v24+
- A valid **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### Setup & Run

1. **Clone and Install**:
   ```bash
   git clone https://github.com/ADEM-SUJITHA/CropShield-AI.git
   cd CropShield-AI
   npm install
   ```

2. **Environment Setup**:
   Create a `.env` file in the project root:
   ```env
   GEMINI_API_KEY="your-gemini-api-key-here"
   PORT=3000
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Run Unit Tests**:
   ```bash
   npm test
   ```

5. **Typecheck & Production Build**:
   ```bash
   npm run lint   # Verifies TypeScript without emit
   npm run build  # Builds client assets + server.cjs bundle
   npm start      # Starts production server on port 3000
   ```

---

## 🛡️ Security & Integrity

- **Server-Side API Proxying**: The `GEMINI_API_KEY` is strictly held on the Node.js backend (`server.ts`) and never exposed to the client bundle.
- **Rate-Limiting & Guardrails**: Farmer inputs are parsed and checked against ANGRAU dosage boundaries before displaying chemical fertilizer recommendations.
- **Offline Reliability**: NPK dosage calculations and weather microclimate estimates function reliably even when cloud connectivity fluctuates.

---

## 👥 Team Members

- **M. Durga Sai Kumar**
- **J. V. Dinesh**
- **A. Sujitha**

---

<div align="center">
<b>Rythu Sethu — ఆంధ్రప్రదేశ్ రైతాంగానికి నమ్మకమైన డిజిటల్ వారధి</b>
</div>
