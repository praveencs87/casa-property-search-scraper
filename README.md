# Casa Property Search Scraper

**Scrape Italian real estate listings, property prices, surface areas, and agency details from Casa.it.**

The Casa Property Search Scraper is built for real estate investors, Italian PropTech platforms, and market analysts who need to systematically extract structural property data from one of Italy's premier real estate portals.

## What can this Crawler do?

- ✅ **Extract Properties** - Title, location, and direct listing URL.
- ✅ **Financial Data** - Extract property pricing for sale or rent.
- ✅ **Structural Details** - Parse features to extract surface area (mq/m²), room count, and bathroom count.
- ✅ **Agency Discovery** - Identify the listing agency to build B2B real estate pipelines.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape Casa.it?

Casa.it hosts millions of active residential and commercial property listings across Italy. Scraping it helps you:

- 🎯 **PropTech Analytics** - Feed localized Italian property data into your automated valuation models (AVMs) or market research dashboards.
- 📊 **Real Estate Investment** - Discover underpriced properties or monitor rental yields in target cities (e.g., Milan, Rome).
- 📍 **B2B Sourcing** - Aggregate contact points for real estate agencies handling high-volume portfolios.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to the listing | "https://www.casa.it/immobili/..." |
| **title** | Property headline | "Trilocale in vendita a Milano" |
| **price** | Asking price | "€ 350.000" |
| **location** | City/Neighborhood | "Milano (MI) - Navigli" |
| **surfaceArea**| Size in mq (m²) | "90" |
| **rooms** | Number of rooms | "3" |
| **bathrooms** | Number of bathrooms| "1" |
| **agency** | Listing agency | "Tecnocasa Milano Navigli" |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide Casa.it search URLs (e.g. `https://www.casa.it/vendita/residenziale/milano/`).
3. **Configure options** - Set the maximum number of properties to extract.
4. **Proxy Settings** - **CRITICAL:** Apify Datacenter proxies (IT Region) are strongly recommended to bypass strict regional geo-blocking.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$2.00 per 1,000 properties** extracted.

## Is it legal?

Yes, scraping publicly available real estate listings is generally legal for public data. Ensure you respect rate limits and terms of service. 

---

**License**: Apache-2.0 | **Version**: 1.0
