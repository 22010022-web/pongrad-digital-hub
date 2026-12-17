"use client";

import { useMemo } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Cpu,
  ExternalLink,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  SearchX,
  Trash2,
  XCircle,
} from "lucide-react";
import { CATEGORIES, COLOR_STYLES } from "@/data/schoolData";
import type { HubProject, ProjectStatus } from "@/types/hub";
import { ProjectIcon } from "./ProjectIcon";

interface DigitalHubSectionProps {
  projects: HubProject[];
  currentCategory: string;
  searchQuery: string;
  isAdminMode: boolean;
  isSaving: boolean;
  onSelectCategory: (cat: string) => void;
  onSearchChange: (val: string) => void;
  onResetFilters: () => void;
  onOpenAddModal: () => void;
  onOpenEditModal: (project: HubProject) => void;
  onAskDelete: (project: HubProject) => void;
  onMoveProject: (project: HubProject, direction: "up" | "down") => void;
  onNotifyUnlinked: (code: string) => void;
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold bg-emerald-500/12 dark:bg-emerald-400/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/35 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        เปิดใช้งานแล้ว
      </span>
    );
  }
  if (status === "ready") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold bg-sky-500/12 dark:bg-sky-400/15 text-sky-700 dark:text-sky-300 border border-sky-400/35 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
        พร้อมใช้งาน
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold bg-amber-500/12 dark:bg-amber-400/15 text-amber-700 dark:text-amber-300 border border-amber-400/35 backdrop-blur-md">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
      กำลังพัฒนา
    </span>
  );
}

interface LiquidProjectCardProps {
  project: HubProject;
  index: number;
  totalCount: number;
  isAdminMode: boolean;
  canReorder: boolean;
  isSaving: boolean;
  onMoveProject: (project: HubProject, direction: "up" | "down") => void;
  onOpenEditModal: (project: HubProject) => void;
  onAskDelete: (project: HubProject) => void;
  onNotifyUnlinked: (code: string) => void;
}

function LiquidProjectCard({
  project: p,
  index,
  totalCount,
  isAdminMode,
  canReorder,
  isSaving,
  onMoveProject,
  onOpenEditModal,
  onAskDelete,
  onNotifyUnlinked,
}: LiquidProjectCardProps) {
  const pal = COLOR_STYLES[p.color] || COLOR_STYLES.purple;
  const hasRealUrl = Boolean(p.url && p.url !== "#" && p.url.trim() !== "");
  const isExternal = hasRealUrl && p.url.startsWith("http");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    el.style.setProperty("--mouse-x", `${pctX}%`);
    el.style.setProperty("--mouse-y", `${pctY}%`);

    const rotateY = (x / rect.width - 0.5) * 6;
    const rotateX = (y / rect.height - 0.5) * -6;
    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col rounded-[28px] p-5 sm:p-6 overflow-hidden glass-noise border border-white/75 dark:border-white/20 bg-gradient-to-br from-white/65 via-white/40 to-purple-100/25 dark:from-white/[0.11] dark:via-white/[0.04] dark:to-purple-500/[0.08] backdrop-blur-[22px] backdrop-saturate-[160%] shadow-[0_12px_34px_rgba(124,58,237,0.10),inset_0_1px_1.5px_rgba(255,255,255,0.92),inset_0_-1px_1px_rgba(236,72,153,0.12)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.42),inset_0_1px_1px_rgba(255,255,255,0.36),inset_0_-1px_1px_rgba(236,72,153,0.16)] transition-transform duration-300 ease-out"
    >
      {/* Dynamic Cursor Specular Glare */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(360px circle at var(--mouse-x, 25%) var(--mouse-y, 20%), rgba(255,255,255,0.5), rgba(168,85,247,0.10) 45%, transparent 72%)",
        }}
      />

      {/* Top Crisp Glass Rim Shine */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      {/* Distinct Left Vertical Luminous Accent Bar (Differentiates App Cards from Identity Cards) */}
      <div className="pointer-events-none absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full bg-gradient-to-b from-purple-500 via-pink-400 to-purple-600 opacity-35 group-hover:opacity-100 group-hover:top-4 group-hover:bottom-4 transition-all duration-300" />

      {/* Header Row: iOS App Icon Squircle + Code + Status / Admin Controls */}
      <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`relative w-12 h-12 rounded-[16px] ${pal.bg} ${pal.text} border ${pal.border} shadow-[0_6px_16px_rgba(124,58,237,0.14),inset_0_1px_1px_rgba(255,255,255,0.7)] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
          >
            <ProjectIcon name={p.icon} className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-heading font-bold border ${pal.badge} backdrop-blur-sm`}
            >
              {p.code}
            </span>
            <p className="text-[11px] text-slate-500 dark:text-white/60 font-medium truncate mt-1">
              {p.category}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <StatusBadge status={p.status} />

          {isAdminMode && (
            <div className="flex items-center gap-1 mt-1">
              {canReorder && (
                <>
                  <button
                    onClick={() => onMoveProject(p, "up")}
                    disabled={index === 0 || isSaving}
                    type="button"
                    title="เลื่อนขึ้น"
                    className="p-1.5 rounded-lg bg-white/75 dark:bg-white/10 text-slate-600 dark:text-white/80 hover:bg-white dark:hover:bg-white/20 border border-slate-200/80 dark:border-white/15 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onMoveProject(p, "down")}
                    disabled={index === totalCount - 1 || isSaving}
                    type="button"
                    title="เลื่อนลง"
                    className="p-1.5 rounded-lg bg-white/75 dark:bg-white/10 text-slate-600 dark:text-white/80 hover:bg-white dark:hover:bg-white/20 border border-slate-200/80 dark:border-white/15 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
              <button
                onClick={() => onOpenEditModal(p)}
                disabled={isSaving}
                type="button"
                title="แก้ไข"
                className="p-1.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 border border-amber-400/35 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onAskDelete(p)}
                disabled={isSaving}
                type="button"
                title="ลบ"
                className="p-1.5 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300 hover:bg-rose-500/25 border border-rose-400/35 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* App Title & Description */}
      <div className="relative z-10 flex-grow">
        <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base sm:text-[17px] leading-snug mb-2 group-hover:text-purple-700 dark:group-hover:text-pink-200 transition-colors">
          {p.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-white/75 leading-relaxed mb-5">
          {p.description}
        </p>
      </div>

      {/* Liquid Glass Action Footer */}
      <div className="relative z-10 pt-3.5 border-t border-purple-200/50 dark:border-white/10 mt-auto">
        {hasRealUrl ? (
          <a
            href={p.url}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="group/btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-heading font-semibold text-white border border-white/35 bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 hover:brightness-110 shadow-[0_8px_20px_rgba(124,58,237,0.28),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all active:scale-[0.98]"
          >
            <span>เข้าใช้งานระบบ</span>
            {isExternal ? (
              <ExternalLink className="w-4 h-4 text-pink-100 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            ) : (
              <ArrowRight className="w-4 h-4 text-pink-100 transition-transform duration-200 group-hover/btn:translate-x-1" />
            )}
          </a>
        ) : (
          <button
            onClick={() => onNotifyUnlinked(p.code)}
            type="button"
            className="group/btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-heading font-semibold text-purple-800 dark:text-pink-200 bg-white/65 dark:bg-white/[0.08] hover:bg-white dark:hover:bg-white/15 border border-purple-200/80 dark:border-white/20 backdrop-blur-md shadow-xs transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>เข้าใช้งานระบบ</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>
        )}
      </div>
    </article>
  );
}

export function DigitalHubSection({
  projects,
  currentCategory,
  searchQuery,
  isAdminMode,
  isSaving,
  onSelectCategory,
  onSearchChange,
  onResetFilters,
  onOpenAddModal,
  onOpenEditModal,
  onAskDelete,
  onMoveProject,
  onNotifyUnlinked,
}: DigitalHubSectionProps) {
  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat =
        currentCategory === "ทั้งหมด" || p.category === currentCategory;
      const matchQ =
        !q ||
        p.code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [projects, currentCategory, searchQuery]);

  const canReorder =
    isAdminMode && currentCategory === "ทั้งหมด" && searchQuery.trim() === "";

  return (
    <section
      id="digital-hub"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-white/65 dark:bg-white/10 text-purple-700 dark:text-pink-200 border border-purple-200/80 dark:border-white/20 backdrop-blur-md mb-2.5 shadow-xs">
            <Cpu className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" />{" "}
            PONGRAD DIGITAL HUB
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            ศูนย์รวมระบบสารสนเทศดิจิทัล
          </h2>
          <p className="text-slate-600 dark:text-white/70 text-sm sm:text-base mt-1.5">
            รวมเว็บแอปบริหารจัดการโรงเรียนและเครื่องมือสื่อการสอนออนไลน์ในจุดเดียว
          </p>
        </div>

        {/* Liquid Glass Search Input */}
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-purple-600 dark:text-pink-300" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาระบบ เช่น แผนการสอน, ปพ.5, ใบลา..."
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white/75 dark:bg-white/[0.08] backdrop-blur-xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-white/45 border border-purple-200/80 dark:border-white/20 focus:border-purple-600 focus:ring-4 focus:ring-purple-600/15 focus:outline-none text-sm shadow-sm"
          />
          {searchQuery.trim().length > 0 && (
            <button
              onClick={() => onSearchChange("")}
              type="button"
              aria-label="ล้างคำค้นหา"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-purple-700 cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs (Liquid Glass Pills) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
        {CATEGORIES.map((cat) => {
          const isActive = cat === currentCategory;
          const count =
            cat === "ทั้งหมด"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              type="button"
              className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-semibold transition-all border backdrop-blur-md cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-purple-700 to-pink-600 text-white border-white/30 shadow-md shadow-purple-700/25"
                  : "bg-white/65 dark:bg-white/[0.07] text-slate-700 dark:text-white/80 border-purple-200/70 dark:border-white/15 hover:bg-white dark:hover:bg-white/15 hover:text-purple-700"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] ${
                  isActive
                    ? "bg-white/25 text-white font-bold"
                    : "bg-purple-100/80 dark:bg-white/10 text-purple-700 dark:text-pink-200"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Liquid Glass App Launcher Stage */}
      <div className="relative rounded-[34px] p-4 sm:p-6 border border-purple-200/60 dark:border-white/15 bg-white/25 dark:bg-white/[0.02] backdrop-blur-md overflow-hidden">
        {/* Ambient Refraction Orbs Behind App Cards */}
        <div className="pointer-events-none absolute -top-12 right-12 w-56 h-56 rounded-full bg-gradient-to-br from-purple-500/35 to-pink-400/35 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 -left-10 w-56 h-56 rounded-full bg-gradient-to-tr from-pink-500/35 to-purple-400/30 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-40 rounded-full bg-gradient-to-r from-purple-400/20 via-fuchsia-400/20 to-pink-400/20 blur-3xl" />

        {/* Projects Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="relative z-10 text-center py-14 px-4 rounded-3xl border border-white/60 dark:border-white/15 bg-white/60 dark:bg-white/[0.06] backdrop-blur-xl shadow-sm">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-500/15 text-purple-700 dark:text-pink-200 flex items-center justify-center mb-3">
              <SearchX className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-base font-semibold text-slate-800 dark:text-white">
              ไม่พบระบบที่ค้นหา
            </h3>
            <p className="text-slate-500 dark:text-white/65 text-sm mt-1">
              ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่ &quot;ทั้งหมด&quot;
            </p>
            <button
              onClick={onResetFilters}
              type="button"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-heading font-semibold text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> แสดงระบบทั้งหมด
            </button>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((p, index) => (
              <LiquidProjectCard
                key={p.id}
                project={p}
                index={index}
                totalCount={filteredProjects.length}
                isAdminMode={isAdminMode}
                canReorder={canReorder}
                isSaving={isSaving}
                onMoveProject={onMoveProject}
                onOpenEditModal={onOpenEditModal}
                onAskDelete={onAskDelete}
                onNotifyUnlinked={onNotifyUnlinked}
              />
            ))}

            {isAdminMode && (
              <button
                onClick={onOpenAddModal}
                type="button"
                className="hover-lift flex flex-col items-center justify-center text-center min-h-[250px] p-6 rounded-[28px] border-2 border-dashed border-purple-300/80 dark:border-white/25 bg-white/45 dark:bg-white/[0.04] hover:bg-white/75 dark:hover:bg-white/10 backdrop-blur-xl transition-all group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/80 dark:bg-white/10 text-purple-700 dark:text-pink-200 border border-purple-200 dark:border-white/20 shadow-sm flex items-center justify-center mb-3 group-hover:bg-gradient-to-br group-hover:from-purple-700 group-hover:to-pink-600 group-hover:text-white transition-all">
                  <Plus className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-bold text-purple-900 dark:text-white text-base">
                  + เพิ่มระบบใหม่
                </h3>
                <p className="text-xs text-slate-500 dark:text-white/65 mt-1">
                  เพิ่มลิงก์โปรเจกต์ในอนาคตเข้าสู่ศูนย์รวม
                </p>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
