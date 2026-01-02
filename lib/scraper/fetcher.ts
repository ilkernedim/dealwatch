import dns from 'dns/promises';

async function validateUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('Geçersiz protokol');
    
    
    const ip = await dns.resolve(u.hostname).catch(() => null);
    if (ip && ip[0]) {
      const resolvedIp = ip[0];
      if (
        resolvedIp.startsWith('127.') ||
        resolvedIp.startsWith('10.') ||
        resolvedIp.startsWith('192.168.')
      ) {
        throw new Error('Yasaklı IP aralığı');
      }
    }
  } catch (e) {
    
  }
}

export async function fetchPage(url: string) {
  await validateUrl(url);

  
  await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
      'Accept-Language': 'tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7',
      'Accept-Encoding': 'gzip, deflate, br',
      'Cache-Control': 'max-age=0',
      'Sec-Ch-Ua': '"Chromium";v="122", "Not(A:Brand";v="24", "Google Chrome";v="122"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"macOS"',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'same-origin',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1',
      'Connection': 'keep-alive'
    },
    next: { revalidate: 0 }
  });

  if (res.status === 403) {
    throw new Error('Site bot korumasına takıldı (403 Forbidden). Bu siteye tarayıcı olmadan girilemiyor.');
  }

  if (!res.ok) throw new Error(`Siteye ulaşılamadı: ${res.status}`);
  return res.text();
}