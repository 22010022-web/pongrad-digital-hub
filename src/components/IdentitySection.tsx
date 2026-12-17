import {
  BookMarked,
  Compass,
  Crown,
  Eye,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

const IDENTITY_CARDS = [
  {
    no: "01",
    label: "วิสัยทัศน์ (Vision)",
    title: "ผู้เรียนเป็นคนดี มีคุณภาพตามเกณฑ์มาตรฐานการศึกษา",
    subtitle: "มุ่งพัฒนาผู้เรียนให้เพียบพร้อมทั้งคุณธรรม ความรู้ และทักษะแห่งอนาคต",
    Icon: Eye,
    accentBar: "from-pink-500 via-fuchsia-500 to-purple-500",
    iconBox:
      "from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/30",
    badgeText: "text-pink-600 dark:text-pink-300",
    glowOrb: "bg-pink-400/25",
    lineGrad: "from-pink-500 via-fuchsia-400 to-transparent",
  },
  {
    no: "02",
    label: "คำขวัญของโรงเรียน",
    title: "สามัคคี ทวีปัญญา รักษาสัตย์",
    subtitle: "หลอมรวมพลังความร่วมมือ ใฝ่รู้คู่ปัญญา และยึดมั่นในความซื่อสัตย์สุจริต",
    Icon: ShieldCheck,
    accentBar: "from-emerald-400 via-teal-500 to-emerald-600",
    iconBox:
      "from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30",
    badgeText: "text-emerald-700 dark:text-emerald-300",
    glowOrb: "bg-emerald-400/25",
    lineGrad: "from-emerald-500 via-teal-400 to-transparent",
  },
  {
    no: "03",
    label: "ปรัชญาของโรงเรียน",
    title: "สามคฺคี ปรมํ พลํ",
    subtitle: "“สามัคคี เป็นพลังอย่างยิ่ง” — พลังแห่งความร่วมใจของครู นักเรียน วัด และชุมชน",
    Icon: BookMarked,
    accentBar: "from-rose-500 via-pink-600 to-purple-700",
    iconBox:
      "from-rose-600 to-purple-800 text-pink-100 shadow-lg shadow-rose-600/30",
    badgeText: "text-rose-700 dark:text-rose-300",
    glowOrb: "bg-rose-400/25",
    lineGrad: "from-rose-500 via-pink-400 to-transparent",
  },
  {
    no: "04",
    label: "จุดเน้นสถานศึกษา",
    title: "โรงเรียนวิถีพุทธ",
    subtitle:
      "ปลูกฝังคุณธรรม จริยธรรม และดำเนินชีวิตตามหลักไตรสิกขาและวิถีชาวพุทธอย่างยั่งยืน",
    Icon: Sun,
    accentBar: "from-sky-500 via-blue-600 to-indigo-600",
    iconBox:
      "from-blue-600 to-indigo-700 text-sky-100 shadow-lg shadow-blue-600/30",
    badgeText: "text-blue-700 dark:text-sky-300",
    glowOrb: "bg-blue-400/25",
    lineGrad: "from-blue-500 via-sky-400 to-transparent",
  },
] as const;

export function IdentitySection() {
  return (
    <section
      id="identity"
      className="relative bg-white/25 dark:bg-transparent border-b border-purple-200/50 dark:border-white/10 py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2.5 shadow-xs">
            <Compass className="w-3.5 h-3.5 text-pink-600" /> SCHOOL IDENTITY
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
            อัตลักษณ์และแนวทางการจัดการศึกษา
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            หลักยึดและอุดมการณ์ในการพัฒนาผู้เรียนของโรงเรียนวัดโป่งแรด
            (ปคุณวิทยาคาร)
          </p>
        </div>

        {/* 1. Signature Liquid Glass Highlight Banner: ปณิธานสูงสุด */}
        <div className="group relative mb-7 rounded-[32px] bg-gradient-to-br from-purple-950 via-purple-800 to-pink-700 p-7 sm:p-10 text-center text-white shadow-2xl shadow-purple-950/25 border border-pink-300/50 overflow-hidden">
          {/* Top Rim Specular Shine */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent" />
          {/* Pattern & Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 hero-pattern opacity-70" />
          <div className="pointer-events-none absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-purple-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-pink-400/30 blur-3xl" />

          {/* Subtle Decorative Quote Watermarks */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute left-8 top-4 font-heading text-8xl font-black text-white/10 leading-none"
          >
            “
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute right-8 bottom-0 font-heading text-8xl font-black text-pink-200/10 leading-none"
          >
            ”
          </span>

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-heading font-semibold bg-white/15 text-pink-100 border border-pink-200/40 backdrop-blur-md shadow-md mb-4">
              <Crown className="w-3.5 h-3.5 text-amber-300" />
              <span>ปณิธานสูงสุดของโรงเรียน</span>
              <Sparkles className="w-3 h-3 text-pink-200" />
            </span>

            <h3 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-wide leading-[1.45] py-1.5 text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-pink-200 drop-shadow-sm">
              “สร้างคนดีเหนือสิ่งอื่นใด”
            </h3>

            {/* Traveling Shimmer Line */}
            <div className="relative mt-4 h-[2px] w-48 sm:w-72 overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-full bg-gradient-to-r from-transparent via-pink-300 to-transparent opacity-80" />
              <div className="animate-shimmer-line pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>

            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/20 border border-white/15 text-[11px] sm:text-xs font-heading text-purple-100/90 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 border border-white/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-white/60 -ml-1" />
              <span>อัตลักษณ์สีประจำโรงเรียน ม่วง – ชมพู • โรงเรียนวิถีพุทธ</span>
            </div>
          </div>
        </div>

        {/* 2–5. 4 Liquid Glass Bento Identity Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IDENTITY_CARDS.map(
            ({
              no,
              label,
              title,
              subtitle,
              Icon,
              accentBar,
              iconBox,
              badgeText,
              glowOrb,
              lineGrad,
            }) => (
              <div
                key={no}
                className="group hover-lift liquid-glass glass-noise relative rounded-[28px] p-6 overflow-hidden flex flex-col justify-between"
              >
                {/* Top Luminous Accent Strip */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentBar} opacity-90`}
                />
                {/* Hover Ambient Corner Glow */}
                <div
                  className={`pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full ${glowOrb} blur-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Top Row: Icon + Number Watermark */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconBox} flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-heading text-2xl font-black text-purple-900/10 dark:text-white/15 select-none">
                      {no}
                    </span>
                  </div>

                  {/* Category Label */}
                  <span
                    className={`block text-[11px] font-heading font-bold uppercase tracking-wider mb-1.5 ${badgeText}`}
                  >
                    {label}
                  </span>

                  {/* Main Identity Statement */}
                  <h4 className="font-heading font-bold text-slate-900 text-lg sm:text-[19px] leading-snug">
                    {title}
                  </h4>

                  {/* Animated Accent Line */}
                  <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-purple-500/15 dark:bg-white/10">
                    <div
                      className={`h-full w-14 rounded-full bg-gradient-to-r ${lineGrad} transition-all duration-500 group-hover:w-full`}
                    />
                  </div>

                  {/* Supporting Description */}
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-3 leading-relaxed">
                    {subtitle}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
