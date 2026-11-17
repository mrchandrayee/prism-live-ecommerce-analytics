# PRISM — Live E-commerce Analytics Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/prism-live-ecommerce-analytics/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable HTML/CSS/JavaScript recreation of the uploaded **15.23-second** video (720 × 1280, 30 fps).

## Run locally
1. Extract `prism-live-ecommerce-analytics.zip`.
2. Open `index.html` in a modern browser.
3. No npm install, build step, server, API key or backend is required.

Optional:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Source-derived product and layout

The video title reads **“Live e-commerce analytics dashboard”**. The app itself is branded **PRISM**, with workspace **Orbit Supply Co.** and environment **PRODUCTION**.

The dashboard is a dense, responsive monitoring view. It appears first in a dark navy theme and later switches to a light theme. The visible time-range controls are Live, 24H, 7D and 30D.

### Main panels visible in the recording
1. **Revenue** — large live revenue number, change vs prior period, teal revenue bars, pink forecast-pace line, time labels and a hover-style tooltip.
2. **Traffic sources** — sessions by channel donut chart and Organic, Paid ads, Social, Referral and Email legend.
3. **Revenue by region** — donut chart and NA, EU, APAC, LATAM and MEA breakdown.
4. **Campaign ROAS** — horizontal bars for Creator collab, Cart retarget, Autumn drop, Brand search, Lookalike 2% and Loyalty push, with a 3.0× target marker.
5. **Key metrics** — Orders, Conversion and Avg order value, each with a small trend sparkline.
6. **Platform health** — Nominal status, CPU load gauge, p95 latency, error rate and 30-day uptime.
7. **Quarterly revenue** — six quarterly bars.
8. **Signups & activations** — activation rate, signups and paired bars.
9. **Active customers** — month-end customer totals for the last six months.
10. **Checkout latency** — three region/pod latency traces and an SLO marker.
11. **Feed** — latest order, stream state and controls for Pause, Refresh, Light/Dark, Full screen, Export and Shortcuts.

### Readable values transcribed from visible frames
At an early Live view:
- Revenue around **$32,859** (the number changes between frames).
- Traffic sessions around **10.4K**.
- Revenue by region around **$32.7K**.
- Orders around **389**.
- Conversion around **3.72%**.
- Average order value around **$84.41**.
- Campaign ROAS values visible around **6.0×, 5.9×, 5.2×, 4.3×, 3.0× and 2.2×**.
- Platform health shows Nominal, CPU load around 59%, p95 latency around 148 ms, error rate around 0.15%, and uptime around 99.98%.

At the later 7-day view, the video visibly shows revenue around **$3.18M**, sessions around **1.26M**, orders around **37.7K**, conversion around **2.99%**, and average order value around **$84.33**. These are time-varying on-screen sample values, not verified business records.

## Interactions implemented
- Live / 24H / 7D / 30D range selection.
- Live-simulation updates to revenue, order count, sessions, CPU, latency and latest-order feed.
- Pause and resume the simulated live feed.
- Refresh dashboard.
- Light and dark theme toggle.
- Fullscreen mode.
- Export current headline metrics to CSV.
- Keyboard shortcuts dialog.
- Keyboard shortcuts: Space (pause), R (refresh), L (theme), F (fullscreen), 1–4 (time ranges), Esc (close modal).
- Responsive dashboard layout for smaller screens.

## Files
- `index.html` — dashboard markup and all panel containers.
- `styles.css` — dark/light themes, responsive grid, charts, cards and controls.
- `app.js` — chart rendering, sample data, simulated live updates and interactions.
- `README.md` — source observations and run guide.

## Extraction accuracy and limitations
The recording shows the running dashboard, not an editor with the original source files. Therefore this project is a faithful frontend reconstruction of the visible layout, labels, chart types and controls; it is not an exact extraction of the original source code.

Values are representative demo data based on readable video frames. The live feed is simulated in the browser. No store platform, payment provider, analytics service, database, monitoring cluster or production API is connected. The “PRODUCTION” label and workspace name are reproduced from the video UI only.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
