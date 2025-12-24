# Stock Checker App

This app is designed to check Krikzz's GBA Everdrive Pro product page for updates on availability.

Project layout:

```
gba-stock-monitor/
├── api/
│   └── check-stock.js        # Vercel serverless function
├── lib/
│   └── scraper.js             # Scraping logic
│   └── email.js               # Email notification logic
│   └── storage.js             # State management
├── vercel.json                # Cron configuration
├── package.json
└── .env.local                 # API keys, email credentials
```
