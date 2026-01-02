import * as cheerio from 'cheerio';

function parsePrice(text: string): number {
  if (!text) return 0;
  const clean = text.replace(/[^0-9,.]/g, '');
  if (clean.includes(',') && clean.indexOf('.') < clean.indexOf(',')) {
    return parseFloat(clean.replace(/\./g, '').replace(',', '.'));
  }
  return parseFloat(clean.replace(/,/g, ''));
}

export function parseHtml(html: string) {
  const $ = cheerio.load(html);

  let title = "";
  let price = 0;
  let image = "";
  let currency = "TRY";

  try {
    $('script[type="application/ld+json"]').each((_, element) => {
      const content = $(element).html();
      if (content) {
        const data = JSON.parse(content);
        
        if (data['@type'] === 'Product') {
          title = data.name || title;
          image = data.image || image;
          if (Array.isArray(data.image)) image = data.image[0];
          
          if (data.offers) {
            const offer = Array.isArray(data.offers) ? data.offers[0] : data.offers;
            price = parseFloat(offer.price);
            currency = offer.priceCurrency || "TRY";
          }
        }
        
        if (Array.isArray(data)) {
          const product = data.find(item => item['@type'] === 'Product');
          if (product) {
            title = product.name || title;
            image = product.image || image;
             if (product.offers) {
                price = parseFloat(product.offers.price);
                currency = product.offers.priceCurrency || "TRY";
             }
          }
        }
      }
    });
  } catch (e) {}

  if (!price || price === 0) {
    const trendyolPrice = $('.product-price-container .prc-dsc').text() || 
                          $('.product-price-container .prc-org').text() ||
                          $('.prc-dsc').text();
    if (trendyolPrice) {
      price = parsePrice(trendyolPrice);
    }
    
    if (!title) title = $('.pr-new-br').text() || $('h1.pr-new-br').text();
    if (!image) image = $('.base-product-image img').attr('src') || "";
  }

  if (!price || price === 0) {
     const amazonPrice = $('.a-price .a-offscreen').first().text() || 
                         $('.priceToPay .a-offscreen').first().text() ||
                         $('#corePrice_desktop .a-offscreen').first().text();
     if (amazonPrice) price = parsePrice(amazonPrice);
     
     if (!title) title = $('#productTitle').text().trim();
     if (!image) image = $('#landingImage').attr('src') || "";
  }

  if (!price || price === 0) {
    const generalPrice = $('.product-price').first().text() || 
                         $('.price').first().text() ||
                         $('[itemprop="price"]').text();
    if (generalPrice) price = parsePrice(generalPrice);
    
    if (!title) title = $('h1').first().text().trim() || $('[property="og:title"]').attr('content');
    if (!image) image = $('[property="og:image"]').attr('content') || $('img').first().attr('src') || "";
  }

  if (!title) title = "Ürün Başlığı Bulunamadı";
  if (!image) image = "";
  if (!price || isNaN(price)) price = 0;

  title = title
    .replace('Amazon.com.tr sitesinde', '')
    .replace('Trendyol', '')
    .replace('fiyatı, teknik özellikleri, modelleri, en ucuz fiyatlarla Vatan Bilgisayar\'da', '')
    .trim();

  return {
    title,
    image,
    price,
    currency,
  };
}