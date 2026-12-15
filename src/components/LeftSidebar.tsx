"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Cpu,
  Home,
  Images,
  LogIn,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

interface LeftSidebarProps {
  projectCount: number;
  isAuthenticated: boolean;
  isAdminMode: boolean;
  supabaseEnabled: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleAdminMode: () => void;
  onOpenLogin: () => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export function LeftSidebar({
  projectCount,
  isAuthenticated,
  isAdminMode,
  supabaseEnabled,
  mobileOpen,
  onCloseMobile,
  onToggleAdminMode,
  onOpenLogin,
}: LeftSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");

  const navItems: NavItem[] = [
    { id: "top", label: "หน้าแรก", icon: Home },
    { id: "gallery", label: "ภาพกิจกรรม", icon: Images },
    { id: "identity", label: "อัตลักษณ์โรงเรียน", icon: Sparkles },
    {
      id: "digital-hub",
      label: "ศูนย์รวมระบบดิจิทัล",
      icon: Cpu,
      badge: String(projectCount),
    },
    { id: "history", label: "ประวัติโรงเรียน", icon: BookOpen, badge: "11" },
    { id: "directors", label: "ทำเนียบผู้บริหาร", icon: Award, badge: "17" },
    { id: "board", label: "คณะกรรมการสถานศึกษา", icon: Users, badge: "9" },
  ];

  // Track currently visible section while scrolling
  useEffect(() => {
    const ids = [
      "top",
      "gallery",
      "identity",
      "digital-hub",
      "history",
      "directors",
      "board",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const renderLinks = (isCompact: boolean, closeOnClick: boolean) => (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
      {!isCompact && (
        <p className="px-3 pb-1.5 text-[10px] font-heading font-semibold uppercase tracking-wider text-purple-400">
          เมนูหลักเว็บไซต์
        </p>
      )}
      {navItems.map((item) => {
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
            className={`group flex items-center ${
              isCompact ? "justify-center px-2" : "justify-between px-3"
            } py-2.5 rounded-2xl text-xs font-heading font-medium transition-all ${
              isActive
                ? "bg-gradient-to-r from-purple-700 to-pink-600 text-white shadow-md shadow-purple-700/20"
                : "text-slate-700 hover:bg-purple-50 hover:text-purple-800"
            }`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Icon
                className={`w-4 h-4 flex-shrink-0 ${
                  isActive
                    ? "text-pink-200"
                    : "text-purple-600 group-hover:text-pink-600"
                }`}
              />
              {!isCompact && <span className="truncate">{item.label}</span>}
            </span>

            {!isCompact && item.badge && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-purple-100/80 text-purple-700"
                }`}
              >
                {item.badge}
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );

  const renderFooterAction = (isCompact: boolean, closeOnClick: boolean) => (
    <div className="p-3 border-t border-purple-100 space-y-2">
      {!isCompact && (
        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 p-3">
          <p className="text-[11px] font-heading font-bold text-purple-900">
            โรงเรียนวิถีพุทธ
          </p>
          <p className="text-[10px] text-slate-600 mt-0.5">
            “สร้างคนดีเหนือสิ่งอื่นใด”
          </p>
        </div>
      )}

      {supabaseEnabled && !isAuthenticated ? (
        <button
          onClick={() => {
            if (closeOnClick) onCloseMobile();
            onOpenLogin();
          }}
          type="button"
          title="เข้าสู่ระบบผู้ดูแลระบบ"
          className={`w-full flex items-center ${
            isCompact ? "justify-center px-2" : "justify-center gap-2 px-3"
          } py-2.5 rounded-2xl text-xs font-heading font-semibold text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors cursor-pointer`}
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
          className={`w-full flex items-center ${
            isCompact ? "justify-center px-2" : "justify-center gap-2 px-3"
          } py-2.5 rounded-2xl text-xs font-heading font-semibold border transition-colors cursor-pointer ${
            isAdminMode
              ? "bg-amber-100 text-amber-900 border-amber-300"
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
  );

  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <aside
        className={`hidden lg:flex flex-col flex-shrink-0 sticky top-[68px] h-[calc(100vh-68px)] bg-white/95 backdrop-blur-md border-r border-purple-100 shadow-sm transition-all duration-300 z-30 ${
          collapsed ? "w-[74px]" : "w-64"
        }`}
      >
        {/* Collapse Toggle Header */}
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "justify-between"
          } px-3.5 py-3 border-b border-purple-100/80`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-700 to-pink-500 flex-shrink-0" />
              <span className="font-heading text-xs font-bold text-purple-950 truncate">
                PONGRAD HUB MENU
              </span>
            </div>
          )}
          <button
            onClick={() => setCollapsed((c) => !c)}
            type="button"
            title={collapsed ? "ขยายเมนูด้านซ้าย" : "ย่อเมนูด้านซ้าย"}
            className="p-1.5 rounded-xl text-purple-700 hover:bg-purple-50 border border-transparent hover:border-purple-200 transition-colors cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {renderLinks(collapsed, false)}
        {renderFooterAction(collapsed, false)}
      </aside>

      {/* Mobile / Tablet Slide-over Left Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
          />
          <aside className="relative w-72 max-w-[82vw] bg-white h-full shadow-2xl flex flex-col border-r border-purple-100 z-10">
            <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-purple-900 via-purple-800 to-pink-700 text-white">
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold truncate">
                  PONGRAD DIGITAL HUB
                </p>
                <p className="text-[11px] text-pink-200 truncate">
                  โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
                </p>
              </div>
              <button
                onClick={onCloseMobile}
                type="button"
                aria-label="ปิดเมนูด้านซ้าย"
                className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {renderLinks(false, true)}
            {renderFooterAction(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
