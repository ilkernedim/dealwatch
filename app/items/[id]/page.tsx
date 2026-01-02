import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import ItemCard from "@/components/ItemCard";
import Sidebar from "@/components/Sidebar"; // Yeni sidebar'ı import ettik

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const items = await db.trackedItem.findMany({
    where: { userId: session.user.id as string },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="flex h-screen bg-[#112217] text-white overflow-hidden font-[Manrope]">
      
      {/* Sidebar Component - Artık burası yönetiyor */}
      <Sidebar user={session.user} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-[#050b07] relative">
        
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-6 border-b border-[#23482f] bg-[#112217] shrink-0 z-10">
          <div className="hidden md:flex flex-1 max-w-lg mx-4">
            <label className="relative w-full">
              <div className="flex w-full items-center rounded-lg bg-[#23482f] text-white focus-within:ring-2 focus-within:ring-[#13ec5b]/50 transition-all">
                <div className="pl-4 pr-2 text-[#92c9a4]">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input className="w-full bg-transparent border-none py-2.5 px-2 text-sm placeholder:text-[#92c9a4] focus:ring-0 outline-none" placeholder="Ürün ara..." />
              </div>
            </label>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <button className="bg-[#13ec5b] hover:bg-green-400 text-[#112217] px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>add</span>
              <span>Ürün Ekle</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">Takip Edilen Ürünler</h1>
              <p className="text-[#92c9a4] text-base font-normal">Fiyat değişiklikleri anlık olarak güncellenir.</p>
            </div>

            {/* İstatistikler */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#162b1e] p-5 rounded-xl border border-[#23482f]">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[#92c9a4] text-sm font-medium">Toplam Tasarruf</p>
                  <span className="material-symbols-outlined text-[#13ec5b]">savings</span>
                </div>
                <h3 className="text-2xl font-bold text-white">₺1,240.00</h3>
              </div>
              <div className="bg-[#162b1e] p-5 rounded-xl border border-[#23482f]">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[#92c9a4] text-sm font-medium">Aktif Takipler</p>
                  <span className="material-symbols-outlined text-blue-400">inventory_2</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{items.length} Ürün</h3>
              </div>
              <div className="bg-[#162b1e] p-5 rounded-xl border border-[#23482f]">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[#92c9a4] text-sm font-medium">Büyük Düşüşler</p>
                  <span className="material-symbols-outlined text-red-400">trending_down</span>
                </div>
                <h3 className="text-2xl font-bold text-white">4 Ürün</h3>
              </div>
            </div>

            {/* Ürün Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
              <div className="group bg-[#162b1e]/50 rounded-xl overflow-hidden border-2 border-dashed border-[#23482f] hover:border-[#13ec5b]/50 transition-all duration-300 flex flex-col items-center justify-center min-h-[320px] cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-[#23482f] group-hover:bg-[#13ec5b] group-hover:text-[#112217] text-[#92c9a4] flex items-center justify-center transition-colors mb-4">
                  <span className="material-symbols-outlined" style={{ fontSize: 32 }}>add</span>
                </div>
                <h3 className="text-white font-bold text-lg">Yeni Takip Ekle</h3>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}