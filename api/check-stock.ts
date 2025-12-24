// TODO: Import your scraper, email, and storage functions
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
    // TODO: Verify this request is from Vercel cron (check authorization header)
    // If not authorized, return 401 error
    if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`)
        return res.status(401).json({ error: 'Unauthorized' });

    try {
        // TODO: Call your scraper to check current product stock status
        const currentStatus: StockStatus = await checkProductStock();

        // TODO: Get the last known status from storage
        const lastStatus: StockStatus = await getLastStatus();

        // TODO: Compare current status with last status
        // If status changed from 'out-of-stock' to 'in-stock':
        //   - Send email alert
        //   - Log success message
        if (lastStatus === 'out-of-stock' && currentStatus === 'in-stock') {
            await sendStockAlert();
            console.log('Stock status changed to IN STOCK. Alert email sent.');
        } else {
            console.log('No change in stock status.');
        }

        // TODO: Save the current status to storage for next check
        await saveStatus(currentStatus);

        // TODO: Return success response with status info and timestamp
        return res.status(200).json({ status: currentStatus, changed: lastStatus !== currentStatus, timestamp: new Date().toISOString() });
    } catch (error) {
        // TODO: Log error and return 500 response
        console.error('Error checking stock status:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}