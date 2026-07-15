import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting property data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const title = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const price = await page.locator(SELECTORS.DETAIL_PRICE).first().textContent().catch(() => '') || '';
    const location = await page.locator(SELECTORS.DETAIL_LOCATION).first().textContent().catch(() => '') || '';
    const agency = await page.locator(SELECTORS.DETAIL_AGENCY).first().textContent().catch(() => '') || '';
    
    const description = await page.evaluate((selector: string) => {
        const el = document.querySelector(selector);
        return el ? (el as HTMLElement).innerText.trim() : '';
    }, SELECTORS.DETAIL_DESC);

    // Parse features (rooms, bathrooms, mq)
    let rooms = '';
    let bathrooms = '';
    let surfaceArea = '';
    
    try {
        const featureText = await page.locator(SELECTORS.DETAIL_FEATURES).textContent().catch(() => '');
        if (featureText) {
            // Very basic heuristic parsing for Italian terms
            const mqMatch = featureText.match(/(\d+)\s*(?:mq|m²|m2)/i);
            if (mqMatch) surfaceArea = mqMatch[1];
            
            const roomsMatch = featureText.match(/(\d+)\s*(?:locali|loc\.|camere)/i);
            if (roomsMatch) rooms = roomsMatch[1];
            
            const bathMatch = featureText.match(/(\d+)\s*(?:bagni|bagno)/i);
            if (bathMatch) bathrooms = bathMatch[1];
        }
    } catch (e) {}

    const data: OutputData = {
        url: request.url,
        title: title.replace(/\s+/g, ' ').trim(),
        price: price.replace(/\s+/g, ' ').trim(),
        location: location.replace(/\s+/g, ' ').trim(),
        rooms,
        bathrooms,
        surfaceArea,
        agency: agency.replace(/\s+/g, ' ').trim(),
        description,
        scrapedAt: new Date().toISOString(),
    };

    if (data.title) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'lead-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.title} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
