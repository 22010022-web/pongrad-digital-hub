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
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        เปิดใช้งานแล้ว
      </span>
    );
  }
  if (status === "ready") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-medium bg-sky-50 text-sky-700 border border-sky-200">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
        พร้อมใช้งาน
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-heading font-medium bg-amber-50 text-amber-700 border border-amber-200">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
      กำลังพัฒนา
    </span>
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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
            <Cpu className="w-3.5 h-3.5 text-pink-600" /> PONGRAD DIGITAL HUB
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            ศูนย์รวมระบบสารสนเทศดิจิทัล
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-1">
            รวมเว็บแอปบริหารจัดการโรงเรียนทั้ง 7 ระบบหลัก
            และเครื่องมือสื่อการสอนออนไลน์ในจุดเดียว
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-purple-600" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาระบบ เช่น แผนการสอน, ปพ.5, ใบลา..."
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 focus:outline-none text-sm shadow-sm"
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

      {/* Category Filter Tabs */}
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
              className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-heading font-medium transition-all border cursor-pointer ${
                isActive
                  ? "bg-purple-700 text-white border-purple-700 shadow-md shadow-purple-700/20"
                  : "bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-700"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] ${
                  isActive
                    ? "bg-pink-200 text-purple-950 font-bold"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-14 px-4 bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center mb-3">
            <SearchX className="w-7 h-7" />
          </div>
          <h3 className="font-heading text-base font-semibold text-slate-800">
            ไม่พบระบบที่ค้นหา
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่ &quot;ทั้งหมด&quot;
          </p>
          <button
            onClick={onResetFilters}
            type="button"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-heading font-medium text-purple-800 bg-purple-50 hover:bg-purple-100 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> แสดงระบบทั้งหมด
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((p, index) => {
            const pal = COLOR_STYLES[p.color] || COLOR_STYLES.purple;
            const hasRealUrl = Boolean(
              p.url && p.url !== "#" && p.url.trim() !== ""
            );
            const isExternal = hasRealUrl && p.url.startsWith("http");

            return (
              <article
                key={p.id}
                className="hover-lift relative flex flex-col bg-white rounded-3xl border border-slate-200/90 hover:border-purple-300 p-5 shadow-sm overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-700 via-pink-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl ${pal.bg} ${pal.text} border ${pal.border} flex items-center justify-center flex-shrink-0`}
                  >
                    <ProjectIcon name={p.icon} className="w-6 h-6" />
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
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
                              className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onMoveProject(p, "down")}
                              disabled={
                                index === filteredProjects.length - 1 ||
                                isSaving
                              }
                              type="button"
                              title="เลื่อนลง"
                              className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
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
                          className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onAskDelete(p)}
                          disabled={isSaving}
                          type="button"
                          title="ลบ"
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-[11px] font-heading font-semibold border ${pal.badge}`}
                  >
                    {p.code}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {p.category}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-slate-800 text-base leading-snug mb-2 group-hover:text-purple-700 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-grow">
                  {p.description}
                </p>

                <div className="pt-3 border-t border-slate-100 mt-auto">
                  {hasRealUrl ? (
                    <a
                      href={p.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-purple-800 via-purple-700 to-pink-600 hover:brightness-110 shadow-sm transition-all"
                    >
                      <span>เข้าใช้งานระบบ</span>
                      {isExternal ? (
                        <ExternalLink className="w-4 h-4 text-pink-200" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-pink-200" />
                      )}
                    </a>
                  ) : (
                    <button
                      onClick={() => onNotifyUnlinked(p.code)}
                      type="button"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-heading font-medium text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-all cursor-pointer"
                    >
                      <span>เข้าใช้งานระบบ</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}

          {isAdminMode && (
            <button
              onClick={onOpenAddModal}
              type="button"
              className="hover-lift flex flex-col items-center justify-center text-center min-h-[250px] p-6 rounded-3xl border-2 border-dashed border-purple-300 bg-purple-50/40 hover:bg-purple-50 transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-white text-purple-700 border border-purple-200 shadow-sm flex items-center justify-center mb-3 group-hover:bg-purple-700 group-hover:text-pink-200 transition-colors">
                <Plus className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-purple-900 text-base">
                + เพิ่มระบบใหม่
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                เพิ่มลิงก์โปรเจกต์ในอนาคตเข้าสู่ศูนย์รวม
              </p>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
