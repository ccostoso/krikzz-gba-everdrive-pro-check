import { kv } from '@vercel/kv';
import { StockStatus } from './types';

const STATUS_KEY = 'gba-everdrive-status';

export async function getLastStatus(): Promise<StockStatus> {
    return await kv.get(STATUS_KEY) as StockStatus;
}

export async function saveStatus(status: StockStatus) {
    await kv.set(STATUS_KEY, status);
}