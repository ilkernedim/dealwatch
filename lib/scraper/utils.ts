export function cleanPrice(priceRaw: string): number | null {
    if (!priceRaw) return null;
  
    let clean = priceRaw.replace(/[^0-9.,]/g, '').trim();
    
   
    if (clean.includes(',')) {
       clean = clean.replace(',', '.');
    }
    
    const parts = clean.split('.');
    if (parts.length > 2) {
        clean = parts.slice(0, -1).join('') + '.' + parts[parts.length - 1];
    }
  
    const num = parseFloat(clean);
    return isNaN(num) ? null : num;
  }
  
  export function extractDomain(url: string): string {
    try {
      const u = new URL(url);
      return u.hostname.replace('www.', '');
    } catch {
      return 'unknown';
    }
  }