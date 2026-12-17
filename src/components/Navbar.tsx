"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  GraduationCap,
  Images,
  LayoutGrid,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";
import { SCHOOL_THEMES } from "@/data/schoolData";
import type { SchoolThemeId } from "@/types/hub";

interface NavbarProps {
  isAuthenticated: boolean;
  adminEmail: string | null;
  isAdminMode: boolean;
  isDarkMode: boolean;
  schoolTheme: SchoolThemeId;
  isSavingTheme: boolean;
  supabaseEnabled: boolean;
  onSelectSchoolTheme: (theme: SchoolThemeId) => void;
  onSaveDefaultTheme: (theme: SchoolThemeId) => Promise<void>;
  onToggleTheme: () => void;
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
  isDarkMode,
  schoolTheme,
  isSavingTheme,
  supabaseEnabled,
  onSelectSchoolTheme,
  onSaveDefaultTheme,
  onToggleTheme,
  onToggleAdminMode,
  onOpenLogin,
  onLogout,
  onOpenMobileSidebar,
}: NavbarProps) {
  const [clockText, setClockText] = useState<string>("กำลังโหลดเวลา...");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);

  const activeThemeObj =
    SCHOOL_THEMES.find((t) => t.id === schoolTheme) || SCHOOL_THEMES[0];

  useEffect(() => {
    if (!themeMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(e.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [themeMenuOpen]);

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
    <header className="sticky top-0 z-40 glass-nav border-b border-purple-200/60 dark:border-white/15">
      <div className="w-full px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between min-h-[68px] py-2.5 gap-3">
          {/* Left: Mobile Sidebar Trigger + Brand Logo & School Name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={onOpenMobileSidebar}
              type="button"
              aria-label="เปิดเมนูด้านซ้าย"
              className="lg:hidden flex-shrink-0 p-2 rounded-xl text-purple-800 dark:text-pink-200 bg-purple-50/80 dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 border border-purple-200/70 dark:border-white/15 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#top" className="flex items-center gap-3 min-w-0 group">
            <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-white/95 p-0.5 shadow-md shadow-purple-900/10 border border-purple-100 dark:border-white/25 flex items-center justify-center group-hover:scale-105 transition-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/school-logo.png"
                alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="truncate">
              <h1 className="font-heading font-bold text-sm sm:text-base text-purple-950 dark:text-white leading-tight truncate">
                โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-white/65 font-medium truncate">
                สพป.จันทบุรี เขต 1{" "}
                <span className="text-pink-500 dark:text-pink-400 mx-1">•</span>
                <span className="text-purple-700 dark:text-pink-200 font-semibold">
                  {clockText}
                </span>
              </p>
            </div>
          </a>
          </div>

          {/* Desktop Center Status Pill (Liquid Glass) */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 dark:bg-white/[0.08] border border-purple-200/70 dark:border-white/15 shadow-xs backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" />
            <span className="text-xs font-heading font-semibold text-purple-900 dark:text-white">
              โรงเรียนวิถีพุทธ
            </span>
            <span className="text-pink-400">•</span>
            <span className="text-xs font-heading text-slate-600 dark:text-white/75">
              “สร้างคนดีเหนือสิ่งอื่นใด”
            </span>
          </div>

          {/* Right Controls: School Theme Picker + Light/Dark Toggle + Admin Mode / Auth & Mobile Menu */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* School Color Theme Picker Dropdown */}
            <div ref={themeMenuRef} className="relative">
              <button
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                type="button"
                aria-label="เปลี่ยนธีมสีโรงเรียน"
                title={`ธีมสีปัจจุบัน: ${activeThemeObj.name}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-heading font-medium border border-purple-200/80 dark:border-white/20 bg-white/75 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/20 shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <span className="flex items-center -space-x-1">
                  <span
                    className="w-3 h-3 rounded-full border border-white/80 shadow-xs"
                    style={{ backgroundColor: activeThemeObj.swatchPrimary }}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-white/80 shadow-xs"
                    style={{ backgroundColor: activeThemeObj.swatchSecondary }}
                  />
                </span>
                <Palette className="w-3.5 h-3.5 text-purple-600 dark:text-pink-300 sm:hidden" />
                <span className="hidden md:inline">{activeThemeObj.name}</span>
              </button>

              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-3xl p-3 bg-white/95 dark:bg-[#160d29]/95 backdrop-blur-2xl border border-purple-200/80 dark:border-white/20 shadow-2xl shadow-purple-950/20 z-50">
                  <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-purple-100 dark:border-white/15">
                    <span className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-800 dark:text-white">
                      <Palette className="w-3.5 h-3.5 text-purple-600 dark:text-pink-300" />
                      เลือกธีมสีโรงเรียน ({SCHOOL_THEMES.length} แบบ)
                    </span>
                    <button
                      onClick={() => setThemeMenuOpen(false)}
                      type="button"
                      className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1 max-h-80 overflow-y-auto no-scrollbar">
                    {SCHOOL_THEMES.map((theme) => {
                      const selected = theme.id === schoolTheme;
                      return (
                        <button
                          key={theme.id}
                          onClick={() => onSelectSchoolTheme(theme.id)}
                          type="button"
                          className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-2xl text-left transition-all cursor-pointer ${
                            selected
                              ? "bg-purple-50 dark:bg-white/15 border border-purple-200 dark:border-white/25 shadow-xs"
                              : "hover:bg-slate-50 dark:hover:bg-white/10 border border-transparent"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-7 h-7 rounded-xl flex-shrink-0 shadow-sm border border-white/60"
                              style={{
                                background: `linear-gradient(135deg, ${theme.swatchPrimary} 0%, ${theme.swatchPrimary} 52%, ${theme.swatchSecondary} 52%, ${theme.swatchSecondary} 100%)`,
                              }}
                            />
                            <span className="min-w-0">
                              <span className="block font-heading text-xs font-bold text-slate-800 dark:text-white truncate">
                                {theme.name}
                              </span>
                              <span className="block text-[10px] text-slate-500 dark:text-white/65 truncate">
                                {theme.subtitle}
                              </span>
                            </span>
                          </span>
                          {selected && (
                            <span className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAdminMode && (
                    <div className="mt-2.5 pt-2.5 border-t border-purple-100 dark:border-white/15">
                      <button
                        onClick={async () => {
                          await onSaveDefaultTheme(schoolTheme);
                          setThemeMenuOpen(false);
                        }}
                        disabled={isSavingTheme}
                        type="button"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-sm disabled:opacity-60 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>
                          ตั้ง “{activeThemeObj.name}” เป็นธีมหลักของเว็บ
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Liquid Glass Light / Dark Mode Toggle */}
            <button
              onClick={onToggleTheme}
              type="button"
              aria-label="สลับโหมดสว่างและโหมดมืด"
              title={isDarkMode ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด Liquid Glass"}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-heading font-medium border border-purple-200/80 dark:border-white/20 bg-white/75 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-white dark:hover:bg-white/20 shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">โหมดมืด</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-purple-600" />
                  <span className="hidden sm:inline">โหมดสว่าง</span>
                </>
              )}
            </button>

            {supabaseEnabled && !isAuthenticated ? (
              <button
                onClick={onOpenLogin}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-heading font-medium border transition-all bg-white/70 dark:bg-white/10 text-slate-700 dark:text-white border-purple-200/80 dark:border-white/20 hover:bg-purple-50 dark:hover:bg-white/20 hover:text-purple-800 cursor-pointer"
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
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-heading font-medium border transition-all cursor-pointer ${
                    isAdminMode
                      ? "bg-amber-100 dark:bg-amber-500/25 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-400/50 shadow-sm"
                      : "bg-white/70 dark:bg-white/10 text-slate-700 dark:text-white border-purple-200/80 dark:border-white/20 hover:bg-white dark:hover:bg-white/20"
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
                    className="p-2 rounded-full text-slate-500 dark:text-white/75 hover:text-rose-600 dark:hover:text-rose-300 bg-white/70 dark:bg-white/10 hover:bg-rose-50 dark:hover:bg-rose-500/20 border border-purple-200/80 dark:border-white/20 transition-colors cursor-pointer"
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
          <div className="lg:hidden pb-3 pt-2 border-t border-purple-100/70 dark:border-white/15">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <Images className="w-4 h-4 text-pink-600 dark:text-pink-300" /> ภาพกิจกรรม
              </a>
              <a
                href="#identity"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-300" /> อัตลักษณ์โรงเรียน
              </a>
              <a
                href="#digital-hub"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <LayoutGrid className="w-4 h-4 text-purple-700 dark:text-purple-300" /> ศูนย์รวมระบบ
              </a>
              <a
                href="#history"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <BookOpen className="w-4 h-4 text-purple-700 dark:text-purple-300" /> ประวัติโรงเรียน
              </a>
              <a
                href="#directors"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <Award className="w-4 h-4 text-purple-700 dark:text-purple-300" /> ทำเนียบผู้บริหาร
              </a>
              <a
                href="#staff"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <GraduationCap className="w-4 h-4 text-pink-600 dark:text-pink-300" /> ทำเนียบครูและบุคลากร
              </a>
              <a
                href="#board"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <Users className="w-4 h-4 text-purple-700 dark:text-purple-300" /> คณะกรรมการสถานศึกษา
              </a>
              <a
                href="#location"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-heading font-medium bg-purple-50/80 dark:bg-white/10 text-purple-900 dark:text-white"
              >
                <MapPin className="w-4 h-4 text-pink-600 dark:text-pink-300" /> ที่ตั้งและแผนที่
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
