"use client";

import { useMemo, useRef, useState } from "react";
import {
  Baby,
  BookOpen,
  Crown,
  GraduationCap,
  Loader2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import type { HubStaff, StaffGroup, StudentStats } from "@/types/hub";
import { AnimatedCounter } from "./AnimatedCounter";

export interface StaffFormValues {
  id?: string;
  full_name: string;
  short_name: string;
  position: string;
  department: string;
  subjects: string;
  staff_group: StaffGroup;
  photo_url: string;
  sort_order: number;
}

interface StaffSectionProps {
  staffList: HubStaff[];
  studentStats: StudentStats;
  isAdminMode: boolean;
  isSaving: boolean;
  onSaveStaff: (values: StaffFormValues) => Promise<void>;
  onDeleteStaff: (staff: HubStaff) => void;
  onEditStudentStats: () => void;
}

const STAFF_GROUPS: ("ทั้งหมด" | StaffGroup)[] = [
  "ทั้งหมด",
  "ผู้บริหาร",
  "ปฐมวัย",
  "ประถมศึกษา",
  "บุคลากรสนับสนุน",
];

const GROUP_STYLES: Record<
  StaffGroup,
  { badge: string; avatarBg: string; border: string }
> = {
  ผู้บริหาร: {
    badge: "bg-pink-100 text-pink-800 border-pink-300",
    avatarBg: "from-purple-800 to-pink-600 text-white",
    border: "border-pink-200 ring-1 ring-pink-200/70",
  },
  ปฐมวัย: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    avatarBg: "from-amber-500 to-pink-500 text-white",
    border: "border-slate-200/90 hover:border-amber-300",
  },
  ประถมศึกษา: {
    badge: "bg-purple-50 text-purple-800 border-purple-200",
    avatarBg: "from-purple-700 to-indigo-600 text-white",
    border: "border-slate-200/90 hover:border-purple-300",
  },
  บุคลากรสนับสนุน: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    avatarBg: "from-emerald-600 to-teal-600 text-white",
    border: "border-slate-200/90 hover:border-emerald-300",
  },
};

async function compressAvatarToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ไฟล์นี้ไม่ใช่รูปภาพที่รองรับ"));
      img.onload = () => {
        const size = 400;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("ไม่สามารถประมวลผลรูปภาพได้"));
          return;
        }
        // Center-crop square
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const webp = canvas.toDataURL("image/webp", 0.8);
        resolve(
          webp.startsWith("data:image/webp")
            ? webp
            : canvas.toDataURL("image/jpeg", 0.82)
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function getInitialLabel(fullName: string): string {
  const cleaned = fullName
    .replace(/^(นางสาว|นาง|นาย|ว่าที่ร้อยตรี|ดร\.|ผอ\.|ครู)/, "")
    .trim();
  return cleaned.slice(0, 2) || "คร";
}

export function StaffSection({
  staffList,
  studentStats,
  isAdminMode,
  isSaving,
  onSaveStaff,
  onDeleteStaff,
  onEditStudentStats,
}: StaffSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<"ทั้งหมด" | StaffGroup>(
    "ทั้งหมด"
  );
  const [query, setQuery] = useState("");

  // Admin modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<HubStaff | null>(null);
  const [fullName, setFullName] = useState("");
  const [shortName, setShortName] = useState("");
  const [position, setPosition] = useState("ครู");
  const [department, setDepartment] = useState("");
  const [subjects, setSubjects] = useState("");
  const [staffGroup, setStaffGroup] = useState<StaffGroup>("ประถมศึกษา");
  const [photoUrl, setPhotoUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const counts = useMemo(() => {
    return {
      total: staffList.length,
      earlyChildhood: staffList.filter((s) => s.staff_group === "ปฐมวัย").length,
      primary: staffList.filter((s) => s.staff_group === "ประถมศึกษา").length,
      support: staffList.filter((s) => s.staff_group === "บุคลากรสนับสนุน")
        .length,
    };
  }, [staffList]);

  const filteredStaff = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staffList.filter((s) => {
      const matchGroup =
        selectedGroup === "ทั้งหมด" || s.staff_group === selectedGroup;
      const matchQuery =
        !q ||
        s.full_name.toLowerCase().includes(q) ||
        s.short_name.toLowerCase().includes(q) ||
        s.position.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.subjects.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [staffList, selectedGroup, query]);

  const openAddModal = () => {
    setEditingStaff(null);
    setFullName("");
    setShortName("");
    setPosition("ครู");
    setDepartment("");
    setSubjects("");
    setStaffGroup("ประถมศึกษา");
    setPhotoUrl("");
    setSortOrder(
      staffList.length > 0
        ? Math.max(...staffList.map((s) => s.sort_order ?? 0)) + 1
        : 1
    );
    setModalOpen(true);
  };

  const openEditModal = (staff: HubStaff) => {
    setEditingStaff(staff);
    setFullName(staff.full_name);
    setShortName(staff.short_name || "");
    setPosition(staff.position || "ครู");
    setDepartment(staff.department || "");
    setSubjects(staff.subjects || "");
    setStaffGroup(staff.staff_group || "ประถมศึกษา");
    setPhotoUrl(staff.photo_url || "");
    setSortOrder(staff.sort_order ?? 1);
    setModalOpen(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    setUploadingPhoto(true);
    try {
      const compressed = await compressAvatarToDataUrl(file);
      setPhotoUrl(compressed);
    } catch {
      // ignore invalid image
    } finally {
      setUploadingPhoto(false);
      if (photoInputRef.current) photoInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveStaff({
      id: editingStaff?.id,
      full_name: fullName.trim(),
      short_name: shortName.trim() || fullName.trim(),
      position: position.trim() || "ครู",
      department: department.trim(),
      subjects: subjects.trim(),
      staff_group: staffGroup,
      photo_url: photoUrl.trim(),
      sort_order: Number(sortOrder) || 1,
    });
    setModalOpen(false);
    setEditingStaff(null);
  };

  return (
    <section
      id="staff"
      className="bg-gradient-to-b from-white via-purple-50/40 to-white border-t border-purple-100/80 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-pink-600" /> FACULTY &
              STUDENTS • ปีการศึกษา {studentStats.academic_year}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              ทำเนียบครู บุคลากร และจำนวนนักเรียนปัจจุบัน
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-1">
              ผู้บริหารและคณะครูโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) รวม{" "}
              {staffList.length} ท่าน พร้อมข้อมูลจำนวนนักเรียนประจำปีการศึกษา{" "}
              {studentStats.academic_year}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdminMode && (
              <>
                <button
                  onClick={onEditStudentStats}
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-medium text-sky-900 bg-sky-100 hover:bg-sky-200 border border-sky-200 shadow-xs cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> แก้ไขจำนวนนักเรียน
                </button>
                <button
                  onClick={openAddModal}
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-medium text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-sm cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> เพิ่มครู / บุคลากร
                </button>
              </>
            )}
          </div>
        </div>

        {/* Summary Stat Cards with Animated Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="hover-lift rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-5 text-white shadow-lg shadow-purple-900/15 relative overflow-hidden">
            <div className="absolute -right-5 -top-5 w-20 h-20 rounded-full bg-pink-400/20 blur-xl pointer-events-none" />
            <div className="relative flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center text-pink-200">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-heading font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-pink-100">
                ปี {studentStats.academic_year}
              </span>
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-white">
              <AnimatedCounter value={studentStats.total_students} /> คน
            </p>
            <p className="text-xs text-pink-100/90 mt-1">
              จำนวนนักเรียนปัจจุบันทั้งหมด
            </p>
          </div>

          <div className="hover-lift rounded-3xl bg-white p-5 border border-purple-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center">
                <Baby className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-heading font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                อ.1 – อ.3
              </span>
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              <AnimatedCounter value={studentStats.kindergarten_count} /> คน
            </p>
            <p className="text-xs text-slate-500 mt-1">
              นักเรียนระดับปฐมวัย ({counts.earlyChildhood} ครูผู้สอน)
            </p>
          </div>

          <div className="hover-lift rounded-3xl bg-white p-5 border border-purple-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-heading font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                ป.1 – ป.6
              </span>
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              <AnimatedCounter value={studentStats.primary_count} /> คน
            </p>
            <p className="text-xs text-slate-500 mt-1">
              นักเรียนระดับประถมศึกษา ({counts.primary} ครูผู้สอน)
            </p>
          </div>

          <div className="hover-lift rounded-3xl bg-white p-5 border border-purple-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 border border-purple-100 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-heading font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                บุคลากร
              </span>
            </div>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-purple-900">
              <AnimatedCounter value={counts.total} /> ท่าน
            </p>
            <p className="text-xs text-slate-500 mt-1">
              ผู้บริหารและคณะครูบุคลากรปัจจุบัน
            </p>
          </div>
        </div>

        {/* Filter Pills & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="flex flex-wrap items-center gap-2">
            {STAFF_GROUPS.map((group) => {
              const active = selectedGroup === group;
              const groupCount =
                group === "ทั้งหมด"
                  ? staffList.length
                  : staffList.filter((s) => s.staff_group === group).length;
              if (group !== "ทั้งหมด" && groupCount === 0 && !isAdminMode) {
                return null;
              }
              return (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  type="button"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-heading font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-purple-700 to-pink-600 text-white shadow-md shadow-purple-700/20"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-purple-300 hover:text-purple-800"
                  }`}
                >
                  <span>{group}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {groupCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อครู ชั้น หรือวิชาที่สอน..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-purple-600 focus:outline-none text-sm shadow-xs"
            />
          </div>
        </div>

        {/* Staff Cards Grid */}
        {filteredStaff.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-purple-200 bg-white p-10 text-center">
            <p className="text-slate-500 text-sm">
              ไม่พบรายชื่อครูหรือบุคลากรที่ตรงกับเงื่อนไขการค้นหา
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredStaff.map((staff) => {
              const style =
                GROUP_STYLES[staff.staff_group] || GROUP_STYLES["ประถมศึกษา"];
              const isDirector = staff.staff_group === "ผู้บริหาร";

              return (
                <div
                  key={staff.id}
                  className={`hover-lift relative bg-white rounded-3xl p-5 border shadow-sm flex flex-col transition-all ${style.border} ${
                    isDirector
                      ? "bg-gradient-to-b from-pink-50/40 via-white to-purple-50/30"
                      : ""
                  }`}
                >
                  {/* Admin Controls */}
                  {isAdminMode && (
                    <div className="absolute top-3 right-3 flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(staff)}
                        type="button"
                        title="แก้ไขข้อมูลบุคลากร"
                        className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteStaff(staff)}
                        type="button"
                        title="ลบออกจากทำเนียบ"
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Avatar + Group Badge */}
                  <div className="flex items-center gap-3.5 mb-3.5">
                    {staff.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={staff.photo_url}
                        alt={staff.full_name}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-100 shadow-sm flex-shrink-0"
                      />
                    ) : (
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${style.avatarBg} shadow-sm flex flex-col items-center justify-center flex-shrink-0`}
                      >
                        {isDirector ? (
                          <Crown className="w-6 h-6 text-pink-200" />
                        ) : (
                          <span className="font-heading text-base font-bold">
                            {getInitialLabel(staff.full_name)}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="min-w-0 pr-6">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-heading font-semibold border ${style.badge}`}
                      >
                        {isDirector && <Sparkles className="w-2.5 h-2.5" />}
                        {staff.staff_group}
                      </span>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 leading-snug mt-1">
                        {staff.full_name}
                      </h3>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-1.5 text-xs text-slate-600 flex-grow">
                    <div className="flex items-start gap-2">
                      <User className="w-3.5 h-3.5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span className="font-medium text-slate-700">
                        {staff.position}
                      </span>
                    </div>
                    {staff.department && (
                      <div className="flex items-start gap-2">
                        <GraduationCap className="w-3.5 h-3.5 text-pink-500 mt-0.5 flex-shrink-0" />
                        <span>{staff.department}</span>
                      </div>
                    )}
                    {staff.subjects && (
                      <div className="flex items-start gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-500">{staff.subjects}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Admin Add / Edit Staff Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-center min-h-screen px-4 py-8 text-center">
            <div
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <div className="relative inline-block w-full max-w-lg p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-800">
                    {editingStaff
                      ? "แก้ไขข้อมูลครู / บุคลากร"
                      : "เพิ่มครู / บุคลากรใหม่"}
                  </h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  type="button"
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Photo Upload */}
                <div className="flex items-center gap-4">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl}
                      alt="รูปโปรไฟล์"
                      className="w-16 h-16 rounded-2xl object-cover border border-purple-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center font-heading font-bold">
                      {fullName ? getInitialLabel(fullName) : <User className="w-6 h-6" />}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingPhoto}
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-heading font-semibold text-white bg-purple-700 hover:bg-purple-800 cursor-pointer"
                    >
                      {uploadingPhoto ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>อัปโหลดรูปโปรไฟล์</span>
                    </button>
                    {photoUrl && (
                      <button
                        type="button"
                        onClick={() => setPhotoUrl("")}
                        className="px-3 py-1.5 rounded-xl text-xs font-heading font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 cursor-pointer"
                      >
                        ลบรูป
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ชื่อ – สกุล *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="เช่น นางสาวสมใจ รักเรียน"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ชื่อเรียกย่อ
                    </label>
                    <input
                      type="text"
                      value={shortName}
                      onChange={(e) => setShortName(e.target.value)}
                      placeholder="เช่น ครูสมใจ"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ตำแหน่ง *
                    </label>
                    <input
                      type="text"
                      required
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      placeholder="เช่น ครู, ครูชำนาญการ, ครูพี่เลี้ยง"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      กลุ่มงาน / ระดับชั้น
                    </label>
                    <select
                      value={staffGroup}
                      onChange={(e) =>
                        setStaffGroup(e.target.value as StaffGroup)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                    >
                      <option value="ผู้บริหาร">ผู้บริหาร</option>
                      <option value="ปฐมวัย">ปฐมวัย</option>
                      <option value="ประถมศึกษา">ประถมศึกษา</option>
                      <option value="บุคลากรสนับสนุน">บุคลากรสนับสนุน</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                    หน้าที่รับผิดชอบ / ชั้นประจำชั้น
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="เช่น ครูประจำชั้น ป.3 / งานพัสดุ"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      รายวิชาที่สอน / ความเชี่ยวชาญ
                    </label>
                    <input
                      type="text"
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      placeholder="เช่น วิทยาศาสตร์และเทคโนโลยี"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ลำดับแสดงผล
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setModalOpen(false)}
                    type="button"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl text-sm font-heading font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || uploadingPhoto}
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
      )}
    </section>
  );
}
