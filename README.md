# 🛡️ ET-SENTINEL: Autonomous Portfolio Guardian

**ET-SENTINEL** is a high-performance AI agent prototype developed for the **Economic Times Hackathon 2026**. It serves as an autonomous financial sentinel that monitors real-time market news from **economictimes.com**, detects impacts on a user's portfolio, and provides actionable tax-loss harvesting and defensive rebalancing recommendations.

---

## 🚀 Key Features

### 1. **Autonomous Market Scout**
Sentinel continuously scans the **Economic Times Live Feed** for high-impact macro-shocks (geopolitical tension, FII outflows, sector-specific sell-offs).

### 2. **Multi-Broker Integration Suite**
A premium onboarding experience that simulates secure syncing with major Indian brokers like **Zerodha Kite**, **Upstox**, **Groww**, and **Angel One**. Supports manual **CAS/CSV statement uploads**.

### 3. **Tax Alpha & Loss Harvesting (The "Wizard")**
When a portfolio dip is detected, Sentinel calculates real-time **Tax-Loss Harvesting** opportunities to offset capital gains, potentially saving users thousands in STCG tax.

### 4. **Defensive Rotation Engine**
Doesn't just warn—it suggests where to move the capital. Sentinel recommends defensive rotations (e.g., from PSU Banks to Pharma) based on historical market correlations.

### 5. **Agent Audit Journal**
A fully transparent **Audit Trail** that logs every decision trace. Users can see the exact logic path from "News Detected" to "Recommendation Provided," solving the AI "Black Box" problem.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Space Grotesk / Inter (via Google Fonts)

---

## 📂 Project Structure

```text
ET-SENTINEL/
├── src/
│   ├── app/
│   │   ├── audit/         # Decision Trace Log system
│   │   ├── layout.tsx     # Global styling and configuration
│   │   └── page.tsx       # Main Sentinel Dashboard & AI Logic
│   └── components/        # Shared UI components
├── public/                # Assets and images
└── tailwind.config.ts     # Premium Design System tokens
```

---

## ⚡ Getting Started

### 1. **Clone the Repository**
```bash
git clone https://github.com/Shivampatel0197/ET_GEN_AI.git
cd ET_GEN_AI
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Run Development Server**
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

---

## 🧠 The "Sentinel" Workflow

1.  **CONNECT**: Securely sync your holdings via the Broker Modal.
2.  **SCOUT**: The system pulses with live ET Market signals.
3.  **HUNT**: If a news item correlates with your ticker, an alert is triggered.
4.  **HARVEST**: The "Wizard" calculates tax savings and defensive plays.
5.  **AUDIT**: Review the logs to confirm the agent's logic.

---

## 🏆 Hackathon Context
This project was built as an original submission for the **Economic Times AI Agent Hackathon**. It focuses on **Visual Excellence**, **User Trust** (through transparency), and **Actionable Financial Utility**.

---

## ⚖️ License
[MIT](LICENSE) // Developed by Shivam Patel
