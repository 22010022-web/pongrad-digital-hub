"use client";

import { useEffect, useState } from "react";
import { FolderPlus, Loader2, X } from "lucide-react";
import {
  COLOR_STYLES,
  ICON_OPTIONS,
  PROJECT_CATEGORIES,
} from "@/data/schoolData";
import type { HubProject, ProjectColor, ProjectStatus } from "@/types/hub";

export interface ProjectFormValues {
  id?: string;
  code: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  url: string;
  icon: string;
  color: ProjectColor;
  sort_order: number;
}

interface ProjectModalProps {
  isOpen: boolean;
  editingProject: HubProject | null;
  nextSortOrder: number;
  isSaving: boolean;
  onClose: () => void;
  onSave: (values: ProjectFormValues) => Promise<void>;
}

export function ProjectModal({
  isOpen,
  editingProject,
  nextSortOrder,
  isSaving,
  onClose,
  onSave,
}: ProjectModalProps) {
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>(PROJECT_CATEGORIES[0]);
  const [status, setStatus] = useState<ProjectStatus>("active");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState("globe");
  const [color, setColor] = useState<ProjectColor>("purple");
  const [sortOrder, setSortOrder] = useState<number>(nextSortOrder);

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setCode(editingProject.code);
      setTitle(editingProject.title);
      setDescription(editingProject.description);
      setCategory(editingProject.category);
      setStatus(editingProject.status);
      setUrl(editingProject.url === "#" ? "" : editingProject.url);
      setIcon(editingProject.icon || "globe");
      setColor(editingProject.color || "purple");
      setSortOrder(editingProject.sort_order ?? nextSortOrder);
    } else {
      setCode("");
      setTitle("");
      setDescription("");
      setCategory(PROJECT_CATEGORIES[0]);
      setStatus("active");
      setUrl("");
      setIcon("globe");
      setColor("purple");
      setSortOrder(nextSortOrder);
    }
  }, [isOpen, editingProject, nextSortOrder]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      id: editingProject?.id,
      code: code.trim(),
      title: title.trim(),
      description: description.trim(),
      category,
      status,
      url: url.trim() === "" ? "#" : url.trim(),
      icon,
      color,
      sort_order: Number(sortOrder) || 0,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-center min-h-screen px-4 py-8 text-center">
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        <div className="relative inline-block w-full max-w-lg p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
                <FolderPlus className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-800">
                {editingProject
                  ? `แก้ไขระบบ: ${editingProject.code}`
                  : "เพิ่มระบบใหม่ในพอร์ทัล"}
              </h3>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  รหัสย่อระบบ *
                </label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="เช่น PONGRAD-CARE"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  สถานะ *
                </label>
                <select
                  required
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                >
                  <option value="active">เปิดใช้งานแล้ว</option>
                  <option value="ready">พร้อมใช้งาน</option>
                  <option value="developing">กำลังพัฒนา</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                ชื่อระบบ (ภาษาไทย) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="เช่น ระบบดูแลช่วยเหลือนักเรียน"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                คำอธิบายสั้นๆ *
              </label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="รายละเอียดการใช้งานหลัก..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  หมวดหมู่ *
                </label>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                >
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  ลิงก์เข้าใช้งาน (URL)
                </label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                  โทนสีไอคอน
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {(Object.keys(COLOR_STYLES) as ProjectColor[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setColor(key)}
                      title={COLOR_STYLES[key].label}
                      className={`w-7 h-7 rounded-full ${
                        COLOR_STYLES[key].dot
                      } ring-offset-2 transition-all hover:scale-110 cursor-pointer ${
                        color === key
                          ? "ring-2 ring-slate-800 scale-110"
                          : ""
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                  ไอคอน
                </label>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                  ลำดับแสดงผล
                </label>
                <input
                  type="number"
                  min={1}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                type="button"
                disabled={isSaving}
                className="px-4 py-2 rounded-xl text-sm font-heading font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>บันทึกข้อมูล</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
