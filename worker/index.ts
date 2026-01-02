require('dotenv').config(); 

import { Worker, Queue } from 'bullmq';
import { db } from '../lib/db'; 
import { scrapeProduct } from '../lib/scraper';
import { sendNotificationEmail } from '../lib/email';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

const queue = new Queue('price-check', { connection });

const worker = new Worker('price-check', async job => {
  const { id, url } = job.data; 

  try {
    const currentItem = await db.trackedItem.findUnique({ 
        where: { id },
        include: { user: true }
    });

    if (!currentItem) return;

    console.log(`🔄 Checking (${currentItem.domain}): ${currentItem.title?.substring(0, 20)}...`);

    const data = await scrapeProduct(url);

    if (!data) {
        console.log(`❌ No data fetched, retrying in 1 hour: ${url}`);
        await queue.add('price-check', { id, url }, { delay: 3600000 });
        return;
    }

    const oldPrice = currentItem.currentPrice;
    const newPrice = data.price;
    const hasChanged = oldPrice !== newPrice;

    if (newPrice < oldPrice && newPrice > 0) {
        console.log(`📉 DROP DETECTED! ${oldPrice} -> ${newPrice}`);
        if (currentItem.user.email) {
            await sendNotificationEmail(
                currentItem.user.email,
                data.title,
                newPrice,
                oldPrice,
                url
            );
        }
    }

    await db.trackedItem.update({
      where: { id },
      data: {
        title: data.title,
        imageUrl: data.image,
        currency: data.currency,
        currentPrice: newPrice,
        lastPrice: hasChanged ? oldPrice : currentItem.lastPrice,
        lastCheckedAt: new Date(),
      }
    });

    if (hasChanged) {
        await db.priceHistory.create({
            data: {
                trackedItemId: id,
                price: newPrice
            }
        });
    }

    await queue.add('price-check', { id, url }, { delay: 3600000 });
    console.log(`✅ Completed. Next check: in 1 hour.`);

  } catch (error) {
    console.error("Worker Error:", error);
  }

}, { connection });

console.log("🚀 Automated Tracking System Started...");