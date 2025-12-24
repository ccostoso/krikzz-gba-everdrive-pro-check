// TODO: Import cheerio
import * as cheerio from 'cheerio';
import { StockStatus } from './types';

// TODO: Define constant for product URL
const PRODUCT_URL = 'https://krikzz.com/our-products/cartridges/everdrive-gba-pro.html';

export async function checkProductStock(): Promise<StockStatus> {
    // TODO: Make HTTP GET request to product URL
    const response = await fetch(PRODUCT_URL, {
        headers: {
            //   - Set appropriate User-Agent header
            'User-Agent': 'GBA-Everdrive-Pro-Stock-Monitor/1.0 (costoso.carlos@gmail.com)'
        },
        //   - Set reasonable timeout (10 seconds)
        signal: AbortSignal.timeout(10000)
    });

    // TODO: Load response HTML into cheerio
    const html = await response.text();
    const $ = cheerio.load(html);

    // TODO: Find the relevant HTML elements that indicate stock status
    //   Options to check:
    //   - Look for "Add to Cart" button (check if disabled)
    //   - Search page text for "Out of stock" message
    //   - Check for specific CSS classes that indicate availability
    const unavailableText = `<div class="card__availability hide_remains" style="color: red;">Out of stock</div>`;

    // TODO: Based on what you find, return 'in-stock' or 'out-of-stock'
    return $('body').text().includes(unavailableText) ? 'out-of-stock' : 'in-stock';
}