'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddItemForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      if (!res.ok) throw new Error("Hata oluştu");
      
      setUrl("");
      router.refresh();
    } catch (error) {
      alert("Ürün eklenirken bir sorun oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#162b1e] to-[#0d1a11] border border-[#23482f] p-8 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Yeni Ürün Takip Et</h2>
          <p className="text-[#92c9a4] text-base mb-6">Herhangi bir e-ticaret sitesinden ürün linkini kopyala ve buraya yapıştır. Fiyatı düştüğünde sana hemen haber verelim.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input 
              type="url" 
              required
              placeholder="https://www.orneksite.com/urun-linki" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-[#112217] border border-[#23482f] text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none placeholder:text-slate-600 transition-all"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="bg-primary hover:bg-green-400 text-[#112217] font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {loading ? 'Ekleniyor...' : 'Takibe Başla'}
            </button>
          </form>
        </div>
        
        <div className="hidden md:flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-[#23482f] flex items-center justify-center text-primary animate-bounce">
            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>keyboard_arrow_down</span>
          </div>
        </div>
      </div>
    </div>
  );
}