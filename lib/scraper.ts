import * as cheerio from 'cheerio';
import { StockStatus } from './types';

const PRODUCT_URL = 'https://krikzz.com/our-products/cartridges/everdrive-gba-pro.html';

export async function checkProductStock(): Promise<StockStatus> {
    const response = await fetch(PRODUCT_URL, {
        headers: {
            'User-Agent': 'GBA-Everdrive-Pro-Stock-Monitor/1.0 (costoso.carlos@gmail.com)'
        },
        signal: AbortSignal.timeout(10000)
    });

    const html = await response.text();
    const $ = cheerio.load(html);

    const unavailableText = `<div class="card__availability hide_remains" style="color: red;">Out of stock</div>`;

    return $('body').text().includes(unavailableText) ? 'out-of-stock' : 'in-stock';
}