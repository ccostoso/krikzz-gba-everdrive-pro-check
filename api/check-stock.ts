import { checkProductStock } from '../lib/scraper';
import { sendStockAlert } from '../lib/email';
import { getLastStatus, saveStatus } from '../lib/storage';
import { StockStatus } from '../lib/types';

type CheckStockRequest = {
    headers: {
        authorization?: string;
    };
}

type CheckStockResponse = {
    status(code: number): CheckStockResponse;
    json(data:
        {
            error?: string;
            status?: StockStatus;
            changed?: boolean;
            timestamp?: string
        }
    ): void;
}

export default async function handler(req: CheckStockRequest, res: CheckStockResponse) {
    if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`)
        return res.status(401).json({ error: 'Unauthorized' });

    try {
        const currentStatus: StockStatus = await checkProductStock();

        const lastStatus: StockStatus = await getLastStatus();

        if (lastStatus === 'out-of-stock' && currentStatus === 'in-stock') {
            await sendStockAlert();
            console.log('Stock status changed to IN STOCK. Alert email sent.');
        } else {
            console.log('No change in stock status.');
        }

        await saveStatus(currentStatus);

        return res.status(200).json({ status: currentStatus, changed: lastStatus !== currentStatus, timestamp: new Date().toISOString() });
    } catch (error) {
        console.error('Error checking stock status:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}