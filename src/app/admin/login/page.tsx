"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Lock, Mail } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabaseConfigured = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError(
        "ยังไม่ได้ตั้งค่า NEXT_PUBLIC_SUPABASE_URL และ NEXT_PUBLIC_SUPABASE_ANON_KEY ในไฟล์ .env.local"
      );
      return;
    }

    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-950 via-purple-900 to-pink-800 px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-pink-200/40 p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white p-1.5 border border-purple-100 shadow-lg flex items-center justify-center mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/school-logo.png"
              alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="font-heading text-xl font-bold text-purple-950">
            เข้าสู่ระบบผู้ดูแลระบบ
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            PONGRAD DIGITAL HUB • โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
          </p>
        </div>

        {!supabaseConfigured && (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
            <strong>หมายเหตุ:</strong> ขณะนี้ยังไม่ได้เชื่อมต่อ Supabase
            (ยังไม่มีค่าใน <code>.env.local</code>) สามารถกลับไปใช้งานหน้าหลักในโหมดทดสอบได้ทันที
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
              อีเมลผู้ดูแลระบบ
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@pongrad.ac.th"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
              รหัสผ่าน
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !supabaseConfigured}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-heading font-semibold text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-md disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>เข้าสู่ระบบ</span>
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-heading font-medium text-purple-700 hover:text-purple-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> กลับสู่หน้าหลัก PONGRAD
            DIGITAL HUB
          </Link>
        </div>
      </div>
    </div>
  );
}
