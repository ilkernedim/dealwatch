'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) {
        const txt = await res.text();
        setError(txt || "Could not register.");
      } else {
        router.push("/login");
      }
    } catch (error) {
      setError("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050b07] font-display text-white selection:bg-[#13ec5b] selection:text-[#112217]">
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#112217] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 -left-40 w-96 h-96 bg-[#13ec5b] rounded-full blur-[150px]"></div>
            <div className="absolute bottom-0 -right-40 w-96 h-96 bg-[#13ec5b] rounded-full blur-[150px]"></div>
        </div>
        <div className="relative z-10 p-16 flex flex-col justify-between h-full">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-[#13ec5b] rounded-xl flex items-center justify-center text-[#112217]">
               <span className="material-symbols-outlined font-bold">monitoring</span>
             </div>
             <span className="text-xl font-bold tracking-tight">DealWatch</span>
          </div>
          <div className="max-w-md">
            <h1 className="text-5xl font-black mb-6 leading-tight">
              Join <br/><span className="text-[#13ec5b]">Us.</span>
            </h1>
            <p className="text-[#92c9a4] text-lg">Create your account and start saving immediately.</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-[#5a7a66]">
            <span>© 2025 DealWatch</span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-[#050b07]">
        <div className="w-full max-w-[440px] space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-[#92c9a4]">Enter your details to register.</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#92c9a4] ml-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe"
                className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl p-4 outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] transition-all" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#92c9a4] ml-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com"
                className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl p-4 outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] transition-all" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#92c9a4] ml-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl p-4 outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] transition-all" required />
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#13ec5b] hover:bg-[#0fd650] text-[#050b07] font-bold text-lg py-4 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? 'Creating...' : 'Register'}
            </button>
          </form>

          <div className="text-center">
            <p className="text-[#5a7a66] text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-[#13ec5b] font-bold hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}