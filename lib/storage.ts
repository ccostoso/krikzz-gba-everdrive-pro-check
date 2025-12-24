import { kv } from '@vercel/kv';
import { StockStatus } from './types';

// TODO: Define a key name for storing status
const STATUS_KEY = 'gba-everdrive-status';

export async function getLastStatus(): Promise<StockStatus> {
    // TODO: Retrieve the last known status from your storage
    // Return 'unknown' if no previous status exists
    return await kv.get(STATUS_KEY) as StockStatus;
}

export async function saveStatus(status: StockStatus) {
    // TODO: Save the current status to your storage
    await kv.set(STATUS_KEY, status);
}