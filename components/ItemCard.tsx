'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { tr } from "date-fns/locale";

export default function ItemCard({ item }: { item: any }) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const checkNow = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setChecking(true);
    await fetch(`/api/items/${item.id}/check-now`, { method: 'POST' });
    router.refresh();
    setChecking(false);
  };

  const deleteItem = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this item?")) return;
    
    setDeleting(true);
    await fetch(`/api/items/${item.id}`, { method: 'DELETE' });
    router.refresh();
  };

  if (deleting) return null;

  return (
    <div 
      onClick={() => window.open(item.url, '_blank')}
      className="bg-[#162b1e] rounded-xl p-4 border border-[#23482f] hover:border-[#13ec5b] cursor-pointer transition-all hover:shadow-[0_0_15px_rgba(19,236,91,0.1)] group flex flex-col justify-between h-[320px] relative"
    >
      <button 
        onClick={deleteItem}
        className="absolute top-4 right-4 z-10 p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-all opacity-0 group-hover:opacity-100"
        title="Delete Item"
      >
        <span className="material-symbols-outlined text-sm">delete</span>
      </button>

      <div className="w-full h-48 bg-white rounded-lg flex items-center justify-center p-4 mb-4 overflow-hidden relative">
        <img 
          src={item.imageUrl || '/placeholder.svg'} 
          alt={item.title} 
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform group-hover:scale-110 duration-300"
        />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-bold text-sm text-white line-clamp-2 min-h-[40px]" title={item.title}>
          {item.title}
        </h3>
        
        <div className="flex justify-between items-end">
          <div>
             <span className="text-xs text-[#92c9a4] bg-[#112217] px-2 py-1 rounded-md border border-[#23482f]">
               {item.domain}
             </span>
             <p className="text-xs text-[#5a7a66] mt-2">
               {formatDistanceToNow(new Date(item.lastCheckedAt), { addSuffix: true })}
             </p>
          </div>
          
          <div className="flex items-center gap-2">
             <button 
                onClick={checkNow}
                disabled={checking}
                className={`p-2 rounded-lg transition-colors ${checking ? 'bg-[#13ec5b] text-[#112217]' : 'bg-[#112217] text-[#92c9a4] hover:text-white border border-[#23482f]'}`}
             >
                <span className={`material-symbols-outlined text-lg ${checking ? 'animate-spin' : ''}`}>sync</span>
             </button>
             <p className="text-xl font-bold text-[#13ec5b]">
               {new Intl.NumberFormat('en-US', { style: 'currency', currency: item.currency || 'TRY' }).format(item.currentPrice)}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}