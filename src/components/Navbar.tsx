"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Images,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

interface NavbarProps {
  isAuthenticated: boolean;
  adminEmail: string | null;
  isAdminMode: boolean;
  supabaseEnabled: boolean;
  onToggleAdminMode: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenMobileSidebar: () => void;
}

const THAI_MONTHS = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

export function Navbar({
  isAuthenticated,
  adminEmail,
  isAdminMode,
  supabaseEnabled,
  onToggleAdminMode,
  onOpenLogin,
  onLogout,
  onOpenMobileSidebar,
}: NavbarProps) {
  const [clockText, setClockText] = useState<string>("กำลังโหลดเวลา...");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const d = now.getDate();
      const m = THAI_MONTHS[now.getMonth()];
      const y = now.getFullYear() + 543;
      const t = now.toLocaleTimeString("th-TH", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setClockText(`${d} ${m} ${y} | ${t} น.`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-purple-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[68px] py-2.5 gap-3">
          {/* Left: Mobile Sidebar Trigger + Brand Logo & School Name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onOpenMobileSidebar}
              type="button"
              aria-label="เปิดเมนูด้านซ้าย"
              className="lg:hidden flex-shrink-0 p-2 rounded-xl text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200/70 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#top" className="flex items-center gap-3 min-w-0 group">
            <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-900 via-purple-700 to-pink-600 p-0.5 shadow-md shadow-purple-900/20 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full rounded-xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="navPink"
                    x1="0"
                    y1="0"
                    x2="64"
                    y2="64"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FCE7F3" />
                    <stop offset="50%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 6L52 14V30C52 43.5 43.2 54.6 32 58C20.8 54.6 12 43.5 12 30V14L32 6Z"
                  stroke="url(#navPink)"
                  strokeWidth="2.5"
                  fill="rgba(59, 7, 100, 0.72)"
                />
                <path
                  d="M20 38C20 38 25 35 32 38C39 35 44 38 44 38V24C44 24 39 21 32 24C25 21 20 24 20 24V38Z"
                  stroke="url(#navPink)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M32 24V38" stroke="url(#navPink)" strokeWidth="2" />
                <path
                  d="M32 11L34 15.8L39 17.8L34 19.8L32 24.5L30 19.8L25 17.8L30 15.8L32 11Z"
                  fill="url(#navPink)"
                />
              </svg>
            </div>
            <div className="truncate">
              <h1 className="font-heading font-bold text-sm sm:text-base text-purple-950 leading-tight truncate">
                โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">
                สพป.จันทบุรี เขต 1{" "}
                <span className="text-pink-500 mx-1">•</span>
                <span className="text-purple-700 font-semibold">
                  {clockText}
                </span>
              </p>
            </div>
          </a>
          </div>

          {/* Desktop Quick Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/70">
            <a
              href="#gallery"
              className="px-3 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              ภาพกิจกรรม
            </a>
            <a
              href="#identity"
              className="px-3 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              อัตลักษณ์
            </a>
            <a
              href="#digital-hub"
              className="px-3.5 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              ศูนย์รวมระบบ
            </a>
            <a
              href="#history"
              className="px-3.5 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              ประวัติโรงเรียน
            </a>
            <a
              href="#directors"
              className="px-3.5 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              ทำเนียบผู้บริหาร
            </a>
            <a
              href="#board"
              className="px-3.5 py-1.5 rounded-xl text-xs font-heading font-medium text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-sm transition-all"
            >
              คณะกรรมการสถานศึกษา
            </a>
          </nav>

          {/* Right Controls: Admin Mode / Auth & Mobile Menu */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {supabaseEnabled && !isAuthenticated ? (
              <button
                onClick={onOpenLogin}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-heading font-medium border transition-all bg-slate-100 text-slate-700 border-slate-200 hover:bg-purple-50 hover:text-purple-800 hover:border-purple-200 cursor-pointer"
                title="เข้าสู่ระบบผู้ดูแลระบบ (Supabase Auth)"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">เข้าสู่ระบบแอดมิน</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={onToggleAdminMode}
                  type="button"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-heading font-medium border transition-all cursor-pointer ${
                    isAdminMode
                      ? "bg-amber-100 text-amber-900 border-amber-300 shadow-sm"
                      : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                  }`}
                  title={
                    adminEmail
                      ? `ผู้ดูแลระบบ: ${adminEmail}`
                      : "สลับโหมดผู้ดูแลระบบเพื่อเพิ่ม แก้ไข หรือลบระบบดิจิทัล"
                  }
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">โหมดผู้ดูแล</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isAdminMode
                        ? "bg-amber-500 animate-pulse"
                        : "bg-slate-400"
                    }`}
                  />
                </button>
                {supabaseEnabled && isAuthenticated && (
                  <button
                    onClick={onLogout}
                    type="button"
                    title="ออกจากระบบผู้ดูแล"
                    className="p-2 rounded-xl text-slate-500 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 border border-slate-200 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              aria-label="เปิดเมนู"
              className="lg:hidden p-2 rounded-xl text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200/70 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-3 pt-1 border-t border-purple-100/70">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <Images className="w-4 h-4 text-pink-600" /> ภาพกิจกรรม
              </a>
              <a
                href="#identity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <Sparkles className="w-4 h-4 text-pink-600" /> อัตลักษณ์โรงเรียน
              </a>
              <a
                href="#digital-hub"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <LayoutGrid className="w-4 h-4 text-purple-700" /> ศูนย์รวมระบบ
              </a>
              <a
                href="#history"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <BookOpen className="w-4 h-4 text-purple-700" /> ประวัติโรงเรียน
              </a>
              <a
                href="#directors"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <Award className="w-4 h-4 text-purple-700" /> ทำเนียบผู้บริหาร
              </a>
              <a
                href="#board"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/70 text-purple-900"
              >
                <Users className="w-4 h-4 text-purple-700" />{" "}
                คณะกรรมการสถานศึกษา
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
