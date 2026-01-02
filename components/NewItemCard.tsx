'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewItemCard() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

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

      if (!res.ok) throw new Error("Error");
      
      setUrl("");
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      alert("Error: Could not add item.");
    } finally {
      setLoading(false);
    }
  };

  if (isOpen) {
    return (
      <div className="bg-[#162b1e] rounded-xl border-2 border-[#13ec5b] p-6 flex flex-col justify-center min-h-[320px] shadow-2xl">
        <h3 className="text-white font-bold text-xl mb-4 text-center">Paste Product Link</h3>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="url" 
            placeholder="https://..."
            required
            autoFocus
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full bg-[#112217] border border-[#23482f] text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#13ec5b] outline-none"
          />
          
          <div className="flex gap-3 mt-2">
            <button 
              type="button" 
              onClick={() => setIsOpen(false)}
              className="flex-1 bg-red-500/20 text-red-500 py-3 rounded-lg font-bold hover:bg-red-500/30 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 bg-[#13ec5b] text-[#112217] py-3 rounded-lg font-bold hover:bg-[#0fd650] transition-colors disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div 
      onClick={() => setIsOpen(true)}
      className="bg-[#162b1e]/50 rounded-xl border-2 border-dashed border-[#23482f] hover:border-[#13ec5b] hover:bg-[#162b1e] transition-all duration-300 flex flex-col items-center justify-center min-h-[320px] cursor-pointer group"
    >
      <div className="w-20 h-20 rounded-full bg-[#23482f] group-hover:bg-[#13ec5b] group-hover:text-[#112217] text-[#92c9a4] flex items-center justify-center transition-colors mb-4 shadow-lg">
        <span className="material-symbols-outlined" style={{ fontSize: 40 }}>add</span>
      </div>
      <h3 className="text-white font-bold text-xl group-hover:text-[#13ec5b] transition-colors">Add New Track</h3>
      <p className="text-[#92c9a4] text-sm mt-2">Click to add product</p>
    </div>
  );
}