"use client";

import { useMemo, useRef, useState } from "react";
import {
  Award,
  Building2,
  Camera,
  Crown,
  FileSignature,
  GraduationCap,
  HeartHandshake,
  Home,
  Landmark,
  Loader2,
  Pencil,
  Plus,
  Sun,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import { compressAvatarToDataUrl } from "@/lib/imageUtils";
import type { BoardIconName, BoardRole, HubBoardMember } from "@/types/hub";

export interface BoardMemberFormValues {
  id?: string;
  name: string;
  type: string;
  role: BoardRole;
  icon: BoardIconName;
  photo_url: string;
  sort_order: number;
}

interface BoardSectionProps {
  boardMembers: HubBoardMember[];
  isAdminMode: boolean;
  isSaving: boolean;
  onSaveBoardMember: (values: BoardMemberFormValues) => Promise<void>;
  onDeleteBoardMember: (member: HubBoardMember) => void;
}

const BOARD_ICON_OPTIONS: { value: BoardIconName; label: string }[] = [
  { value: "crown", label: "มงกุฎ (ประธานกรรมการ)" },
  { value: "file-signature", label: "เลขานุการ / ผู้บริหาร" },
  { value: "graduation-cap", label: "ผู้แทนครู" },
  { value: "building-2", label: "ผู้แทนองค์กรชุมชน" },
  { value: "landmark", label: "ผู้แทน อปท." },
  { value: "award", label: "ผู้ทรงคุณวุฒิ" },
  { value: "heart-handshake", label: "ผู้แทนศิษย์เก่า" },
  { value: "home", label: "ผู้แทนผู้ปกครอง" },
  { value: "sun", label: "ผู้แทนพระภิกษุสงฆ์" },
];

function BoardMemberIcon({
  icon,
  className = "w-6 h-6",
}: {
  icon: BoardIconName;
  className?: string;
}) {
  switch (icon) {
    case "crown":
      return <Crown className={className} />;
    case "graduation-cap":
      return <GraduationCap className={className} />;
    case "building-2":
      return <Building2 className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "award":
      return <Award className={className} />;
    case "heart-handshake":
      return <HeartHandshake className={className} />;
    case "home":
      return <Home className={className} />;
    case "sun":
      return <Sun className={className} />;
    case "file-signature":
      return <FileSignature className={className} />;
  }
}

function splitRegularRows(members: HubBoardMember[]): HubBoardMember[][] {
  const n = members.length;
  if (n === 0) return [];
  if (n <= 4) return [members];
  if (n <= 7) {
    const first = n === 5 ? 2 : 3;
    return [members.slice(0, first), members.slice(first)];
  }
  const rows: HubBoardMember[][] = [];
  for (let i = 0; i < n; i += 4) {
    rows.push(members.slice(i, i + 4));
  }
  return rows;
}

function getRowGridClass(count: number): string {
  if (count === 1) return "max-w-sm mx-auto grid-cols-1";
  if (count === 2) return "max-w-2xl mx-auto grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "max-w-4xl mx-auto grid-cols-1 sm:grid-cols-3";
  return "max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
}

export function BoardSection({
  boardMembers,
  isAdminMode,
  isSaving,
  onSaveBoardMember,
  onDeleteBoardMember,
}: BoardSectionProps) {
  // Quick 1-click avatar upload state
  const quickFileInputRef = useRef<HTMLInputElement | null>(null);
  const [quickTargetMember, setQuickTargetMember] =
    useState<HubBoardMember | null>(null);
  const [quickUploadingId, setQuickUploadingId] = useState<string | null>(null);

  // Admin Add / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<HubBoardMember | null>(
    null
  );
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [role, setRole] = useState<BoardRole>("กรรมการ");
  const [icon, setIcon] = useState<BoardIconName>("award");
  const [photoUrl, setPhotoUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [uploadingModalPhoto, setUploadingModalPhoto] = useState(false);
  const modalFileInputRef = useRef<HTMLInputElement | null>(null);

  const sortedMembers = useMemo(
    () =>
      [...boardMembers].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
      ),
    [boardMembers]
  );

  const chairmen = useMemo(
    () => sortedMembers.filter((m) => m.role === "ประธานกรรมการ"),
    [sortedMembers]
  );
  const secretaries = useMemo(
    () => sortedMembers.filter((m) => m.role === "กรรมการและเลขานุการ"),
    [sortedMembers]
  );
  const regularRows = useMemo(
    () =>
      splitRegularRows(sortedMembers.filter((m) => m.role === "กรรมการ")),
    [sortedMembers]
  );

  const triggerQuickUpload = (member: HubBoardMember) => {
    setQuickTargetMember(member);
    quickFileInputRef.current?.click();
  };

  const handleQuickFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    const member = quickTargetMember;
    if (quickFileInputRef.current) quickFileInputRef.current.value = "";
    if (!file || !member || !file.type.startsWith("image/")) return;

    setQuickUploadingId(member.id);
    try {
      const compressed = await compressAvatarToDataUrl(file, 400);
      await onSaveBoardMember({
        id: member.id,
        name: member.name,
        type: member.type,
        role: member.role,
        icon: member.icon,
        photo_url: compressed,
        sort_order: member.sort_order ?? 1,
      });
    } catch {
      // ignore invalid image
    } finally {
      setQuickUploadingId(null);
      setQuickTargetMember(null);
    }
  };

  const openAddModal = () => {
    setEditingMember(null);
    setName("");
    setType("");
    setRole("กรรมการ");
    setIcon("award");
    setPhotoUrl("");
    setSortOrder(
      boardMembers.length > 0
        ? Math.max(...boardMembers.map((m) => m.sort_order ?? 0)) + 1
        : 1
    );
    setModalOpen(true);
  };

  const openEditModal = (member: HubBoardMember) => {
    setEditingMember(member);
    setName(member.name);
    setType(member.type);
    setRole(member.role);
    setIcon(member.icon);
    setPhotoUrl(member.photo_url || "");
    setSortOrder(member.sort_order ?? 1);
    setModalOpen(true);
  };

  const handleModalPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (modalFileInputRef.current) modalFileInputRef.current.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setUploadingModalPhoto(true);
    try {
      const compressed = await compressAvatarToDataUrl(file, 400);
      setPhotoUrl(compressed);
    } catch {
      // ignore invalid image
    } finally {
      setUploadingModalPhoto(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveBoardMember({
      id: editingMember?.id,
      name: name.trim(),
      type: type.trim() || "กรรมการผู้ทรงคุณวุฒิ",
      role,
      icon,
      photo_url: photoUrl.trim(),
      sort_order: Number(sortOrder) || 1,
    });
    setModalOpen(false);
    setEditingMember(null);
  };

  const renderChairmanCard = (m: HubBoardMember) => {
    const isUploadingThis = quickUploadingId === m.id;
    return (
      <div
        key={m.id}
        className="hover-lift relative w-full max-w-md mx-auto rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-6 text-center text-white shadow-xl shadow-purple-900/20 border-2 border-pink-300"
      >
        {isAdminMode && (
          <div className="absolute top-3.5 right-3.5 flex items-center gap-1">
            <button
              onClick={() => openEditModal(m)}
              type="button"
              title="แก้ไขข้อมูลกรรมการ"
              className="p-1.5 rounded-lg bg-white/15 hover:bg-amber-500 text-white border border-white/25 transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDeleteBoardMember(m)}
              type="button"
              title="ลบรายชื่อกรรมการ"
              className="p-1.5 rounded-lg bg-white/15 hover:bg-rose-600 text-white border border-white/25 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="relative w-24 h-24 mx-auto mb-3.5">
          {m.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={m.photo_url}
              alt={m.name}
              className="w-24 h-24 rounded-full object-cover border-[3px] border-pink-200 shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-pink-400/20 border-2 border-pink-300/60 text-pink-200 flex items-center justify-center shadow-inner">
              <BoardMemberIcon icon={m.icon} className="w-10 h-10" />
            </div>
          )}

          {isAdminMode && (
            <button
              onClick={() => triggerQuickUpload(m)}
              disabled={isSaving || isUploadingThis}
              type="button"
              title={`เปลี่ยนรูปโปรไฟล์ ${m.name}`}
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

        <span className="inline-block px-3 py-0.5 rounded-full text-xs font-heading font-semibold bg-pink-200 text-purple-950 mb-2">
          {m.role}
        </span>
        <h3 className="font-heading text-xl font-bold text-white">{m.name}</h3>
        <p className="text-sm text-pink-200 mt-1">{m.type}</p>
      </div>
    );
  };

  const renderMemberCard = (m: HubBoardMember) => {
    const isSecretary = m.role === "กรรมการและเลขานุการ";
    const isUploadingThis = quickUploadingId === m.id;

    return (
      <div
        key={m.id}
        className={`hover-lift relative bg-white rounded-3xl p-5 border shadow-sm flex flex-col items-center text-center ${
          isSecretary
            ? "border-purple-300 ring-2 ring-purple-200/80 bg-gradient-to-b from-purple-50/60 via-white to-pink-50/40 shadow-md"
            : "border-slate-200/90"
        }`}
      >
        {isAdminMode && (
          <div className="absolute top-3 right-3 flex items-center gap-1">
            <button
              onClick={() => openEditModal(m)}
              type="button"
              title="แก้ไขข้อมูลกรรมการ"
              className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDeleteBoardMember(m)}
              type="button"
              title="ลบรายชื่อกรรมการ"
              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="relative w-20 h-20 mb-3">
          {m.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={m.photo_url}
              alt={m.name}
              className={`w-20 h-20 rounded-full object-cover shadow-md border-2 ${
                isSecretary ? "border-purple-400" : "border-pink-200"
              }`}
            />
          ) : (
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center ${
                isSecretary
                  ? "bg-gradient-to-br from-purple-800 to-pink-600 text-pink-100 shadow-md"
                  : "bg-purple-50 text-purple-700 border border-purple-100"
              }`}
            >
              <BoardMemberIcon icon={m.icon} />
            </div>
          )}

          {isAdminMode && (
            <button
              onClick={() => triggerQuickUpload(m)}
              disabled={isSaving || isUploadingThis}
              type="button"
              title={`เปลี่ยนรูปโปรไฟล์ ${m.name}`}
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
          className={`text-[11px] font-heading font-semibold px-2.5 py-0.5 rounded-full mb-2 ${
            isSecretary
              ? "bg-pink-100 text-pink-800 border border-pink-300"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {m.role}
        </span>
        <h4 className="font-heading font-bold text-slate-800 text-base">
          {m.name}
        </h4>
        <p className="text-xs text-slate-500 mt-1">{m.type}</p>
      </div>
    );
  };

  return (
    <section
      id="board"
      className="bg-purple-50/30 dark:bg-transparent border-t border-purple-200/50 dark:border-white/10 py-14 sm:py-20"
    >
      {/* Hidden shared file input for quick 1-click avatar upload */}
      <input
        ref={quickFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleQuickFileChange}
        className="hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-pink-50 text-pink-700 border border-pink-200 mb-2">
            <Users className="w-3.5 h-3.5" /> SCHOOL BOARD • ปี พ.ศ. 2567 –
            ปัจจุบัน
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            คณะกรรมการสถานศึกษาขั้นพื้นฐาน
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) ชุดปัจจุบัน จำนวน{" "}
            {boardMembers.length} ท่าน
          </p>

          {isAdminMode && (
            <button
              onClick={openAddModal}
              type="button"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> เพิ่มคณะกรรมการสถานศึกษา
            </button>
          )}
        </div>

        {/* Tier 1: Chairman */}
        {chairmen.length > 0 && (
          <div className="flex flex-col items-center">
            <div className="w-full flex flex-wrap justify-center gap-4">
              {chairmen.map(renderChairmanCard)}
            </div>
            {(secretaries.length > 0 || regularRows.length > 0) && (
              <div className="w-0.5 h-7 bg-gradient-to-b from-pink-400 to-purple-300 mx-auto" />
            )}
          </div>
        )}

        {/* Tier 2: Secretary (School Director) */}
        {secretaries.length > 0 && (
          <div className="flex flex-col items-center">
            <div className="w-full max-w-sm mx-auto space-y-4">
              {secretaries.map(renderMemberCard)}
            </div>
            {regularRows.length > 0 && (
              <div className="w-0.5 h-7 bg-gradient-to-b from-purple-300 to-purple-200 mx-auto" />
            )}
          </div>
        )}

        {/* Tier 3: Remaining Board Members (Symmetrical Staircase Rows) */}
        {regularRows.length > 0 && (
          <div className="space-y-4 sm:space-y-5">
            {regularRows.map((row, idx) => (
              <div
                key={idx}
                className={`grid gap-4 sm:gap-5 ${getRowGridClass(row.length)}`}
              >
                {row.map(renderMemberCard)}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin Add / Edit Board Member Modal */}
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
                  <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-800">
                    {editingMember
                      ? "แก้ไขข้อมูลคณะกรรมการสถานศึกษา"
                      : "เพิ่มคณะกรรมการสถานศึกษาใหม่"}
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
                {/* Avatar Upload */}
                <div className="flex items-center gap-4">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl}
                      alt="รูปโปรไฟล์"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={modalFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleModalPhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingModalPhoto}
                      onClick={() => modalFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-heading font-semibold text-white bg-purple-700 hover:bg-purple-800 cursor-pointer"
                    >
                      {uploadingModalPhoto ? (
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

                <div>
                  <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                    ชื่อ – สกุล *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="เช่น นายสมชาย ใจดี"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ตำแหน่งในคณะกรรมการ *
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as BoardRole)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                    >
                      <option value="ประธานกรรมการ">ประธานกรรมการ</option>
                      <option value="กรรมการและเลขานุการ">
                        กรรมการและเลขานุการ
                      </option>
                      <option value="กรรมการ">กรรมการ</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ประเภทผู้แทน *
                    </label>
                    <input
                      type="text"
                      required
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      placeholder="เช่น ผู้แทนผู้ปกครอง, ผู้ทรงคุณวุฒิ"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ไอคอน (กรณีไม่มีรูปโปรไฟล์)
                    </label>
                    <select
                      value={icon}
                      onChange={(e) => setIcon(e.target.value as BoardIconName)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm bg-white"
                    >
                      {BOARD_ICON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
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
                    disabled={isSaving || uploadingModalPhoto}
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
