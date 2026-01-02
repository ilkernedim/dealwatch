'use client';

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";
import { useRouter } from "next/navigation";

export default function ProductDetail({ item }: { item: any }) {
  const router = useRouter();
  const [targetPrice, setTargetPrice] = useState(item.targetPrice || "");
  const [notifyOnDrop, setNotifyOnDrop] = useState(item.notifyOnDrop || false);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      // Burada gerçek API güncellemesi yapılabilir
      // await fetch(...) 
      alert("Ayarlar kaydedildi! (Demo)");
    } catch (e) {
      alert("Hata oluştu.");
    }
    setSaving(false);
  };

  const checkNow = async () => {
    setChecking(true);
    const res = await fetch(`/api/items/${item.id}/check-now`, { method: 'POST' });
    if (res.status === 429) alert("Çok sık deniyorsun. Biraz bekle.");
    else router.refresh();
    setChecking(false);
  };

  const deleteItem = async () => {
    if (!confirm("Takipten çıkarmak istediğine emin misin?")) return;
    const res = await fetch(`/api/items/${item.id}`, { method: 'DELETE' });
    if (res.ok) router.push('/');
  };

  const imageSrc = item.imageUrl || '/placeholder.svg';
  
  // İstatistikler
  const prices = item.priceHistory?.map((p: any) => p.price) || [];
  const minPrice = prices.length ? Math.min(...prices) : item.currentPrice;
  const maxPrice = prices.length ? Math.max(...prices) : item.currentPrice;
  const avgPrice = prices.length ? prices.reduce((a:number, b:number) => a + b, 0) / prices.length : item.currentPrice;

  // İndirim oranı
  const discountRate = item.lastPrice > item.currentPrice 
  ? Math.round(((item.lastPrice - item.currentPrice) / item.lastPrice) * 100) 
  : 0;

  return (
    <div className="layout-container px-4 md:px-10 py-5 mx-auto w-full max-w-[1400px] font-display text-[#111418] dark:text-white">
      
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 py-4 mb-4">
        <a href="/" className="text-[#92c9a4] text-sm font-medium leading-normal hover:text-white transition-colors">Ana Sayfa</a>
        <span className="text-[#92c9a4] text-sm font-medium leading-normal">/</span>
        <span className="text-[#92c9a4] text-sm font-medium leading-normal">{item.domain}</span>
        <span className="text-[#92c9a4] text-sm font-medium leading-normal">/</span>
        <span className="text-white text-sm font-medium leading-normal truncate max-w-[300px]">{item.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sol Kolon: Ürün Bilgisi, Grafik, Ayarlar */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Ürün Genel Bakış Kartı */}
          <div className="bg-[#162b1e] rounded-xl p-6 border border-[#23482f] flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 shrink-0">
              <div className="aspect-square w-full rounded-xl bg-white p-4 flex items-center justify-center relative overflow-hidden group">
                
                {discountRate > 0 && (
                  <div className="absolute top-3 left-3 bg-[#13ec5b] text-[#112217] text-xs font-bold px-2 py-1 rounded">
                    -{discountRate}%
                  </div>
                )}
                
                <img
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                  src={imageSrc}
                  alt={item.title}
                  onError={(e) => e.currentTarget.src = '/placeholder.svg'}
                />
                
                <button 
                  onClick={deleteItem}
                  className="absolute top-3 right-3 p-2 rounded-full bg-red-100/10 hover:bg-red-500 hover:text-white text-red-500 transition-colors"
                  title="Takipten Çıkar"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
            
            <div className="flex flex-col flex-1 justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#23482f] text-[#92c9a4] uppercase tracking-wider">
                    {item.domain}
                  </span>
                  <div className="flex items-center gap-1 text-green-400">
                    <span className="text-xs text-[#92c9a4]">{item.currency}</span>
                  </div>
                </div>
                <h1 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-3 line-clamp-3">
                  {item.title}
                </h1>
              </div>
              
              <div className="mt-auto">
                <div className="flex flex-wrap items-end gap-3 mb-6">
                  <span className="text-4xl font-bold text-white tracking-tight">
                    {item.currentPrice.toLocaleString('tr-TR')} ₺
                  </span>
                  {item.lastPrice > item.currentPrice && (
                    <span className="text-lg text-[#92c9a4] line-through mb-1">
                      {item.lastPrice.toLocaleString('tr-TR')} ₺
                    </span>
                  )}
                  <span className="text-xs text-[#92c9a4] mb-2 ml-1">
                    Son kontrol: {formatDistanceToNow(new Date(item.lastCheckedAt), { addSuffix: true, locale: tr })}
                  </span>
                </div>
                
                <div className="flex gap-3 flex-wrap">
                  <a 
                    href={item.url} 
                    target="_blank"
                    className="flex-1 min-w-[140px] bg-[#13ec5b] hover:bg-[#0fd650] text-[#112217] font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Satıcıya Git</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                  
                  <button 
                    onClick={checkNow}
                    disabled={checking}
                    className="flex-1 min-w-[140px] bg-[#23482f] hover:bg-[#2c5a3b] text-white font-bold py-3 px-6 rounded-lg transition-colors border border-[#356042] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined {checking ? 'animate-spin' : ''}">
                        {checking ? 'sync' : 'refresh'}
                    </span>
                    <span>{checking ? 'Güncelleniyor...' : 'Fiyatı Güncelle'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* İstatistikler Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#162b1e] border border-[#23482f] p-4 rounded-xl flex flex-col gap-1">
              <span className="text-[#92c9a4] text-xs font-medium uppercase tracking-wide">
                En Düşük
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">{minPrice.toLocaleString('tr-TR')} ₺</span>
                <span className="material-symbols-outlined text-[#13ec5b] text-sm transform rotate-180">
                  arrow_outward
                </span>
              </div>
            </div>
            <div className="bg-[#162b1e] border border-[#23482f] p-4 rounded-xl flex flex-col gap-1">
              <span className="text-[#92c9a4] text-xs font-medium uppercase tracking-wide">
                Ortalama Fiyat
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">{Math.round(avgPrice).toLocaleString('tr-TR')} ₺</span>
              </div>
            </div>
            <div className="bg-[#162b1e] border border-[#23482f] p-4 rounded-xl flex flex-col gap-1">
              <span className="text-[#92c9a4] text-xs font-medium uppercase tracking-wide">
                En Yüksek
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">{maxPrice.toLocaleString('tr-TR')} ₺</span>
                <span className="material-symbols-outlined text-red-500 text-sm">
                  arrow_outward
                </span>
              </div>
            </div>
          </div>

          {/* Fiyat Geçmişi Grafik Alanı (Statik Görsel Bırakıldı) */}
          <div className="bg-[#162b1e] rounded-xl p-6 border border-[#23482f]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-xl font-bold">Fiyat Geçmişi</h2>
            </div>
            {/* Grafik şimdilik görsel olarak kalacak, ileride Chart.js eklenebilir */}
            <div className="relative w-full h-[300px] mt-4 flex items-center justify-center border border-[#23482f] border-dashed rounded bg-[#112217]/50">
                <p className="text-[#92c9a4]">Detaylı grafik verisi yakında eklenecek.</p>
            </div>
          </div>

          {/* Bildirim Ayarları */}
          <div className="bg-gradient-to-r from-[#162b1e] to-[#183325] rounded-xl p-6 border border-[#23482f] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-1/4 -translate-y-1/4">
              <span className="material-symbols-outlined text-[180px] text-[#13ec5b]">
                notifications_active
              </span>
            </div>
            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-[#13ec5b]/10 rounded-lg text-[#13ec5b]">
                  <span className="material-symbols-outlined">tune</span>
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold">
                    Fiyat Alarmı Ayarları
                  </h3>
                  <p className="text-[#92c9a4] text-sm">
                    Fiyat istediğiniz seviyeye düştüğünde anında bildirim alın.
                  </p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row gap-6 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-[#92c9a4] uppercase mb-2">
                    Hedef Fiyat ({item.currency})
                  </label>
                  <div className="relative">
                    <input
                      className="w-full bg-[#112217] border border-[#23482f] text-white text-lg font-bold rounded-lg px-4 py-3 focus:ring-1 focus:ring-[#13ec5b] focus:border-[#13ec5b] outline-none"
                      placeholder="0.00"
                      type="number"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                    />
                  </div>
                </div>
                <div 
                  className="flex items-center justify-between gap-4 bg-[#112217] p-3 rounded-lg border border-[#23482f] flex-1 w-full h-[54px] cursor-pointer"
                  onClick={() => setNotifyOnDrop(!notifyOnDrop)}
                >
                  <span className="text-white text-sm font-medium ml-1">
                    İndirimde Bildir
                  </span>
                  <div className={`w-11 h-6 rounded-full relative transition-colors ${notifyOnDrop ? 'bg-[#13ec5b]' : 'bg-[#23482f] border border-gray-600'}`}>
                    <div className={`absolute top-[2px] w-5 h-5 bg-white rounded-full transition-transform ${notifyOnDrop ? 'left-[calc(100%-22px)]' : 'left-[2px]'}`}></div>
                  </div>
                </div>
                <button 
                  onClick={handleSaveSettings}
                  disabled={saving}
                  className="bg-[#13ec5b] hover:bg-[#0fd650] text-[#112217] font-bold py-3 px-8 rounded-lg h-[54px] w-full md:w-auto shadow-[0_0_15px_rgba(19,236,91,0.3)] transition-all active:scale-95 disabled:opacity-50"
                >
                  {saving ? '...' : 'Kaydet'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Analiz Kartı */}
          <div className="bg-[#112217] border border-[#23482f] rounded-xl p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#13ec5b]/5" />
            <div className="relative flex items-start gap-3">
              <span className="material-symbols-outlined text-[#13ec5b] text-2xl">
                trending_down
              </span>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">
                  Durum Analizi
                </h4>
                <p className="text-[#92c9a4] text-xs leading-normal">
                  Bu ürün şu an ortalama fiyatın 
                  {item.currentPrice < avgPrice ? (
                      <span className="text-white font-bold ml-1">altında (Fırsat)</span>
                  ) : (
                      <span className="text-white font-bold ml-1">civarında veya üstünde</span>
                  )}.
                </p>
              </div>
            </div>
          </div>

          {/* Geçmiş Kayıtlar */}
          <div className="bg-[#162b1e] border border-[#23482f] rounded-xl p-5 flex flex-col gap-4">
            <h3 className="text-white font-bold text-base border-b border-[#23482f] pb-2">
              Fiyat Geçmişi
            </h3>
            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto">
                {item.priceHistory?.slice(0, 10).map((hist: any, i: number) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-[#23482f] p-2 rounded-lg transition-colors">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-[#92c9a4] text-sm">schedule</span>
                            <div>
                                <p className="text-white text-sm font-medium">{new Date(hist.createdAt).toLocaleDateString('tr-TR')}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-bold text-sm">{hist.price.toLocaleString('tr-TR')} ₺</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}