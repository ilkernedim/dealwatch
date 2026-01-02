'use client';

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError("Invalid email or password.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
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
              Control Your <br/>
              <span className="text-[#13ec5b]">Expenses.</span>
            </h1>
            <p className="text-[#92c9a4] text-lg leading-relaxed">
              Track your favorite products, get instant notifications on price drops, and shop at the right time.
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-[#5a7a66]">
            <span>© 2025 DealWatch</span>
            <span className="w-1 h-1 bg-[#5a7a66] rounded-full"></span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-[#050b07]">
        <div className="w-full max-w-[440px] space-y-8">
          
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-[#92c9a4]">Login to your account to continue tracking.</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-500 text-sm font-medium animate-pulse">
              <span className="material-symbols-outlined text-[20px]">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#92c9a4] ml-1">Email</label>
              <div className="relative group">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl p-4 outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] transition-all placeholder:text-[#2d4a38]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between ml-1">
                <label className="text-sm font-bold text-[#92c9a4]">Password</label>
                <Link href="#" className="text-xs text-[#13ec5b] hover:underline font-medium">Forgot Password?</Link>
              </div>
              <div className="relative group">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#112217] border border-[#23482f] text-white rounded-xl p-4 outline-none focus:border-[#13ec5b] focus:ring-1 focus:ring-[#13ec5b] transition-all placeholder:text-[#2d4a38]"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#13ec5b] hover:bg-[#0fd650] text-[#050b07] font-bold text-lg py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(19,236,91,0.2)]"
            >
              {loading ? (
                <span className="material-symbols-outlined animate-spin">sync</span>
              ) : (
                <>
                  <span>Login</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>

          </form>

          <div className="text-center">
            <p className="text-[#5a7a66] text-sm">
              Don't have an account?{' '}
              <Link href="/signup" className="text-[#13ec5b] font-bold hover:underline transition-colors">
                Sign Up Now
              </Link>
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}