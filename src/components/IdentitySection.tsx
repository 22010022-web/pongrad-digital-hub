"use client";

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
    tag: "VISION",
    label: "วิสัยทัศน์ของโรงเรียน",
    title: "ผู้เรียนเป็นคนดี มีคุณภาพตามเกณฑ์มาตรฐานการศึกษา",
    subtitle:
      "มุ่งพัฒนาผู้เรียนให้เพียบพร้อมทั้งคุณธรรม ความรู้ และทักษะแห่งอนาคต",
    Icon: Eye,
  },
  {
    no: "02",
    tag: "MOTTO",
    label: "คำขวัญของโรงเรียน",
    title: "สามัคคี ทวีปัญญา รักษาสัตย์",
    subtitle:
      "หลอมรวมพลังความร่วมมือ ใฝ่รู้คู่ปัญญา และยึดมั่นในความซื่อสัตย์สุจริต",
    Icon: ShieldCheck,
  },
  {
    no: "03",
    tag: "PHILOSOPHY",
    label: "ปรัชญาของโรงเรียน",
    title: "สามคฺคี ปรมํ พลํ",
    subtitle:
      "“สามัคคี เป็นพลังอย่างยิ่ง” — พลังแห่งความร่วมใจของครู นักเรียน วัด และชุมชน",
    Icon: BookMarked,
  },
  {
    no: "04",
    tag: "FOCUS",
    label: "จุดเน้นสถานศึกษา",
    title: "โรงเรียนวิถีพุทธ",
    subtitle:
      "ปลูกฝังคุณธรรม จริยธรรม และดำเนินชีวิตตามหลักไตรสิกขาอย่างยั่งยืน",
    Icon: Sun,
  },
] as const;

function LiquidGlassIdentityCard({
  card,
}: {
  card: (typeof IDENTITY_CARDS)[number];
}) {
  const { no, tag, label, title, subtitle, Icon } = card;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    el.style.setProperty("--mouse-x", `${pctX}%`);
    el.style.setProperty("--mouse-y", `${pctY}%`);

    const rotateY = (x / rect.width - 0.5) * 8;
    const rotateX = (y / rect.height - 0.5) * -8;
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-[28px] p-6 transition-transform duration-300 ease-out glass-noise border border-white/75 dark:border-white/20 bg-gradient-to-br from-white/60 via-white/35 to-pink-200/20 dark:from-white/[0.11] dark:via-white/[0.04] dark:to-pink-500/[0.09] backdrop-blur-[24px] backdrop-saturate-[165%] shadow-[0_12px_36px_rgba(124,58,237,0.12),inset_0_1px_1.5px_rgba(255,255,255,0.92),inset_0_-1px_1px_rgba(236,72,153,0.14)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.42),inset_0_1px_1px_rgba(255,255,255,0.4),inset_0_-1px_1px_rgba(236,72,153,0.18)] flex flex-col justify-between"
    >
      {/* Dynamic Specular Glare Following Cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(320px circle at var(--mouse-x, 25%) var(--mouse-y, 20%), rgba(255,255,255,0.52), rgba(244,114,182,0.10) 45%, transparent 72%)",
        }}
      />

      {/* Top Crisp Rim Shine (Signature iOS 2026 Liquid Glass) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      <div className="relative z-10">
        {/* Top Row: Frosted Glass Tag Pill + Glass Icon */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 dark:border-pink-400/30 bg-purple-500/12 dark:bg-pink-500/15 px-3 py-1 text-[10px] font-heading font-semibold tracking-wider text-purple-800 dark:text-pink-200 uppercase backdrop-blur-md">
            <Sparkles className="w-2.5 h-2.5" />
            {tag} • {no}
          </span>

          <div className="w-10 h-10 rounded-2xl border border-white/60 dark:border-white/25 bg-gradient-to-br from-purple-600/85 to-pink-500/85 text-white shadow-[0_6px_16px_rgba(124,58,237,0.28),inset_0_1px_1px_rgba(255,255,255,0.55)] backdrop-blur-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        {/* Category Subtitle */}
        <p className="text-xs font-heading font-semibold text-purple-700 dark:text-pink-200/90 mb-1">
          {label}
        </p>

        {/* Main Statement */}
        <h4 className="font-heading text-lg sm:text-[19px] font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
          {title}
        </h4>

        {/* Animated Thin Glowing Line (iOS 2026 Showcase Style) */}
        <div className="relative mt-3 h-[2px] w-full overflow-hidden rounded-full bg-purple-500/20 dark:bg-white/15">
          <div className="h-full w-20 rounded-full bg-gradient-to-r from-purple-500 via-pink-400 to-transparent transition-all duration-500 group-hover:w-full" />
          <div className="animate-shimmer-line pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
        </div>

        {/* Description */}
        <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-white/80">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function IdentitySection() {
  return (
    <section
      id="identity"
      className="relative bg-transparent border-b border-purple-200/50 dark:border-white/10 py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-white/60 dark:bg-white/10 text-purple-700 dark:text-pink-200 border border-purple-200/70 dark:border-white/20 backdrop-blur-md mb-2.5 shadow-xs">
            <Compass className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" />{" "}
            SCHOOL IDENTITY
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            อัตลักษณ์และแนวทางการจัดการศึกษา
          </h2>
          <p className="text-slate-600 dark:text-white/70 text-sm sm:text-base mt-2">
            หลักยึดและอุดมการณ์ในการพัฒนาผู้เรียนของโรงเรียนวัดโป่งแรด
            (ปคุณวิทยาคาร)
          </p>
        </div>

        {/* 1. Signature Liquid Glass Highlight Banner: ปณิธานสูงสุด */}
        <div className="group relative mb-7 rounded-[32px] bg-gradient-to-br from-purple-950 via-purple-800 to-pink-700 p-7 sm:p-10 text-center text-white shadow-2xl shadow-purple-950/25 border border-pink-300/45 overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
          <div className="pointer-events-none absolute inset-0 hero-pattern opacity-70" />
          <div className="pointer-events-none absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-purple-400/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-pink-400/30 blur-3xl" />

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

            <div className="relative mt-3 h-[2px] w-48 sm:w-72 overflow-hidden rounded-full bg-white/20">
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

        {/* 2–5. Liquid Glass Stage with Ambient Refraction Orbs Behind the 4 Cards */}
        <div className="relative rounded-[34px] p-4 sm:p-6 border border-purple-200/60 dark:border-white/15 bg-white/25 dark:bg-white/[0.02] backdrop-blur-md overflow-hidden">
          {/* Colorful Refraction Orbs Behind Cards (so Liquid Glass visibly blurs & refracts like iOS 2026) */}
          <div className="pointer-events-none absolute -top-10 left-8 w-44 h-44 rounded-full bg-gradient-to-tr from-purple-500/45 to-fuchsia-400/40 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 right-12 w-52 h-52 rounded-full bg-gradient-to-bl from-pink-500/45 to-purple-400/35 blur-2xl" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-32 rounded-full bg-gradient-to-r from-purple-400/30 via-pink-400/30 to-fuchsia-400/30 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IDENTITY_CARDS.map((card) => (
              <LiquidGlassIdentityCard key={card.no} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
