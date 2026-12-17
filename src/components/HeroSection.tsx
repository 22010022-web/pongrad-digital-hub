import {
  Award,
  BookOpen,
  Cpu,
  Eye,
  GraduationCap,
  Image as ImageIcon,
  Landmark,
  LayoutGrid,
  Pencil,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import {
  getSchoolAgeYears,
  resolveAcademicYear,
} from "@/lib/schoolYear";
import type { HeroBackgroundConfig, StudentStats } from "@/types/hub";
import { AnimatedCounter } from "./AnimatedCounter";

interface HeroSectionProps {
  projectCount: number;
  staffCount: number;
  studentStats: StudentStats;
  visitorCount: number | null;
  heroBackground: HeroBackgroundConfig;
  isAdminMode: boolean;
  onEditBackground: () => void;
  onEditStudentStats: () => void;
}

export function HeroSection({
  projectCount,
  staffCount,
  studentStats,
  visitorCount,
  heroBackground,
  isAdminMode,
  onEditBackground,
  onEditStudentStats,
}: HeroSectionProps) {
  const hasBgImage =
    Boolean(heroBackground.image_url?.trim()) && heroBackground.opacity > 0;
  const schoolAge = getSchoolAgeYears();
  const displayAcademicYear = resolveAcademicYear(studentStats.academic_year);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-800 to-pink-700 text-white"
    >
      {/* Faint School Background Image */}
      {hasBgImage && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroBackground.image_url}
            alt="ภาพบรรยากาศพื้นหลังโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
            style={{
              opacity: heroBackground.opacity,
              objectPosition: heroBackground.position || "center",
            }}
            className="w-full h-full object-cover scale-[1.02] transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-950/35 via-purple-900/20 to-purple-950/45" />
        </div>
      )}

      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="absolute -top-28 -right-28 w-80 h-80 bg-pink-500/30 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute -bottom-28 -left-28 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl pointer-events-none animate-float-delayed" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-fuchsia-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      {/* Admin Edit Background Button */}
      {isAdminMode && (
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onEditBackground}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-amber-500/90 hover:bg-amber-500 backdrop-blur-md border border-amber-300/60 shadow-lg transition-all active:scale-95 cursor-pointer"
            title="เปลี่ยนภาพพื้นหลังส่วนหัวเว็บ"
          >
            <ImageIcon className="w-4 h-4" />
            <span>เปลี่ยนภาพพื้นหลัง</span>
          </button>
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Official School Emblem */}
          <div className="mb-4 relative">
            <div className="absolute inset-0 rounded-full bg-pink-300/35 blur-xl scale-110 pointer-events-none" />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/95 p-1.5 shadow-xl shadow-purple-950/30 border-2 border-pink-200/90 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/school-logo.png"
                alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                className="w-full h-full object-contain drop-shadow-xs"
              />
            </div>
          </div>

          {/* Heritage Badge + Buddhist Way School Badge */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-5">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full glass-dark text-[11px] sm:text-sm text-pink-200 font-heading font-medium shadow-lg whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-300 flex-shrink-0" />
              <span>
                ก่อตั้ง{" "}
                <span className="sm:hidden">17 ม.ค. 2467</span>
                <span className="hidden sm:inline">17 มกราคม พ.ศ. 2467</span>
                {" "}({schoolAge} ปี)
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 text-[11px] sm:text-sm text-pink-100 font-heading font-semibold border border-pink-300/70 shadow-lg shadow-blue-900/30 whitespace-nowrap">
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-200 flex-shrink-0" />
              <span>โรงเรียนวิถีพุทธ</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full glass-dark text-[11px] sm:text-sm text-emerald-200 font-heading font-medium shadow-lg whitespace-nowrap">
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-300 flex-shrink-0" />
              <span>
                ผู้เข้าชม{" "}
                <strong className="text-white">
                  {visitorCount !== null
                    ? visitorCount.toLocaleString("th-TH")
                    : "..."}
                </strong>{" "}
                ครั้ง
              </span>
            </div>
          </div>

          {/* School Title + Liquid Glass Animated Shimmer Line */}
          <h2 className="font-heading text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-snug sm:leading-tight drop-shadow-sm text-balance">
            <span className="inline-block whitespace-nowrap">
              โรงเรียนวัดโป่งแรด
            </span>{" "}
            <span className="inline-block whitespace-nowrap py-1 text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-pink-300 to-white">
              (ปคุณวิทยาคาร)
            </span>
          </h2>
          <div className="relative mt-3 h-[2px] w-48 sm:w-80 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-transparent via-pink-300 to-transparent opacity-80" />
            <div className="animate-shimmer-line pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent opacity-95" />
          </div>
          <p className="mt-3 font-heading text-sm sm:text-lg font-medium text-pink-200 tracking-wide text-balance">
            <span className="inline-block">ปณิธานสูงสุดของโรงเรียน:</span>{" "}
            <span className="inline-block whitespace-nowrap">
              “สร้างคนดีเหนือสิ่งอื่นใด”
            </span>
          </p>
          <p className="mt-2.5 text-purple-100/95 text-[13px] sm:text-base max-w-2xl leading-relaxed text-balance px-1 sm:px-0">
            เว็บไซต์ทางการและศูนย์รวมระบบสารสนเทศดิจิทัล{" "}
            <span className="whitespace-nowrap">(PONGRAD DIGITAL HUB)</span>{" "}
            <span className="inline-block">ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี</span>{" "}
            <span className="inline-block">สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาจันทบุรี เขต 1</span>
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#digital-hub"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm sm:text-base font-heading font-semibold text-purple-950 bg-gradient-to-r from-pink-200 via-pink-300 to-pink-200 hover:brightness-105 shadow-lg shadow-pink-500/25 transition-all active:scale-95"
            >
              <LayoutGrid className="w-5 h-5 text-purple-900" />
              <span>เข้าสู่ระบบดิจิทัล</span>
            </a>
            <a
              href="#history"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm sm:text-base font-heading font-medium text-white glass-dark hover:bg-white/15 transition-all active:scale-95"
            >
              <BookOpen className="w-5 h-5 text-pink-300" />
              <span>อ่านประวัติโรงเรียน</span>
            </a>
          </div>

          {/* 5 Highlight Stat Cards */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 w-full">
            <a
              href="#history"
              className="glass-dark rounded-2xl p-4 sm:p-5 text-center hover:border-pink-400/60 transition-colors"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-pink-500/20 text-pink-300 flex items-center justify-center mb-2">
                <Landmark className="w-5 h-5" />
              </div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-white">
                พ.ศ. 2467
              </p>
              <p className="text-xs text-purple-100/90 mt-0.5">
                ปีที่ก่อตั้งโรงเรียน
              </p>
            </a>

            <div className="relative glass-dark rounded-2xl p-4 sm:p-5 text-center hover:border-sky-300/70 transition-colors">
              {isAdminMode && (
                <button
                  onClick={onEditStudentStats}
                  type="button"
                  title="แก้ไขจำนวนนักเรียนปัจจุบัน"
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-amber-500/90 hover:bg-amber-500 text-white shadow cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                </button>
              )}
              <a href="#staff" className="block">
                <div className="w-9 h-9 mx-auto rounded-xl bg-sky-500/25 text-sky-200 flex items-center justify-center mb-2">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <p className="font-heading text-xl sm:text-2xl font-bold text-sky-200">
                  <AnimatedCounter value={studentStats.total_students} /> คน
                </p>
                <p className="text-xs text-purple-100/90 mt-0.5">
                  นักเรียนปัจจุบัน (ปี {displayAcademicYear})
                </p>
              </a>
            </div>

            <a
              href="#staff"
              className="glass-dark rounded-2xl p-4 sm:p-5 text-center hover:border-pink-400/60 transition-colors"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-amber-500/20 text-amber-200 flex items-center justify-center mb-2">
                <Users className="w-5 h-5" />
              </div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-white">
                <AnimatedCounter value={staffCount} /> ท่าน
              </p>
              <p className="text-xs text-purple-100/90 mt-0.5">
                ครูและบุคลากรปัจจุบัน
              </p>
            </a>

            <a
              href="#digital-hub"
              className="glass-dark rounded-2xl p-4 sm:p-5 text-center hover:border-pink-400/60 transition-colors"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-2">
                <Cpu className="w-5 h-5" />
              </div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-pink-300">
                <AnimatedCounter value={projectCount} /> ระบบ
              </p>
              <p className="text-xs text-purple-100/90 mt-0.5">
                ศูนย์รวมระบบดิจิทัล
              </p>
            </a>

            <a
              href="#directors"
              className="col-span-2 sm:col-span-1 glass-dark rounded-2xl p-4 sm:p-5 text-center hover:border-pink-400/60 transition-colors"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-pink-500/20 text-pink-300 flex items-center justify-center mb-2">
                <Award className="w-5 h-5" />
              </div>
              <p className="font-heading text-xl sm:text-2xl font-bold text-white">
                <AnimatedCounter value={17} /> ท่าน
              </p>
              <p className="text-xs text-purple-100/90 mt-0.5">
                ทำเนียบผู้บริหาร
              </p>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Wave Divider (Adapts to active School Theme & Light/Dark mode) */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none -mb-px text-[var(--theme-bg-light)] dark:text-[var(--theme-bg-dark)]">
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-12"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32C240 72 480 72 720 40C960 8 1200 8 1440 44V70H0V32Z"
            fill="currentColor"
            fillOpacity="0.45"
          />
          <path
            d="M0 46C300 12 600 12 900 44C1140 68 1320 56 1440 38V70H0V46Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
