import { Queue } from 'bullmq';
import Redis from 'ioredis';


const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: null,
});


export const priceQueue = new Queue('price-check', { connection });

export async function addToQueue(itemId: string, url: string) {
 
  await priceQueue.add('check-price', { itemId, url }, {
    attempts: 3, 
    backoff: {
        type: 'exponential',
        delay: 2000
    }
  });
}