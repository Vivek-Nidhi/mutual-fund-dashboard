# Mutual Fund Analytics Dashboard

A premium, production-quality frontend-only mutual fund screener, comparison matrix, portfolio simulator, and advice wizard built with **React.js**, **Chart.js**, and vanilla **CSS**. 

This application is designed to mimic premium fintech investment platforms and runs completely out-of-the-box on your local machine using the standard `file://` protocol (by simply double-clicking `index.html`).

---

## 🚀 Key Features

1. **Dashboard Home**: High-level market overview including aggregated asset holdings (AUM), average expense ratios, top performers, category returns, and sector allocations.
2. **Fund Explorer (Screener)**: A granular screener where you can filter 20+ realistic mutual funds across 8 categories, filter by risk level, ratings, standard deviations, and sort based on returns, expense ratios, or AUM size.
3. **Fund Details Sheet**: Complete metadata for individual funds, including:
   - **Historical Timeline**: Alpha, beta, and outperformance trackers against benchmarks.
   - **Top 10 Holdings**: Asset details and market capitalization sizes.
   - **Risk Gauge Panel**: Volatility ratios, Sharpe/Sortino indicators, and standard deviations.
   - **Interactive Calculators**: Real-time SIP and Lump Sum growth projectors with line charts.
4. **Comparison Matrix**: Add up to 4 funds to view side-by-side matrices. The grid automatically highlights winning metrics (e.g. lowest expense, highest Sharpe ratio) and calculates holding overlaps.
5. **Smart Investment Advisor**: A 4-step survey questionnaire covering goals, risk thresholds, and investment horizons to recommend tailored fund configurations.
6. **Portfolio Simulator**: Mix and match funds, allocate percentage weights, and calculate your virtual portfolio's expected CAGR, aggregate expense, and diversification score.
7. **Watchlist & Search Features**: Dynamic search suggestions, global keyboard shortcuts (press `/` to search), light/dark mode transitions, and local storage watchlist persistence.

---

## 📁 Project Architecture & Files

The project has been structured into three files:
- **`index.html`**: Contains the main page layout, React libraries loaded via CDN, Chart.js dependencies, and the entire inline Babel React application (consisting of the icons pack, canvas wrappers, individual screen views, and entry mount controllers).
- **`style.css`**: The custom-crafted stylesheet. Defines layouts, responsive alignments, scrollbars, print formats, and themes. Redefined using flexible `minmax(0, ...)` column structures to guarantee smooth chart transitions.
- **`data.js`**: Stores the static database of 20+ mutual funds, returns schedules, asset lists, and historical parameters.

---

## 🛠️ The Architecture Journey: CORS & `file://`

To ensure a clean separation of concerns, we initially modularized the React code into separate JavaScript scripts (`components.js`, `app.js`, etc.) loaded dynamically. 

However, modern browsers block loading external JSX scripts over Babel Standalone via the `file://` protocol due to **CORS (Cross-Origin Resource Sharing)** restrictions. 

To overcome this constraint without requiring a local web server (allowing you to open the dashboard on any computer by just double-clicking `index.html`):
1. We merged the **React components and mounting logic back inline** inside `index.html` under a `<script type="text/babel">` tag. Since the script is inline, the browser doesn't execute any AJAX fetch requests and bypasses CORS.
2. We kept **`style.css`** and the static database **`data.js`** as separate files, because standard CSS links and regular non-module scripts are not blocked by the `file://` protocol.

---

## 💻 How to Run

Simply locate the project folder on your computer and **double-click `index.html`** to open the dashboard directly in your default browser. No web servers, Node.js installations, or compiling commands are required!
