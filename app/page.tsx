import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import ItemCard from "@/components/ItemCard";
import Sidebar from "@/components/Sidebar";
import NewItemCard from "@/components/NewItemCard";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const items = await db.trackedItem.findMany({
    where: { userId: session.user.id as string },
    include: {
        priceHistory: {
            orderBy: { createdAt: 'asc' },
            take: 1
        }
    },
    orderBy: { createdAt: 'desc' },
  });

  let totalSavings = 0;
  let activeTracking = items.length;
  let bigDrops = 0;

  items.forEach(item => {
    const initialPrice = item.priceHistory[0]?.price || item.currentPrice;
    
    if (item.currentPrice < initialPrice) {
      totalSavings += (initialPrice - item.currentPrice);
    }

    if (initialPrice > 0) {
        const dropRate = (initialPrice - item.currentPrice) / initialPrice;
        if (dropRate >= 0.20) {
            bigDrops++;
        }
    }
  });

  return (
    <div className="flex h-screen bg-[#050b07] text-white overflow-hidden font-display selection:bg-[#13ec5b] selection:text-[#112217]">
      <Sidebar user={session.user} />
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#050b07] relative">
        <header className="h-20 flex items-center justify-between px-6 lg:px-10 border-b border-[#23482f] bg-[#050b07] shrink-0">
           <div className="relative w-96 hidden md:block group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#5a7a66] group-focus-within:text-[#13ec5b] transition-colors">search</span>
              <input 
                type="text" 
                placeholder="Search product, brand or category..." 
                className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] placeholder:text-[#2d4a38] transition-all text-sm"
              />
           </div>
           
           <div className="flex items-center gap-6">
             <button className="relative group">
                <span className="material-symbols-outlined text-[#92c9a4] group-hover:text-white transition-colors">notifications</span>
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050b07]"></span>
             </button>
             <div className="h-8 w-[1px] bg-[#23482f]"></div>
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#13ec5b] to-[#0b8e36] flex items-center justify-center text-[#112217] font-bold shadow-lg shadow-[#13ec5b]/20">
                    {session.user.name?.charAt(0) || "U"}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-white leading-none">{session.user.name}</p>
                  <p className="text-[10px] text-[#13ec5b] font-medium mt-1 uppercase tracking-wider">Pro Member</p>
                </div>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-10 scrollbar-thin scrollbar-thumb-[#23482f] scrollbar-track-transparent">
          <div className="max-w-[1600px] mx-auto flex flex-col gap-8">
            
            <div>
                <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Tracked Items</h1>
                <p className="text-[#92c9a4]">Price changes and stock status are updated instantly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#112217] p-8 rounded-3xl border border-[#23482f] relative overflow-hidden group hover:border-[#13ec5b]/50 transition-all duration-300">
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#13ec5b]/5 rounded-full blur-2xl group-hover:bg-[#13ec5b]/10 transition-all"></div>
                    <div className="relative">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-[#92c9a4] font-medium mb-1">Total Savings</h3>
                                <p className="text-xs text-[#5a7a66]">From caught discounts</p>
                            </div>
                            <span className="material-symbols-outlined text-3xl text-[#13ec5b]">savings</span>
                        </div>
                        <div className="text-4xl font-black text-white tracking-tight">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'TRY' }).format(totalSavings)}
                        </div>
                    </div>
                </div>

                <div className="bg-[#112217] p-8 rounded-3xl border border-[#23482f] relative overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
                    <div className="relative">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-[#92c9a4] font-medium mb-1">Active Tracks</h3>
                                <p className="text-xs text-[#5a7a66]">Items being monitored</p>
                            </div>
                            <span className="material-symbols-outlined text-3xl text-blue-500">inventory_2</span>
                        </div>
                        <div className="text-4xl font-black text-white tracking-tight">
                            {activeTracking} <span className="text-2xl font-bold text-[#5a7a66]">Items</span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#112217] p-8 rounded-3xl border border-[#23482f] relative overflow-hidden group hover:border-red-500/50 transition-all duration-300">
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-all"></div>
                    <div className="relative">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-[#92c9a4] font-medium mb-1">Big Drops</h3>
                                <p className="text-xs text-[#5a7a66]">More than 20% discount</p>
                            </div>
                            <span className="material-symbols-outlined text-3xl text-red-500">trending_down</span>
                        </div>
                        <div className="text-4xl font-black text-white tracking-tight">
                            {bigDrops} <span className="text-2xl font-bold text-[#5a7a66]">Items</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
              <NewItemCard />
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}