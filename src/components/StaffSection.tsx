"use client";

import { useMemo, useRef, useState } from "react";
import {
  Baby,
  BookOpen,
  Camera,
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
import { compressAvatarToDataUrl } from "@/lib/imageUtils";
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
  { badge: string; avatarBg: string; border: string; ring: string }
> = {
  ผู้บริหาร: {
    badge: "bg-pink-200 text-purple-950 border-pink-300",
    avatarBg: "from-purple-800 to-pink-600 text-white",
    border: "border-pink-300",
    ring: "border-pink-200",
  },
  ปฐมวัย: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    avatarBg: "from-amber-500 to-pink-500 text-white",
    border: "border-amber-200/80 hover:border-amber-300",
    ring: "border-amber-200",
  },
  ประถมศึกษา: {
    badge: "bg-purple-50 text-purple-800 border-purple-200",
    avatarBg: "from-purple-700 to-indigo-600 text-white",
    border: "border-purple-100 hover:border-purple-300",
    ring: "border-purple-200",
  },
  บุคลากรสนับสนุน: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    avatarBg: "from-emerald-600 to-teal-600 text-white",
    border: "border-emerald-200/80 hover:border-emerald-300",
    ring: "border-emerald-200",
  },
};

function getInitialLabel(fullName: string): string {
  const cleaned = fullName
    .replace(/^(นางสาว|นาง|นาย|ว่าที่ร้อยตรี|ดร\.|ผอ\.|ครู)/, "")
    .trim();
  return cleaned.slice(0, 2) || "คร";
}

function isLowerPrimary(staff: HubStaff): boolean {
  const text = `${staff.department} ${staff.subjects}`;
  return /ป\.?\s*[1-3]/.test(text);
}

function isUpperPrimary(staff: HubStaff): boolean {
  const text = `${staff.department} ${staff.subjects}`;
  return /ป\.?\s*[4-6]/.test(text);
}

function TierConnector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center my-2 sm:my-3">
      <div className="w-0.5 h-5 sm:h-6 bg-gradient-to-b from-pink-400 to-purple-300" />
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-heading font-semibold bg-purple-50 text-purple-800 border border-purple-200/90 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
        {label}
      </span>
      <div className="w-0.5 h-4 sm:h-5 bg-gradient-to-b from-purple-300 to-purple-200/60" />
    </div>
  );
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

  // Quick 1-click avatar upload state
  const quickPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const [quickTargetStaff, setQuickTargetStaff] = useState<HubStaff | null>(
    null
  );
  const [quickUploadingId, setQuickUploadingId] = useState<string | null>(null);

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

  // Group into Staircase Tiers (1 -> 2 -> 3 -> 4 -> Support)
  const staircaseTiers = useMemo(() => {
    const directors = staffList.filter((s) => s.staff_group === "ผู้บริหาร");
    const earlyChildhood = staffList.filter((s) => s.staff_group === "ปฐมวัย");
    const allPrimary = staffList.filter((s) => s.staff_group === "ประถมศึกษา");
    const support = staffList.filter(
      (s) => s.staff_group === "บุคลากรสนับสนุน"
    );

    const lowerPrimary: HubStaff[] = [];
    const upperPrimary: HubStaff[] = [];
    const unassignedPrimary: HubStaff[] = [];

    for (const s of allPrimary) {
      if (isLowerPrimary(s)) lowerPrimary.push(s);
      else if (isUpperPrimary(s)) upperPrimary.push(s);
      else unassignedPrimary.push(s);
    }

    // Balance unassigned primary teachers nicely into tier 3 (target 3) then tier 4
    for (const s of unassignedPrimary) {
      if (lowerPrimary.length < 3) lowerPrimary.push(s);
      else upperPrimary.push(s);
    }

    return {
      directors,
      earlyChildhood,
      lowerPrimary,
      upperPrimary,
      support,
    };
  }, [staffList]);

  const showStaircase = selectedGroup === "ทั้งหมด" && query.trim() === "";

  const triggerQuickPhotoUpload = (staff: HubStaff) => {
    setQuickTargetStaff(staff);
    quickPhotoInputRef.current?.click();
  };

  const handleQuickPhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    const staff = quickTargetStaff;
    if (quickPhotoInputRef.current) quickPhotoInputRef.current.value = "";
    if (!file || !staff || !file.type.startsWith("image/")) return;

    setQuickUploadingId(staff.id);
    try {
      const compressed = await compressAvatarToDataUrl(file, 400);
      await onSaveStaff({
        id: staff.id,
        full_name: staff.full_name,
        short_name: staff.short_name || staff.full_name,
        position: staff.position,
        department: staff.department,
        subjects: staff.subjects,
        staff_group: staff.staff_group,
        photo_url: compressed,
        sort_order: staff.sort_order ?? 1,
      });
    } catch {
      // ignore invalid image
    } finally {
      setQuickUploadingId(null);
      setQuickTargetStaff(null);
    }
  };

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
      const compressed = await compressAvatarToDataUrl(file, 400);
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

  const renderDirectorCard = (staff: HubStaff) => {
    const isUploadingThis = quickUploadingId === staff.id;
    return (
      <div
        key={staff.id}
        className="hover-lift relative w-full max-w-md mx-auto rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-6 text-center text-white shadow-xl shadow-purple-900/20 border-2 border-pink-300"
      >
        {isAdminMode && (
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1">
            <button
              onClick={() => openEditModal(staff)}
              type="button"
              title="แก้ไขข้อมูลผู้บริหาร"
              className="p-1.5 rounded-lg bg-white/15 hover:bg-amber-500 text-white border border-white/25 transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDeleteStaff(staff)}
              type="button"
              title="ลบออกจากทำเนียบ"
              className="p-1.5 rounded-lg bg-white/15 hover:bg-rose-600 text-white border border-white/25 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="relative w-24 h-24 mx-auto mb-3.5">
          {staff.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={staff.photo_url}
              alt={staff.full_name}
              className="w-24 h-24 rounded-full object-cover border-[3px] border-pink-200 shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-pink-400/20 border-2 border-pink-300/60 text-pink-200 flex items-center justify-center shadow-inner">
              <Crown className="w-10 h-10" />
            </div>
          )}

          {isAdminMode && (
            <button
              onClick={() => triggerQuickPhotoUpload(staff)}
              disabled={isSaving || isUploadingThis}
              type="button"
              title="เปลี่ยนรูปโปรไฟล์"
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
            >
              {isUploadingThis ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Camera className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-heading font-semibold bg-pink-200 text-purple-950 mb-2">
          <Sparkles className="w-3 h-3" />
          ผู้บริหารสถานศึกษา
        </span>
        <h3 className="font-heading text-xl font-bold text-white">
          {staff.full_name}
        </h3>
        <p className="text-sm text-pink-100 mt-1">{staff.position}</p>
        {staff.department && (
          <p className="text-xs text-purple-200/90 mt-0.5">{staff.department}</p>
        )}
      </div>
    );
  };

  const renderStaffCard = (staff: HubStaff) => {
    const style = GROUP_STYLES[staff.staff_group] || GROUP_STYLES["ประถมศึกษา"];
    const isUploadingThis = quickUploadingId === staff.id;

    return (
      <div
        key={staff.id}
        className={`hover-lift relative bg-white rounded-3xl p-5 border shadow-sm flex flex-col items-center text-center transition-all ${style.border}`}
      >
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

        {/* Circular Portrait Avatar + 1-Click Camera Button */}
        <div className="relative w-20 h-20 mb-3">
          {staff.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={staff.photo_url}
              alt={staff.full_name}
              className={`w-20 h-20 rounded-full object-cover shadow-md border-2 ${style.ring}`}
            />
          ) : (
            <div
              className={`w-20 h-20 rounded-full bg-gradient-to-br ${style.avatarBg} shadow-md flex items-center justify-center`}
            >
              <span className="font-heading text-lg font-bold">
                {getInitialLabel(staff.full_name)}
              </span>
            </div>
          )}

          {isAdminMode && (
            <button
              onClick={() => triggerQuickPhotoUpload(staff)}
              disabled={isSaving || isUploadingThis}
              type="button"
              title={`เปลี่ยนรูปโปรไฟล์ ${staff.full_name}`}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
            >
              {isUploadingThis ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Camera className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-heading font-semibold border mb-1.5 ${style.badge}`}
        >
          {staff.department || staff.staff_group}
        </span>

        <h3 className="font-heading text-base font-bold text-slate-900 leading-snug">
          {staff.full_name}
        </h3>

        <p className="text-xs font-medium text-purple-700 mt-1">
          {staff.position}
        </p>

        {staff.subjects && (
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
            {staff.subjects}
          </p>
        )}
      </div>
    );
  };

  return (
    <section
      id="staff"
      className="bg-gradient-to-b from-white via-purple-50/40 to-white border-t border-purple-100/80 py-14 sm:py-20"
    >
      {/* Hidden input for 1-click avatar change */}
      <input
        ref={quickPhotoInputRef}
        type="file"
        accept="image/*"
        onChange={handleQuickPhotoChange}
        className="hidden"
      />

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-9">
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

        {/* Staircase Org-Chart View (1 -> 2 -> 3 -> 4 -> Support) */}
        {showStaircase ? (
          <div className="space-y-1">
            {/* Tier 1: Director (1) */}
            {staircaseTiers.directors.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4">
                {staircaseTiers.directors.map(renderDirectorCard)}
              </div>
            )}

            {/* Tier 2: Early Childhood (2) */}
            {staircaseTiers.earlyChildhood.length > 0 && (
              <div>
                <TierConnector label="ระดับปฐมวัย (อนุบาล 1 – 3)" />
                <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {staircaseTiers.earlyChildhood.map(renderStaffCard)}
                </div>
              </div>
            )}

            {/* Tier 3: Lower Primary (3) */}
            {staircaseTiers.lowerPrimary.length > 0 && (
              <div>
                <TierConnector label="ระดับประถมศึกษาตอนต้น (ป.1 – ป.3)" />
                <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  {staircaseTiers.lowerPrimary.map(renderStaffCard)}
                </div>
              </div>
            )}

            {/* Tier 4: Upper Primary (4) */}
            {staircaseTiers.upperPrimary.length > 0 && (
              <div>
                <TierConnector label="ระดับประถมศึกษาตอนปลาย (ป.4 – ป.6)" />
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {staircaseTiers.upperPrimary.map(renderStaffCard)}
                </div>
              </div>
            )}

            {/* Tier 5: Support Staff (if any) */}
            {staircaseTiers.support.length > 0 && (
              <div>
                <TierConnector label="บุคลากรสนับสนุนและพี่เลี้ยง" />
                <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {staircaseTiers.support.map(renderStaffCard)}
                </div>
              </div>
            )}
          </div>
        ) : filteredStaff.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-purple-200 bg-white p-10 text-center">
            <p className="text-slate-500 text-sm">
              ไม่พบรายชื่อครูหรือบุคลากรที่ตรงกับเงื่อนไขการค้นหา
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredStaff.map((staff) =>
              staff.staff_group === "ผู้บริหาร"
                ? renderDirectorCard(staff)
                : renderStaffCard(staff)
            )}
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
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center font-heading font-bold">
                      {fullName ? (
                        getInitialLabel(fullName)
                      ) : (
                        <User className="w-6 h-6" />
                      )}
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
