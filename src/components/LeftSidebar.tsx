"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUp,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Cpu,
  ExternalLink,
  Eye,
  GraduationCap,
  Home,
  Images,
  LogIn,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Type,
  Users,
  X,
} from "lucide-react";
import { getSchoolAgeYears } from "@/lib/schoolYear";
import type { HubProject } from "@/types/hub";
import { ProjectIcon } from "./ProjectIcon";

interface LeftSidebarProps {
  projects: HubProject[];
  staffCount: number;
  boardCount: number;
  studentCount: number;
  visitorCount: number | null;
  isAuthenticated: boolean;
  isAdminMode: boolean;
  supabaseEnabled: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleAdminMode: () => void;
  onOpenLogin: () => void;
  onNotify: (message: string, type?: "success" | "info" | "error") => void;
}

interface NavItem {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export function LeftSidebar({
  projects,
  staffCount,
  boardCount,
  studentCount,
  visitorCount,
  isAuthenticated,
  isAdminMode,
  supabaseEnabled,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onToggleAdminMode,
  onOpenLogin,
  onNotify,
}: LeftSidebarProps) {
  const [activeId, setActiveId] = useState<string>("top");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [quickQuery, setQuickQuery] = useState("");
  const [appsExpanded, setAppsExpanded] = useState(false);
  const [fontScale, setFontScale] = useState<"sm" | "md" | "lg">("md");
  const [copiedLink, setCopiedLink] = useState(false);

  const navItems: NavItem[] = useMemo(
    () => [
      {
        id: "top",
        label: "หน้าแรก",
        subtitle: "ภาพรวมและสถิติโรงเรียน",
        icon: Home,
      },
      {
        id: "gallery",
        label: "ภาพกิจกรรม",
        subtitle: "สไลด์ภาพบรรยากาศ",
        icon: Images,
      },
      {
        id: "identity",
        label: "อัตลักษณ์โรงเรียน",
        subtitle: "ปณิธาน วิสัยทัศน์ วิถีพุทธ",
        icon: Sparkles,
      },
      {
        id: "digital-hub",
        label: "ศูนย์รวมระบบดิจิทัล",
        subtitle: `${projects.length} เว็บแอปและเครื่องมือ`,
        icon: Cpu,
        badge: String(projects.length),
      },
      {
        id: "history",
        label: "ประวัติโรงเรียน",
        subtitle: `${getSchoolAgeYears()} ปี • 11 ช่วงเวลา`,
        icon: BookOpen,
        badge: "11",
      },
      {
        id: "directors",
        label: "ทำเนียบผู้บริหาร",
        subtitle: "พ.ศ. 2467 – ปัจจุบัน",
        icon: Award,
        badge: "17",
      },
      {
        id: "staff",
        label: "ทำเนียบครูและบุคลากร",
        subtitle: `ครู ${staffCount} ท่าน • นักเรียน ${studentCount} คน`,
        icon: GraduationCap,
        badge: String(staffCount),
      },
      {
        id: "board",
        label: "คณะกรรมการสถานศึกษา",
        subtitle: `ชุดปัจจุบัน ${boardCount} ท่าน`,
        icon: Users,
        badge: String(boardCount),
      },
      {
        id: "location",
        label: "ที่ตั้งและแผนที่",
        subtitle: "Google Maps • ต.พลับพลา",
        icon: MapPin,
      },
    ],
    [projects.length, staffCount, boardCount, studentCount]
  );

  // Track active section + reading scroll progress
  useEffect(() => {
    const ids = [
      "top",
      "gallery",
      "identity",
      "digital-hub",
      "history",
      "directors",
      "staff",
      "board",
      "location",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0;
      setScrollProgress((prev) => (prev === pct ? prev : pct));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (elements.length > 0 && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveId(visible[0].target.id);
          }
        },
        { rootMargin: "-18% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
      );
      elements.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  // Apply root font size scale for accessibility
  useEffect(() => {
    const root = document.documentElement;
    if (fontScale === "sm") root.style.fontSize = "14.5px";
    else if (fontScale === "lg") root.style.fontSize = "17.5px";
    else root.style.fontSize = "16px";
    return () => {
      root.style.fontSize = "";
    };
  }, [fontScale]);

  const filteredNav = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return navItems;
    return navItems.filter(
      (n) =>
        n.label.toLowerCase().includes(q) ||
        n.subtitle.toLowerCase().includes(q)
    );
  }, [navItems, quickQuery]);

  const filteredApps = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return projects.slice(0, 6);
    return projects.filter(
      (p) =>
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [projects, quickQuery]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      onNotify("คัดลอกลิงก์เว็บไซต์ PONGRAD DIGITAL HUB แล้วครับ", "success");
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onNotify("ไม่สามารถคัดลอกลิงก์อัตโนมัติได้", "info");
    }
  };

  const renderSidebarBody = (isCompact: boolean, closeOnClick: boolean) => (
    <div className="flex flex-col h-full bg-gradient-to-b from-white/70 via-purple-50/35 to-pink-50/40 dark:from-[#160d29]/85 dark:via-[#110a21]/85 dark:to-[#1a0c26]/85">
      {/* Top Brand + Reading Progress Card */}
      {!isCompact ? (
        <div className="p-3 pb-1.5">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-3 text-white shadow-lg shadow-purple-900/20 border border-pink-400/30">
            <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-pink-400/25 blur-xl pointer-events-none" />
            <div className="relative flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/95 p-0.5 shadow-sm flex-shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/school-logo.png"
                    alt="ตราโรงเรียนวัดโป่งแรด"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-heading font-semibold uppercase tracking-wider text-pink-200">
                      DIGITAL COMMAND
                    </span>
                  </div>
                  <p className="font-heading text-sm font-bold truncate mt-0.5">
                    PONGRAD HUB
                  </p>
                </div>
              </div>
              {!closeOnClick && (
                <button
                  onClick={onToggleCollapse}
                  type="button"
                  title="ย่อแถบเมนูด้านซ้าย"
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-pink-100 transition-colors cursor-pointer"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
              {closeOnClick && (
                <button
                  onClick={onCloseMobile}
                  type="button"
                  aria-label="ปิดเมนู"
                  className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Reading Progress */}
            <div className="mt-2.5 pt-2 border-t border-white/15">
              <div className="flex items-center justify-between text-[10px] text-purple-100/90 font-heading mb-1">
                <span>ความคืบหน้าการอ่าน</span>
                <span className="font-bold text-pink-200">
                  {scrollProgress}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-purple-950/60 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-300 via-fuchsia-300 to-emerald-300 transition-all duration-200"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Search Filter */}
          <div className="relative mt-2.5">
            <Search className="w-3.5 h-3.5 text-purple-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="ค้นหาเมนูหรือระบบด่วน..."
              className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-white/80 dark:bg-white/[0.08] text-xs text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-white/45 border border-purple-100 dark:border-white/15 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/15 focus:outline-none shadow-xs"
            />
            {quickQuery && (
              <button
                onClick={() => setQuickQuery("")}
                type="button"
                aria-label="ล้างคำค้นหา"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-2.5 flex flex-col items-center gap-2 border-b border-purple-100">
          <button
            onClick={onToggleCollapse}
            type="button"
            title="ขยายแถบเมนูด้านซ้าย"
            className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-800 to-pink-600 text-white shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            <PanelLeftOpen className="w-5 h-5" />
          </button>
          <span className="text-[10px] font-heading font-bold text-purple-700">
            {scrollProgress}%
          </span>
        </div>
      )}

      {/* Scrollable Menu + Quick Launch Apps (hidden scrollbar) */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-1.5 space-y-2.5">
        {/* Section Links */}
        <div className="space-y-1">
          {!isCompact && (
            <p className="px-2.5 pb-0.5 text-[10px] font-heading font-semibold uppercase tracking-wider text-purple-400">
              นำทางหน้าเว็บไซต์
            </p>
          )}
          {filteredNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveId(item.id);
                  if (closeOnClick) onCloseMobile();
                }}
                title={isCompact ? item.label : undefined}
                className={`group relative flex items-center ${
                  isCompact ? "justify-center p-2" : "justify-between px-2.5 py-2"
                } rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 text-white shadow-md shadow-purple-700/20 scale-[1.01]"
                    : "text-slate-700 dark:text-white/80 hover:bg-white/80 dark:hover:bg-white/10 hover:text-purple-800 dark:hover:text-white hover:shadow-xs border border-transparent hover:border-purple-100 dark:hover:border-white/15"
                }`}
              >
                {/* Left Active Glow Bar */}
                {isActive && !isCompact && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-pink-200" />
                )}

                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? "bg-white/20 text-pink-100"
                        : "bg-purple-50 text-purple-700 group-hover:bg-pink-50 group-hover:text-pink-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  {!isCompact && (
                    <span className="min-w-0">
                      <span className="block font-heading text-xs font-semibold truncate leading-tight">
                        {item.label}
                      </span>
                      <span
                        className={`block text-[10px] truncate leading-tight mt-0.5 ${
                          isActive ? "text-pink-100/90" : "text-slate-400"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                  )}
                </span>

                {!isCompact && item.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-heading font-bold flex-shrink-0 ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-purple-100/80 text-purple-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </div>

        {/* Collapsible Quick Launch Digital Apps */}
        {!isCompact && (
          <div className="rounded-2xl bg-white/75 dark:bg-white/[0.06] border border-purple-100 dark:border-white/15 p-2.5 shadow-xs backdrop-blur-md">
            <button
              onClick={() => setAppsExpanded((v) => !v)}
              type="button"
              className="w-full flex items-center justify-between px-1.5 py-1 text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold text-purple-900 dark:text-pink-200">
                <Rocket className="w-3.5 h-3.5 text-pink-600" />
                ทางลัดระบบดิจิทัล
              </span>
              <ChevronDown
                className={`w-4 h-4 text-purple-500 transition-transform duration-200 ${
                  appsExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {appsExpanded && (
              <div className="mt-2 space-y-1">
                {filteredApps.length === 0 ? (
                  <p className="text-[11px] text-slate-400 text-center py-2">
                    ไม่พบระบบที่ค้นหา
                  </p>
                ) : (
                  filteredApps.map((app) => {
                    const hasUrl = Boolean(
                      app.url && app.url !== "#" && app.url.trim() !== ""
                    );
                    const statusDot =
                      app.status === "active"
                        ? "bg-emerald-500"
                        : app.status === "ready"
                        ? "bg-sky-500"
                        : "bg-amber-500";

                    if (hasUrl) {
                      return (
                        <a
                          key={app.id}
                          href={app.url}
                          target={
                            app.url.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            app.url.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="group flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl hover:bg-purple-50 transition-colors"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <ProjectIcon
                              name={app.icon}
                              className="w-3.5 h-3.5 text-purple-600 flex-shrink-0"
                            />
                            <span className="text-[11px] font-heading font-medium text-slate-700 group-hover:text-purple-800 truncate">
                              {app.code}
                            </span>
                          </span>
                          <span className="flex items-center gap-1.5 flex-shrink-0">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${statusDot}`}
                            />
                            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-pink-600" />
                          </span>
                        </a>
                      );
                    }

                    return (
                      <a
                        key={app.id}
                        href="#digital-hub"
                        onClick={() => {
                          if (closeOnClick) onCloseMobile();
                        }}
                        className="group flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl hover:bg-purple-50 transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <ProjectIcon
                            name={app.icon}
                            className="w-3.5 h-3.5 text-purple-500 flex-shrink-0"
                          />
                          <span className="text-[11px] font-heading font-medium text-slate-600 group-hover:text-purple-800 truncate">
                            {app.code}
                          </span>
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusDot}`}
                        />
                      </a>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Interactive Utility Dock */}
      <div className="p-3 border-t border-purple-100 dark:border-white/15 bg-white/75 dark:bg-white/[0.05] space-y-2.5 backdrop-blur-md">
        {!isCompact ? (
          <>
            {/* Font Size & Visitor Pill Row */}
            <div className="flex items-center justify-between gap-2">
              <div
                className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-purple-50 border border-purple-100"
                title="ปรับขนาดตัวอักษร"
              >
                <Type className="w-3.5 h-3.5 text-purple-600 mx-1" />
                {(
                  [
                    { key: "sm", label: "ก-" },
                    { key: "md", label: "ก" },
                    { key: "lg", label: "ก+" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setFontScale(opt.key)}
                    type="button"
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-heading font-semibold transition-all cursor-pointer ${
                      fontScale === opt.key
                        ? "bg-purple-700 text-white shadow-xs"
                        : "text-purple-700 hover:bg-purple-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleShare}
                  type="button"
                  title="คัดลอกลิงก์เว็บไซต์"
                  className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href="#top"
                  onClick={() => {
                    if (closeOnClick) onCloseMobile();
                  }}
                  title="กลับขึ้นด้านบนสุด"
                  className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Live Visitor Counter Mini Bar */}
            <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-50/90 to-pink-50/90 dark:from-white/[0.08] dark:to-pink-500/10 border border-purple-100 dark:border-white/15 text-[11px] font-heading">
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-white/75">
                <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ผู้เข้าชมเว็บไซต์
              </span>
              <span className="font-bold text-purple-900 dark:text-pink-200">
                {visitorCount !== null
                  ? `${visitorCount.toLocaleString("th-TH")} ครั้ง`
                  : "..."}
              </span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1.5">
            <button
              onClick={handleShare}
              type="button"
              title="คัดลอกลิงก์เว็บไซต์"
              className="p-2.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
            <a
              href="#top"
              title="กลับขึ้นด้านบน"
              className="p-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Admin Action Button */}
        {supabaseEnabled && !isAuthenticated ? (
          <button
            onClick={() => {
              if (closeOnClick) onCloseMobile();
              onOpenLogin();
            }}
            type="button"
            title="เข้าสู่ระบบผู้ดูแลระบบ"
            className={`w-full flex items-center justify-center gap-2 ${
              isCompact ? "p-2.5" : "px-3 py-2.5"
            } rounded-2xl text-xs font-heading font-semibold text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-sm transition-all cursor-pointer`}
          >
            <LogIn className="w-4 h-4 flex-shrink-0" />
            {!isCompact && <span>เข้าสู่ระบบแอดมิน</span>}
          </button>
        ) : (
          <button
            onClick={() => {
              if (closeOnClick) onCloseMobile();
              onToggleAdminMode();
            }}
            type="button"
            title="สลับโหมดผู้ดูแลระบบ"
            className={`w-full flex items-center justify-center gap-2 ${
              isCompact ? "p-2.5" : "px-3 py-2.5"
            } rounded-2xl text-xs font-heading font-semibold border transition-all cursor-pointer ${
              isAdminMode
                ? "bg-amber-100 text-amber-900 border-amber-300 shadow-xs"
                : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
            }`}
          >
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            {!isCompact && (
              <span>{isAdminMode ? "ปิดโหมดผู้ดูแล" : "เปิดโหมดผู้ดูแล"}</span>
            )}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Floating Fixed Rounded Left Sidebar (Liquid Glass iOS 2026) */}
      <aside
        className={`hidden lg:flex flex-col fixed top-[80px] left-3 bottom-3 rounded-[28px] overflow-hidden liquid-glass glass-noise transition-all duration-300 z-30 ${
          collapsed ? "w-[74px]" : "w-[272px]"
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile / Tablet Slide-over Rounded Left Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex p-2.5"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
          />
          <aside className="relative w-[290px] max-w-[85vw] h-full rounded-3xl shadow-2xl flex flex-col border border-purple-200/80 z-10 overflow-hidden bg-white">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
