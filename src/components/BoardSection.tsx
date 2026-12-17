"use client";

import { useRef, useState } from "react";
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
  Sun,
  Trash2,
  Users,
} from "lucide-react";
import { BOARD_MEMBERS } from "@/data/schoolData";
import { compressAvatarToDataUrl } from "@/lib/imageUtils";
import type { BoardMember, BoardPhotosMap } from "@/types/hub";

interface BoardSectionProps {
  boardPhotos: BoardPhotosMap;
  isAdminMode: boolean;
  isSaving: boolean;
  onUpdateBoardPhoto: (memberNo: number, photoUrl: string) => Promise<void>;
}

function BoardMemberIcon({ icon }: { icon: BoardMember["icon"] }) {
  switch (icon) {
    case "graduation-cap":
      return <GraduationCap className="w-6 h-6" />;
    case "building-2":
      return <Building2 className="w-6 h-6" />;
    case "landmark":
      return <Landmark className="w-6 h-6" />;
    case "award":
      return <Award className="w-6 h-6" />;
    case "heart-handshake":
      return <HeartHandshake className="w-6 h-6" />;
    case "home":
      return <Home className="w-6 h-6" />;
    case "sun":
      return <Sun className="w-6 h-6" />;
    case "file-signature":
      return <FileSignature className="w-6 h-6" />;
  }
}

export function BoardSection({
  boardPhotos,
  isAdminMode,
  isSaving,
  onUpdateBoardPhoto,
}: BoardSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetMemberNo, setTargetMemberNo] = useState<number | null>(null);
  const [uploadingNo, setUploadingNo] = useState<number | null>(null);

  const triggerUpload = (memberNo: number) => {
    setTargetMemberNo(memberNo);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const memberNo = targetMemberNo;
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (!file || memberNo === null || !file.type.startsWith("image/")) return;

    setUploadingNo(memberNo);
    try {
      const compressed = await compressAvatarToDataUrl(file, 400);
      await onUpdateBoardPhoto(memberNo, compressed);
    } catch {
      // ignore invalid image
    } finally {
      setUploadingNo(null);
      setTargetMemberNo(null);
    }
  };

  const chairmanPhoto = boardPhotos["1"] || "";
  const secretaryMember = BOARD_MEMBERS.find((m) => m.isSecretary);
  const regularMembers = BOARD_MEMBERS.filter((m) => !m.isSecretary);
  const topRowMembers = regularMembers.slice(0, 3);
  const bottomRowMembers = regularMembers.slice(3);

  const renderMemberCard = (m: BoardMember) => {
    const memberPhoto = boardPhotos[String(m.no)] || "";
    const isUploadingThis = uploadingNo === m.no;

    return (
      <div
        key={m.no}
        className={`hover-lift bg-white rounded-3xl p-5 border shadow-sm flex flex-col items-center text-center ${
          m.isSecretary
            ? "border-purple-300 ring-2 ring-purple-200/80 bg-gradient-to-b from-purple-50/60 via-white to-pink-50/40 shadow-md"
            : "border-slate-200/90"
        }`}
      >
        <div className="relative w-20 h-20 mb-3">
          {memberPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={memberPhoto}
              alt={m.name}
              className={`w-20 h-20 rounded-full object-cover shadow-md border-2 ${
                m.isSecretary ? "border-purple-400" : "border-pink-200"
              }`}
            />
          ) : (
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center ${
                m.isSecretary
                  ? "bg-gradient-to-br from-purple-800 to-pink-600 text-pink-100 shadow-md"
                  : "bg-purple-50 text-purple-700 border border-purple-100"
              }`}
            >
              <BoardMemberIcon icon={m.icon} />
            </div>
          )}

          {isAdminMode && (
            <div className="absolute -bottom-1 -right-1 flex items-center gap-1">
              <button
                onClick={() => triggerUpload(m.no)}
                disabled={isSaving || isUploadingThis}
                type="button"
                title={`เปลี่ยนรูปโปรไฟล์ ${m.name}`}
                className="w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
              >
                {isUploadingThis ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
              </button>
              {memberPhoto && (
                <button
                  onClick={() => void onUpdateBoardPhoto(m.no, "")}
                  disabled={isSaving}
                  type="button"
                  title="ลบรูปโปรไฟล์"
                  className="w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>

        <span
          className={`text-[11px] font-heading font-semibold px-2.5 py-0.5 rounded-full mb-2 ${
            m.isSecretary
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
      {/* Hidden shared file input for quick avatar upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-pink-50 text-pink-700 border border-pink-200 mb-2">
            <Users className="w-3.5 h-3.5" /> SCHOOL BOARD • ปี พ.ศ. 2567 –
            ปัจจุบัน
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            คณะกรรมการสถานศึกษาขั้นพื้นฐาน
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) ชุดปัจจุบัน จำนวน 9 ท่าน
            {isAdminMode && (
              <span className="block text-xs text-amber-700 font-medium mt-1">
                โหมดแอดมิน: คลิกไอคอนกล้องที่รูปโปรไฟล์เพื่อเปลี่ยนรูปของแต่ละท่านได้ทันที
              </span>
            )}
          </p>
        </div>

        {/* Tier 1: Chairman Highlight Card (Top of Org Chart — #1) */}
        <div className="max-w-md mx-auto">
          <div className="hover-lift relative rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-6 text-center text-white shadow-xl shadow-purple-900/20 border-2 border-pink-300">
            <div className="relative w-24 h-24 mx-auto mb-3.5">
              {chairmanPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={chairmanPhoto}
                  alt="นายธีระ วงษ์เจริญ"
                  className="w-24 h-24 rounded-full object-cover border-[3px] border-pink-200 shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-pink-400/20 border-2 border-pink-300/60 text-pink-200 flex items-center justify-center shadow-inner">
                  <Crown className="w-10 h-10" />
                </div>
              )}

              {isAdminMode && (
                <div className="absolute -bottom-1 -right-1 flex items-center gap-1">
                  <button
                    onClick={() => triggerUpload(1)}
                    disabled={isSaving || uploadingNo === 1}
                    type="button"
                    title="เปลี่ยนรูปโปรไฟล์ประธานกรรมการ"
                    className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
                  >
                    {uploadingNo === 1 ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Camera className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {chairmanPhoto && (
                    <button
                      onClick={() => void onUpdateBoardPhoto(1, "")}
                      disabled={isSaving}
                      type="button"
                      title="ลบรูปโปรไฟล์"
                      className="w-7 h-7 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-md border-2 border-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer disabled:opacity-60"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <span className="inline-block px-3 py-0.5 rounded-full text-xs font-heading font-semibold bg-pink-200 text-purple-950 mb-2">
              ประธานกรรมการ
            </span>
            <h3 className="font-heading text-xl font-bold text-white">
              นายธีระ วงษ์เจริญ
            </h3>
            <p className="text-sm text-pink-200 mt-1">ผู้ทรงคุณวุฒิ</p>
          </div>
          {/* Connector Line to Tier 2 */}
          <div className="w-0.5 h-7 bg-gradient-to-b from-pink-400 to-purple-300 mx-auto" />
        </div>

        {/* Tier 2: School Director (กรรมการและเลขานุการ) */}
        {secretaryMember && (
          <div className="max-w-sm mx-auto">
            {renderMemberCard(secretaryMember)}
            {/* Connector Line to Tier 3 */}
            <div className="w-0.5 h-7 bg-gradient-to-b from-purple-300 to-purple-200 mx-auto" />
          </div>
        )}

        {/* Tier 3: Remaining 7 Board Members (Symmetrical 3 + 4 Staircase) */}
        <div className="space-y-4 sm:space-y-5">
          {topRowMembers.length > 0 && (
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {topRowMembers.map(renderMemberCard)}
            </div>
          )}
          {bottomRowMembers.length > 0 && (
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {bottomRowMembers.map(renderMemberCard)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
