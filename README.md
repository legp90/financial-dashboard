# FinTrack Live - Real-Time Financial Dashboard

FinTrack Live is a high-performance, fault-tolerant financial analytics dashboard built to monitor cryptocurrency market trends in real-time. This application demonstrates advanced frontend architecture patterns, strict asynchronous state control, and resilient data layers.

## 🚀 Live Demo

Explore the production-ready financial dashboard live here:
👉 **[FinTrack Live Deployment](https://financial-dashboard-topaz-eta.vercel.app/)**

## 🛠️ Tech Stack & Architecture

- **Core:** React 18 + TypeScript (Strict Mode)
- **Build Tool:** Vite (Optimized bundling with `verbatimModuleSyntax`)
- **Styling:** Tailwind CSS (Modern CSS-in-JS native compilation plugin)
- **Data Visualization:** Recharts (SVG-based reactive chart canvas)
- **Icons:** Lucide React

### Architectural Highlights:
- **Separation of Concerns (SoC):** Fully decoupled UI view layer from business logic. Data processing and HTTP communication live entirely inside isolated services and type definitions.
- **Custom React Hooks:** Encapsulated state machines (`useCryptoData`, `useCoinHistory`) managing side effects and loading/error/success transitions natively.
- **Strict Typing:** 0% `any` usage. Leveraged modern TypeScript module semantics for lightning-fast bundling optimization.

## 🧠 Advanced Engineering & Problem Solving

### The Challenge: Public API Rate Limits
During production testing, the public CoinGecko API strictly throttles clients (Rate Limiting) when successive requests are fired, leading to immediate HTTP 429 connection drops that could ruin a recruiter's or user's experience.

### The Senior Solution: Fault-Tolerant Fallback Architecture
I implemented a robust **Graceful Degradation** mechanism inside the service layer (`src/services/api.ts`). 
- The system intercepts HTTP errors and network connection exceptions inside a strict `try/catch` block.
- Instead of crashing the UI or showing a dead end, the service logs a non-blocking `console.warn` and smoothly switches to high-quality internal **Analytical Mock Data**.
- This guarantees **100% application uptime and an uninterrupted user experience**, demonstrating production-ready engineering.

## 🔧 Installation and Local Setup

Follow these steps to run the application locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/legp90/financial-dashboard.git
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```