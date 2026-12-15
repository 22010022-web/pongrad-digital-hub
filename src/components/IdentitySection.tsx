import {
  BookMarked,
  Compass,
  Crown,
  Eye,
  ShieldCheck,
  Sun,
} from "lucide-react";

export function IdentitySection() {
  return (
    <section
      id="identity"
      className="bg-white border-b border-slate-200/80 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
            <Compass className="w-3.5 h-3.5 text-pink-600" /> SCHOOL IDENTITY
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            อัตลักษณ์และแนวทางการจัดการศึกษา
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-1.5">
            หลักยึดและอุดมการณ์ในการพัฒนาผู้เรียนของโรงเรียนวัดโป่งแรด
            (ปคุณวิทยาคาร)
          </p>
        </div>

        {/* 1. Highlight Card: ปณิธานสูงสุด (ม่วง-ชมพู) */}
        <div className="mb-6 rounded-3xl bg-gradient-to-r from-purple-900 via-purple-800 to-pink-700 p-6 sm:p-8 text-center text-white shadow-xl shadow-purple-900/15 border-2 border-pink-400/80 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-pink-400/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-pink-200 text-purple-950 mb-3">
              <Crown className="w-3.5 h-3.5" /> ปณิธานสูงสุดของโรงเรียน
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-pink-100 tracking-wide">
              “สร้างคนดีเหนือสิ่งอื่นใด”
            </h3>
          </div>
        </div>

        {/* 2-5. Grid 4 Identity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* วิสัยทัศน์ (ชมพู) */}
          <div className="hover-lift rounded-3xl p-6 bg-gradient-to-br from-pink-50 to-white border-2 border-pink-200 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-2xl bg-pink-600 text-white flex items-center justify-center mb-4 shadow-sm">
              <Eye className="w-5 h-5" />
            </div>
            <span className="text-xs font-heading font-semibold text-pink-700 uppercase tracking-wider mb-1">
              วิสัยทัศน์ (Vision)
            </span>
            <h4 className="font-heading font-bold text-slate-900 text-lg leading-snug">
              ผู้เรียนเป็นคนดี มีคุณภาพตามเกณฑ์มาตรฐานการศึกษา
            </h4>
          </div>

          {/* คำขวัญของโรงเรียน (เขียวมรกต) */}
          <div className="hover-lift rounded-3xl p-6 bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-emerald-100 flex items-center justify-center mb-4 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-heading font-semibold text-emerald-700 uppercase tracking-wider mb-1">
              คำขวัญของโรงเรียน
            </span>
            <h4 className="font-heading font-bold text-slate-900 text-lg leading-snug">
              สามัคคี ทวีปัญญา รักษาสัตย์
            </h4>
          </div>

          {/* ปรัชญาของโรงเรียน (แดงเลือดหมู) */}
          <div className="hover-lift rounded-3xl p-6 bg-gradient-to-br from-rose-50 to-white border-2 border-rose-200 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-2xl bg-rose-900 text-pink-200 flex items-center justify-center mb-4 shadow-sm">
              <BookMarked className="w-5 h-5" />
            </div>
            <span className="text-xs font-heading font-semibold text-rose-800 uppercase tracking-wider mb-1">
              ปรัชญาของโรงเรียน
            </span>
            <h4 className="font-heading font-bold text-rose-950 text-lg leading-snug">
              สามคฺคี ปรมํ พลํ
            </h4>
            <p className="text-sm text-slate-600 mt-1.5 font-medium">
              “สามัคคี เป็นพลังอย่างยิ่ง”
            </p>
          </div>

          {/* จุดเน้นสถานศึกษา (สีน้ำเงิน - โรงเรียนวิถีพุทธ) */}
          <div className="hover-lift rounded-3xl p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 shadow-sm flex flex-col">
            <div className="w-11 h-11 rounded-2xl bg-blue-700 text-pink-200 flex items-center justify-center mb-4 shadow-sm">
              <Sun className="w-5 h-5" />
            </div>
            <span className="text-xs font-heading font-semibold text-blue-700 uppercase tracking-wider mb-1">
              จุดเน้นสถานศึกษา
            </span>
            <h4 className="font-heading font-bold text-blue-950 text-lg leading-snug">
              โรงเรียนวิถีพุทธ
            </h4>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              ปลูกฝังคุณธรรม จริยธรรม
              และดำเนินชีวิตตามหลักไตรสิกขาและวิถีชาวพุทธอย่างยั่งยืน
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
