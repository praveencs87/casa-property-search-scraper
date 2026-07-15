export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    title: string;
    price: string;
    location: string;
    rooms: string;
    bathrooms: string;
    surfaceArea: string; // mq
    agency: string;
    description: string;
    scrapedAt: string;
}

export const SELECTORS = {
    LISTING_LINK: 'article.srp-card a[href^="/immobili/"], .property-card a[href^="/immobili/"]',
    DETAIL_TITLE: 'h1.property-title, h1[data-test="property-title"]',
    DETAIL_PRICE: '.property-price, [data-test="property-price"]',
    DETAIL_LOCATION: '.property-location, [data-test="property-location"]',
    DETAIL_FEATURES: '.property-features, .features-list', // Usually contains rooms, baths, mq
    DETAIL_AGENCY: '.agency-name, [data-test="agency-name"]',
    DETAIL_DESC: '.property-description, [data-test="property-description"]',
    PAGINATION_NEXT: 'a.pagination-next, [data-test="pagination-next"]'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
