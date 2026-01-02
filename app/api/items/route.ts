import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";
import { scrapeProduct } from "@/lib/scraper";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.id) {
      return new NextResponse("Oturum süresi doldu. Lütfen tekrar giriş yapın.", { status: 401 });
    }

    const body = await req.json();
    const { url } = body;
    
    console.log("URL Kontrol Ediliyor:", url);

    const scrapedData = await scrapeProduct(url);

    if (!scrapedData) {
      console.log("HATA: Veri çekilemedi. Site engelliyor olabilir.");
      return new NextResponse("Site veriyi engelliyor veya ürün bulunamadı.", { status: 400 });
    }

    // Fiyat 0 gelirse kaydetme
    if (scrapedData.price === 0) {
       console.log("HATA: Fiyat 0 geldi.");
       return new NextResponse("Fiyat bilgisi çekilemedi.", { status: 400 });
    }

    const item = await db.trackedItem.create({
      data: {
        userId: session.user.id,
        url: url,
        domain: new URL(url).hostname.replace('www.', ''),
        title: scrapedData.title || "İsimsiz Ürün",
        imageUrl: scrapedData.image || "",
        currency: scrapedData.currency || "TRY",
        currentPrice: scrapedData.price,
        lastPrice: scrapedData.price,
      }
    });

    await db.priceHistory.create({
      data: {
        trackedItemId: item.id,
        price: scrapedData.price
      }
    });

    console.log("BAŞARILI: Ürün eklendi ->", item.title);
    return NextResponse.json(item);

  } catch (error: any) {
    console.error("API HATASI:", error);
    return new NextResponse("Sunucu Hatası: " + error.message, { status: 500 });
  }
}