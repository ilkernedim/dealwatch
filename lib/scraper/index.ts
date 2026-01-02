import axios from 'axios';
import { parseHtml } from './parser';
import https from 'https';

export async function scrapeProduct(url: string) {
  if (!url) return null;

  try {
    const agents = [
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/119.0'
    ];

    const randomAgent = agents[Math.floor(Math.random() * agents.length)];

    const agent = new https.Agent({  
      rejectUnauthorized: false
    });

    const response = await axios.get(url, {
      httpsAgent: agent,
      headers: {
        'User-Agent': randomAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        'Upgrade-Insecure-Requests': '1'
      }
    });

    const parsedData = parseHtml(response.data);

    if (!parsedData || (!parsedData.title && parsedData.price === 0)) {
       return null;
    }

    return parsedData;
  } catch (error: any) {
    return null;
  }
}