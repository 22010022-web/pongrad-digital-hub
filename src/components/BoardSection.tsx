import {
  Award,
  Building2,
  Crown,
  FileSignature,
  GraduationCap,
  HeartHandshake,
  Home,
  Landmark,
  Sun,
  Users,
} from "lucide-react";
import { BOARD_MEMBERS } from "@/data/schoolData";
import type { BoardMember } from "@/types/hub";

function BoardMemberIcon({ icon }: { icon: BoardMember["icon"] }) {
  switch (icon) {
    case "graduation-cap":
      return <GraduationCap className="w-5 h-5" />;
    case "building-2":
      return <Building2 className="w-5 h-5" />;
    case "landmark":
      return <Landmark className="w-5 h-5" />;
    case "award":
      return <Award className="w-5 h-5" />;
    case "heart-handshake":
      return <HeartHandshake className="w-5 h-5" />;
    case "home":
      return <Home className="w-5 h-5" />;
    case "sun":
      return <Sun className="w-5 h-5" />;
    case "file-signature":
      return <FileSignature className="w-5 h-5" />;
  }
}

export function BoardSection() {
  return (
    <section
      id="board"
      className="bg-gradient-to-b from-purple-50/50 to-white border-t border-purple-100/80 py-14 sm:py-20"
    >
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
          </p>
        </div>

        {/* Chairman Highlight Card (Top of Org Chart) */}
        <div className="max-w-md mx-auto mb-8">
          <div className="hover-lift relative rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 p-6 text-center text-white shadow-xl shadow-purple-900/20 border-2 border-pink-300">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-pink-400/20 border border-pink-300/60 text-pink-200 flex items-center justify-center mb-3">
              <Crown className="w-7 h-7" />
            </div>
            <span className="inline-block px-3 py-0.5 rounded-full text-xs font-heading font-semibold bg-pink-200 text-purple-950 mb-2">
              ประธานกรรมการ
            </span>
            <h3 className="font-heading text-xl font-bold text-white">
              นายธีระ วงษ์เจริญ
            </h3>
            <p className="text-sm text-pink-200 mt-1">ผู้ทรงคุณวุฒิ</p>
          </div>
          {/* Vertical Connector Line */}
          <div className="hidden sm:block w-0.5 h-8 bg-gradient-to-b from-pink-400 to-purple-200 mx-auto" />
        </div>

        {/* Remaining 8 Board Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {BOARD_MEMBERS.map((m) => (
            <div
              key={m.no}
              className={`hover-lift bg-white rounded-3xl p-5 border shadow-sm flex flex-col items-center text-center ${
                m.isSecretary
                  ? "border-purple-300 ring-1 ring-purple-200 bg-purple-50/30"
                  : "border-slate-200/90"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${
                  m.isSecretary
                    ? "bg-purple-700 text-pink-200"
                    : "bg-purple-50 text-purple-700 border border-purple-100"
                }`}
              >
                <BoardMemberIcon icon={m.icon} />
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
          ))}
        </div>
      </div>
    </section>
  );
}
