"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Database,
  GraduationCap,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Share2,
  Wrench,
} from "lucide-react";
import { DEFAULT_PROJECTS, SCHOOL_THEMES } from "@/data/schoolData";
import { createClient } from "@/lib/supabase/client";
import type {
  HeroBackgroundConfig,
  HubBoardMember,
  HubProject,
  HubSlide,
  HubStaff,
  SchoolThemeId,
  SocialLinksConfig,
  StudentStats,
  ToastItem,
} from "@/types/hub";
import { AdminLoginModal } from "./AdminLoginModal";
import { BackToTopButton } from "./BackToTopButton";
import { BoardSection, type BoardMemberFormValues } from "./BoardSection";
import { ConfirmModal } from "./ConfirmModal";
import { DigitalHubSection } from "./DigitalHubSection";
import { DirectorsSection } from "./DirectorsSection";
import { FloatingSocialDock } from "./FloatingSocialDock";
import { Footer } from "./Footer";
import { HeroBgModal } from "./HeroBgModal";
import { HeroSection } from "./HeroSection";
import { HistorySection } from "./HistorySection";
import { IdentitySection } from "./IdentitySection";
import { LeftSidebar } from "./LeftSidebar";
import { LocationMapSection } from "./LocationMapSection";
import { Navbar } from "./Navbar";
import { ProjectModal, type ProjectFormValues } from "./ProjectModal";
import { RevealOnScroll } from "./RevealOnScroll";
import {
  SchoolShowcaseSlider,
  type SlideFormValues,
} from "./SchoolShowcaseSlider";
import { SocialLinksModal } from "./SocialLinksModal";
import { StaffSection, type StaffFormValues } from "./StaffSection";
import { StudentStatsModal } from "./StudentStatsModal";
import { ToastContainer } from "./ToastContainer";

const LOCAL_STORAGE_KEY = "pongrad_official_hub_projects_v3";
const LOCAL_SLIDES_KEY = "pongrad_official_hub_slides_v1";
const LOCAL_STAFF_KEY = "pongrad_official_hub_staff_v1";
const LOCAL_HERO_BG_KEY = "pongrad_official_hub_hero_bg_v1";
const LOCAL_STUDENT_STATS_KEY = "pongrad_official_hub_student_stats_v1";
const LOCAL_BOARD_MEMBERS_KEY = "pongrad_official_hub_board_members_v1";
const LOCAL_SOCIAL_LINKS_KEY = "pongrad_official_hub_social_links_v1";
const LOCAL_VISITS_KEY = "pongrad_hub_local_visits_v1";
const SESSION_VISITED_KEY = "pongrad_hub_session_visited";

interface PongradHubClientProps {
  initialProjects: HubProject[];
  initialSlides: HubSlide[];
  initialStaff: HubStaff[];
  initialBoardMembers: HubBoardMember[];
  initialHeroBg: HeroBackgroundConfig;
  initialStudentStats: StudentStats;
  initialSocialLinks: SocialLinksConfig;
  initialSchoolTheme: SchoolThemeId;
  initialAdminEmail: string | null;
  initialVisitorCount: number | null;
  supabaseEnabled: boolean;
}

export function PongradHubClient({
  initialProjects,
  initialSlides,
  initialStaff,
  initialBoardMembers,
  initialHeroBg,
  initialStudentStats,
  initialSocialLinks,
  initialSchoolTheme,
  initialAdminEmail,
  initialVisitorCount,
  supabaseEnabled,
}: PongradHubClientProps) {
  const [projects, setProjects] = useState<HubProject[]>(initialProjects);
  const [slides, setSlides] = useState<HubSlide[]>(initialSlides);
  const [staffList, setStaffList] = useState<HubStaff[]>(initialStaff);
  const [boardMembers, setBoardMembers] =
    useState<HubBoardMember[]>(initialBoardMembers);
  const [heroBackground, setHeroBackground] =
    useState<HeroBackgroundConfig>(initialHeroBg);
  const [studentStats, setStudentStats] =
    useState<StudentStats>(initialStudentStats);
  const [socialLinks, setSocialLinks] =
    useState<SocialLinksConfig>(initialSocialLinks);
  const [heroBgModalOpen, setHeroBgModalOpen] = useState<boolean>(false);
  const [studentStatsModalOpen, setStudentStatsModalOpen] =
    useState<boolean>(false);
  const [socialModalOpen, setSocialModalOpen] = useState<boolean>(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(
    initialVisitorCount
  );
  const [currentCategory, setCurrentCategory] = useState<string>("ทั้งหมด");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [adminEmail, setAdminEmail] = useState<string | null>(
    initialAdminEmail
  );
  const [isAdminMode, setIsAdminMode] = useState<boolean>(
    Boolean(initialAdminEmail)
  );
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [schoolTheme, setSchoolTheme] =
    useState<SchoolThemeId>(initialSchoolTheme);

  // Restore saved Light/Dark mode & Color Theme
  useEffect(() => {
    try {
      const savedMode = localStorage.getItem("pongrad_hub_theme");
      if (savedMode === "dark") {
        document.documentElement.classList.add("dark");
        setIsDarkMode(true);
      }

      const savedColorTheme = localStorage.getItem("pongrad_hub_color_theme");
      const activeTheme: SchoolThemeId =
        savedColorTheme &&
        SCHOOL_THEMES.some((t) => t.id === savedColorTheme)
          ? (savedColorTheme as SchoolThemeId)
          : initialSchoolTheme;

      setSchoolTheme(activeTheme);
      if (activeTheme === "purple-pink") {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", activeTheme);
      }
    } catch {
      // ignore
    }
  }, [initialSchoolTheme]);

  const handleSelectSchoolTheme = (themeId: SchoolThemeId) => {
    setSchoolTheme(themeId);
    if (themeId === "purple-pink") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", themeId);
    }
    try {
      localStorage.setItem("pongrad_hub_color_theme", themeId);
    } catch {
      // ignore
    }
    const label =
      SCHOOL_THEMES.find((t) => t.id === themeId)?.name ?? themeId;
    showToast(`เปลี่ยนเป็นธีมสี “${label}” แล้วครับ`, "info");
  };

  const handleSaveDefaultTheme = async (themeId: SchoolThemeId) => {
    setIsSaving(true);
    const label =
      SCHOOL_THEMES.find((t) => t.id === themeId)?.name ?? themeId;
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");
        const { error } = await supabase.from("site_settings").upsert(
          {
            key: "site_theme",
            value: { theme_id: themeId },
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
        if (error) throw error;
        showToast(
          `บันทึกธีม “${label}” เป็นธีมหลักของเว็บไซต์เรียบร้อยแล้ว`,
          "success"
        );
      } else {
        showToast(`บันทึกธีม “${label}” ในเบราว์เซอร์เรียบร้อยแล้ว`, "success");
      }
    } catch (err) {
      console.error(err);
      const detail =
        err && typeof err === "object" && "message" in err
          ? ` (${String((err as { message: unknown }).message)})`
          : "";
      showToast(`ไม่สามารถบันทึกธีมหลักได้${detail}`, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("pongrad_hub_theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const [projectModalOpen, setProjectModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<HubProject | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    action: (() => Promise<void>) | null;
  }>({
    isOpen: false,
    title: "",
    message: "",
    action: null,
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(
    (message: string, type: ToastItem["type"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  // If Supabase is not configured yet, load any local preview edits
  useEffect(() => {
    if (supabaseEnabled) return;
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
        }
      }
      const savedSlides = localStorage.getItem(LOCAL_SLIDES_KEY);
      if (savedSlides) {
        const parsedSlides = JSON.parse(savedSlides);
        if (Array.isArray(parsedSlides) && parsedSlides.length > 0) {
          setSlides(parsedSlides);
        }
      }
      const savedHeroBg = localStorage.getItem(LOCAL_HERO_BG_KEY);
      if (savedHeroBg) {
        const parsedBg = JSON.parse(savedHeroBg) as Partial<HeroBackgroundConfig>;
        if (parsedBg && typeof parsedBg === "object") {
          setHeroBackground((prev) => ({
            image_url:
              typeof parsedBg.image_url === "string"
                ? parsedBg.image_url
                : prev.image_url,
            opacity:
              typeof parsedBg.opacity === "number"
                ? parsedBg.opacity
                : prev.opacity,
            position:
              parsedBg.position === "top" ||
              parsedBg.position === "bottom" ||
              parsedBg.position === "center"
                ? parsedBg.position
                : prev.position,
          }));
        }
      }
      const savedStaff = localStorage.getItem(LOCAL_STAFF_KEY);
      if (savedStaff) {
        const parsedStaff = JSON.parse(savedStaff);
        if (Array.isArray(parsedStaff) && parsedStaff.length > 0) {
          setStaffList(parsedStaff);
        }
      }
      const savedStudentStats = localStorage.getItem(LOCAL_STUDENT_STATS_KEY);
      if (savedStudentStats) {
        const parsedStats = JSON.parse(savedStudentStats) as Partial<StudentStats>;
        if (parsedStats && typeof parsedStats === "object") {
          setStudentStats((prev) => ({
            total_students:
              typeof parsedStats.total_students === "number"
                ? parsedStats.total_students
                : prev.total_students,
            kindergarten_count:
              typeof parsedStats.kindergarten_count === "number"
                ? parsedStats.kindergarten_count
                : prev.kindergarten_count,
            primary_count:
              typeof parsedStats.primary_count === "number"
                ? parsedStats.primary_count
                : prev.primary_count,
            academic_year:
              typeof parsedStats.academic_year === "string" &&
              parsedStats.academic_year.trim()
                ? parsedStats.academic_year.trim()
                : prev.academic_year,
          }));
        }
      }
      const savedBoardMembers = localStorage.getItem(LOCAL_BOARD_MEMBERS_KEY);
      if (savedBoardMembers) {
        const parsedBoard = JSON.parse(savedBoardMembers);
        if (Array.isArray(parsedBoard) && parsedBoard.length > 0) {
          setBoardMembers(parsedBoard as HubBoardMember[]);
        }
      }
      const savedSocial = localStorage.getItem(LOCAL_SOCIAL_LINKS_KEY);
      if (savedSocial) {
        const parsedSocial = JSON.parse(savedSocial) as Partial<SocialLinksConfig>;
        if (parsedSocial && typeof parsedSocial === "object") {
          setSocialLinks((prev) => ({
            facebook:
              typeof parsedSocial.facebook === "string"
                ? parsedSocial.facebook
                : prev.facebook,
            youtube:
              typeof parsedSocial.youtube === "string"
                ? parsedSocial.youtube
                : prev.youtube,
            x: typeof parsedSocial.x === "string" ? parsedSocial.x : prev.x,
            tiktok:
              typeof parsedSocial.tiktok === "string"
                ? parsedSocial.tiktok
                : prev.tiktok,
          }));
        }
      }
    } catch {
      // ignore localStorage errors
    }
  }, [supabaseEnabled]);

  // Record website visit once per browser session
  useEffect(() => {
    let cancelled = false;

    const recordVisit = async () => {
      try {
        const alreadyVisited = sessionStorage.getItem(SESSION_VISITED_KEY);

        if (supabaseEnabled) {
          let synced = false;
          if (!alreadyVisited) {
            const res = await fetch("/api/visits", { method: "POST" });
            if (res.ok) {
              const data = (await res.json()) as {
                totalVisits: number | null;
              };
              if (!cancelled && typeof data.totalVisits === "number") {
                setVisitorCount(data.totalVisits);
                sessionStorage.setItem(SESSION_VISITED_KEY, "1");
                synced = true;
              }
            }
          } else if (visitorCount === null) {
            const res = await fetch("/api/visits");
            if (res.ok) {
              const data = (await res.json()) as {
                totalVisits: number | null;
              };
              if (!cancelled && typeof data.totalVisits === "number") {
                setVisitorCount(data.totalVisits);
                synced = true;
              }
            }
          } else {
            synced = true;
          }

          // Fallback to local counter if site_stats table is not yet created on Supabase
          if (!synced) {
            const current = Number(localStorage.getItem(LOCAL_VISITS_KEY) || "0");
            const next = alreadyVisited ? Math.max(current, 1) : current + 1;
            localStorage.setItem(LOCAL_VISITS_KEY, String(next));
            sessionStorage.setItem(SESSION_VISITED_KEY, "1");
            if (!cancelled) setVisitorCount(next);
          }
        } else {
          const current = Number(localStorage.getItem(LOCAL_VISITS_KEY) || "0");
          const next = alreadyVisited ? Math.max(current, 1) : current + 1;
          localStorage.setItem(LOCAL_VISITS_KEY, String(next));
          sessionStorage.setItem(SESSION_VISITED_KEY, "1");
          if (!cancelled) setVisitorCount(next);
        }
      } catch {
        // Ignore visitor counter errors so the page stays fast
      }
    };

    void recordVisit();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supabaseEnabled]);

  // Listen to Supabase Auth state changes
  useEffect(() => {
    if (!supabaseEnabled) return;
    const supabase = createClient();
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email ?? null;
      setAdminEmail(email);
      if (!email) {
        setIsAdminMode(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabaseEnabled]);

  const persistLocal = (nextProjects: HubProject[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextProjects));
    } catch {
      // ignore
    }
  };

  const persistLocalSlides = (nextSlides: HubSlide[]) => {
    try {
      localStorage.setItem(LOCAL_SLIDES_KEY, JSON.stringify(nextSlides));
    } catch {
      // ignore
    }
  };

  const persistLocalHeroBg = (nextBg: HeroBackgroundConfig) => {
    try {
      localStorage.setItem(LOCAL_HERO_BG_KEY, JSON.stringify(nextBg));
    } catch {
      // ignore
    }
  };

  const persistLocalStaff = (nextStaff: HubStaff[]) => {
    try {
      localStorage.setItem(LOCAL_STAFF_KEY, JSON.stringify(nextStaff));
    } catch {
      // ignore
    }
  };

  const persistLocalStudentStats = (nextStats: StudentStats) => {
    try {
      localStorage.setItem(LOCAL_STUDENT_STATS_KEY, JSON.stringify(nextStats));
    } catch {
      // ignore
    }
  };

  const persistLocalBoardMembers = (nextMembers: HubBoardMember[]) => {
    try {
      localStorage.setItem(
        LOCAL_BOARD_MEMBERS_KEY,
        JSON.stringify(nextMembers)
      );
    } catch {
      // ignore
    }
  };

  const persistLocalSocialLinks = (nextLinks: SocialLinksConfig) => {
    try {
      localStorage.setItem(LOCAL_SOCIAL_LINKS_KEY, JSON.stringify(nextLinks));
    } catch {
      // ignore
    }
  };

  const handleSaveSocialLinks = async (nextLinks: SocialLinksConfig) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const { error } = await supabase.from("site_settings").upsert(
          {
            key: "social_links",
            value: nextLinks,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
        if (error) throw error;
        setSocialLinks(nextLinks);
        setSocialModalOpen(false);
        showToast("บันทึกลิงก์โซเชียลโรงเรียนบนฐานข้อมูลเรียบร้อยแล้ว", "success");
      } else {
        setSocialLinks(nextLinks);
        persistLocalSocialLinks(nextLinks);
        setSocialModalOpen(false);
        showToast("บันทึกลิงก์โซเชียลโรงเรียนเรียบร้อยแล้ว", "success");
      }
    } catch (err) {
      console.error(err);
      const detail =
        err && typeof err === "object" && "message" in err
          ? ` (${String((err as { message: unknown }).message)})`
          : "";
      showToast(`ไม่สามารถบันทึกลิงก์โซเชียลได้${detail}`, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const persistBoardMembersToBackend = async (
    nextMembers: HubBoardMember[],
    successMessage: string
  ) => {
    setIsSaving(true);
    const sorted = [...nextMembers].sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const { error } = await supabase.from("site_settings").upsert(
          {
            key: "board_members",
            value: sorted,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
        if (error) throw error;
        setBoardMembers(sorted);
        showToast(successMessage, "success");
      } else {
        setBoardMembers(sorted);
        persistLocalBoardMembers(sorted);
        showToast(successMessage, "success");
      }
    } catch (err) {
      console.error(err);
      const detail =
        err && typeof err === "object" && "message" in err
          ? ` (${String((err as { message: unknown }).message)})`
          : "";
      showToast(`ไม่สามารถบันทึกข้อมูลคณะกรรมการได้${detail}`, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveBoardMember = async (values: BoardMemberFormValues) => {
    let next: HubBoardMember[];
    let msg: string;

    if (values.id) {
      next = boardMembers.map((m) =>
        m.id === values.id
          ? {
              ...m,
              name: values.name,
              type: values.type,
              role: values.role,
              icon: values.icon,
              photo_url: values.photo_url,
              sort_order: values.sort_order,
            }
          : m
      );
      msg = "อัปเดตข้อมูลคณะกรรมการสถานศึกษาเรียบร้อยแล้ว";
    } else {
      next = [
        ...boardMembers,
        {
          id: `board-${Date.now()}`,
          name: values.name,
          type: values.type,
          role: values.role,
          icon: values.icon,
          photo_url: values.photo_url,
          sort_order: values.sort_order,
        },
      ];
      msg = "เพิ่มคณะกรรมการสถานศึกษาใหม่เรียบร้อยแล้ว";
    }

    await persistBoardMembersToBackend(next, msg);
  };

  const handleAskDeleteBoardMember = (member: HubBoardMember) => {
    setConfirmState({
      isOpen: true,
      title: "ลบรายชื่อคณะกรรมการสถานศึกษา?",
      message: `ต้องการลบ "${member.name}" (${member.role}) ออกจากทำเนียบคณะกรรมการสถานศึกษาใช่หรือไม่?`,
      action: async () => {
        const next = boardMembers.filter((m) => m.id !== member.id);
        await persistBoardMembersToBackend(
          next,
          `ลบ "${member.name}" ออกจากคณะกรรมการสถานศึกษาแล้ว`
        );
        setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }));
      },
    });
  };

  const refreshStaffFromSupabase = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("hub_staff")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (!error && data) {
      setStaffList(data as HubStaff[]);
    }
  };

  const handleSaveStaff = async (values: StaffFormValues) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const payload = {
          full_name: values.full_name,
          short_name: values.short_name,
          position: values.position,
          department: values.department,
          subjects: values.subjects,
          staff_group: values.staff_group,
          photo_url: values.photo_url,
          sort_order: values.sort_order,
          is_active: true,
        };

        if (values.id && !values.id.startsWith("staff-")) {
          const { error } = await supabase
            .from("hub_staff")
            .update(payload)
            .eq("id", values.id);
          if (error) throw error;
          showToast("อัปเดตข้อมูลบุคลากรบนฐานข้อมูลเรียบร้อยแล้ว", "success");
        } else {
          const { error } = await supabase.from("hub_staff").insert(payload);
          if (error) throw error;
          showToast("เพิ่มบุคลากรใหม่บนฐานข้อมูลเรียบร้อยแล้ว", "success");
        }

        await refreshStaffFromSupabase();
      } else {
        setStaffList((prev) => {
          let next: HubStaff[];
          if (values.id) {
            next = prev.map((s) =>
              s.id === values.id ? { ...s, ...values, id: values.id } : s
            );
            showToast("อัปเดตข้อมูลบุคลากรเรียบร้อยแล้ว", "success");
          } else {
            next = [
              ...prev,
              {
                ...values,
                id: `staff-${Date.now()}`,
                is_active: true,
              },
            ];
            showToast("เพิ่มบุคลากรใหม่เรียบร้อยแล้ว", "success");
          }
          next.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
          persistLocalStaff(next);
          return next;
        });
      }
    } catch (err) {
      console.error(err);
      showToast(
        "ไม่สามารถบันทึกข้อมูลบุคลากรได้ (กรุณารัน supabase/add_staff_and_students.sql บน Supabase ก่อน)",
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleAskDeleteStaff = (staff: HubStaff) => {
    setConfirmState({
      isOpen: true,
      title: "ลบรายชื่อบุคลากร?",
      message: `ต้องการลบ "${staff.full_name}" ออกจากทำเนียบครูและบุคลากรปัจจุบันใช่หรือไม่?`,
      action: async () => {
        setIsSaving(true);
        try {
          if (supabaseEnabled && !staff.id.startsWith("staff-")) {
            const supabase = createClient();
            if (!supabase) throw new Error("Supabase client unavailable");
            const { error } = await supabase
              .from("hub_staff")
              .delete()
              .eq("id", staff.id);
            if (error) throw error;
            await refreshStaffFromSupabase();
          } else {
            setStaffList((prev) => {
              const next = prev.filter((s) => s.id !== staff.id);
              persistLocalStaff(next);
              return next;
            });
          }
          showToast("ลบรายชื่อบุคลากรเรียบร้อยแล้ว", "success");
        } catch (err) {
          console.error(err);
          showToast("ไม่สามารถลบข้อมูลบุคลากรได้ กรุณาลองใหม่อีกครั้ง", "error");
        } finally {
          setIsSaving(false);
          setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }));
        }
      },
    });
  };

  const handleSaveStudentStats = async (nextStats: StudentStats) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const { error } = await supabase.from("site_settings").upsert(
          {
            key: "student_stats",
            value: nextStats,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
        if (error) throw error;
        setStudentStats(nextStats);
        setStudentStatsModalOpen(false);
        showToast("บันทึกจำนวนนักเรียนปัจจุบันบนฐานข้อมูลเรียบร้อยแล้ว", "success");
      } else {
        setStudentStats(nextStats);
        persistLocalStudentStats(nextStats);
        setStudentStatsModalOpen(false);
        showToast("บันทึกจำนวนนักเรียนปัจจุบันเรียบร้อยแล้ว", "success");
      }
    } catch (err) {
      console.error(err);
      const detail =
        err && typeof err === "object" && "message" in err
          ? ` (${String((err as { message: unknown }).message)})`
          : "";
      showToast(
        `ไม่สามารถบันทึกจำนวนนักเรียนได้${detail}`,
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveHeroBackground = async (nextConfig: HeroBackgroundConfig) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const { error } = await supabase.from("site_settings").upsert(
          {
            key: "hero_background",
            value: nextConfig,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
        if (error) throw error;
        setHeroBackground(nextConfig);
        setHeroBgModalOpen(false);
        showToast("บันทึกภาพพื้นหลังส่วนหัวเว็บบนฐานข้อมูลเรียบร้อยแล้ว", "success");
      } else {
        setHeroBackground(nextConfig);
        persistLocalHeroBg(nextConfig);
        setHeroBgModalOpen(false);
        showToast("บันทึกภาพพื้นหลังส่วนหัวเว็บเรียบร้อยแล้ว", "success");
      }
    } catch (err) {
      console.error(err);
      const detail =
        err && typeof err === "object" && "message" in err
          ? ` (${String((err as { message: unknown }).message)})`
          : "";
      showToast(
        `ไม่สามารถบันทึกภาพพื้นหลังได้${detail}`,
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const refreshSlidesFromSupabase = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("hub_slides")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (!error && data) {
      setSlides(data as HubSlide[]);
    }
  };

  const handleSaveSlide = async (values: SlideFormValues) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const payload = {
          title: values.title,
          subtitle: values.subtitle,
          badge: values.badge,
          image_url: values.image_url,
          sort_order: values.sort_order,
          is_active: true,
        };

        if (values.id && !values.id.startsWith("slide-")) {
          const { error } = await supabase
            .from("hub_slides")
            .update(payload)
            .eq("id", values.id);
          if (error) throw error;
          showToast("อัปเดตภาพสไลด์บนฐานข้อมูลเรียบร้อยแล้ว", "success");
        } else {
          const { error } = await supabase.from("hub_slides").insert(payload);
          if (error) throw error;
          showToast("เพิ่มภาพสไลด์ใหม่บนฐานข้อมูลเรียบร้อยแล้ว", "success");
        }

        await refreshSlidesFromSupabase();
      } else {
        setSlides((prev) => {
          let next: HubSlide[];
          if (values.id) {
            next = prev.map((s) =>
              s.id === values.id ? { ...s, ...values, id: values.id } : s
            );
            showToast("อัปเดตภาพสไลด์เรียบร้อยแล้ว", "success");
          } else {
            next = [
              ...prev,
              {
                ...values,
                id: `slide-${Date.now()}`,
                is_active: true,
              },
            ];
            showToast("เพิ่มภาพสไลด์เรียบร้อยแล้ว", "success");
          }
          next.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
          persistLocalSlides(next);
          return next;
        });
      }
    } catch (err) {
      console.error(err);
      showToast(
        "ไม่สามารถบันทึกภาพสไลด์ได้ (กรุณารัน supabase/add_slides.sql บน Supabase ก่อน)",
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleAskDeleteSlide = (slide: HubSlide) => {
    setConfirmState({
      isOpen: true,
      title: "ลบภาพสไลด์นี้?",
      message: `ต้องการลบภาพ "${slide.title}" ออกจากสไลด์หน้าแรกใช่หรือไม่?`,
      action: async () => {
        setIsSaving(true);
        try {
          if (supabaseEnabled && !slide.id.startsWith("slide-")) {
            const supabase = createClient();
            if (!supabase) throw new Error("Supabase client unavailable");
            const { error } = await supabase
              .from("hub_slides")
              .delete()
              .eq("id", slide.id);
            if (error) throw error;
            await refreshSlidesFromSupabase();
          } else {
            setSlides((prev) => {
              const next = prev.filter((s) => s.id !== slide.id);
              persistLocalSlides(next);
              return next;
            });
          }
          showToast("ลบภาพสไลด์เรียบร้อยแล้ว", "success");
        } catch (err) {
          console.error(err);
          showToast("ไม่สามารถลบภาพสไลด์ได้ กรุณาลองใหม่อีกครั้ง", "error");
        } finally {
          setIsSaving(false);
          setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }));
        }
      },
    });
  };

  const refreshFromSupabase = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("hub_projects")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (!error && data) {
      setProjects(data as HubProject[]);
    }
  };

  const handleToggleAdminMode = () => {
    if (supabaseEnabled && !adminEmail) {
      setLoginModalOpen(true);
      return;
    }
    setIsAdminMode((prev) => {
      const next = !prev;
      if (next) {
        showToast(
          "เปิดโหมดผู้ดูแลระบบแล้ว สามารถเพิ่ม แก้ไข จัดลำดับ หรือลบระบบได้",
          "info"
        );
      }
      return next;
    });
  };

  const handleLogout = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAdminEmail(null);
    setIsAdminMode(false);
    showToast("ออกจากระบบผู้ดูแลแล้ว", "info");
  };

  const handleSaveProject = async (values: ProjectFormValues) => {
    setIsSaving(true);
    try {
      if (supabaseEnabled) {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const payload = {
          code: values.code,
          title: values.title,
          description: values.description,
          category: values.category,
          status: values.status,
          url: values.url,
          icon: values.icon,
          color: values.color,
          sort_order: values.sort_order,
          is_active: true,
        };

        if (values.id) {
          const { error } = await supabase
            .from("hub_projects")
            .update(payload)
            .eq("id", values.id);
          if (error) throw error;
          showToast(`อัปเดต ${values.code} บนฐานข้อมูลเรียบร้อยแล้ว`, "success");
        } else {
          const { error } = await supabase.from("hub_projects").insert(payload);
          if (error) throw error;
          showToast(`เพิ่มระบบ ${values.code} บนฐานข้อมูลเรียบร้อยแล้ว`, "success");
        }

        await refreshFromSupabase();
      } else {
        setProjects((prev) => {
          let next: HubProject[];
          if (values.id) {
            next = prev.map((item) =>
              item.id === values.id ? { ...item, ...values, id: values.id } : item
            );
            showToast(`อัปเดต ${values.code} เรียบร้อยแล้ว`, "success");
          } else {
            next = [
              ...prev,
              {
                ...values,
                id: `proj-${Date.now()}`,
                is_active: true,
              },
            ];
            showToast(`เพิ่มระบบ ${values.code} เรียบร้อยแล้ว`, "success");
          }
          next.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
          persistLocal(next);
          return next;
        });
      }

      setProjectModalOpen(false);
      setEditingProject(null);
    } catch (err) {
      console.error(err);
      showToast(
        "ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบสิทธิ์ผู้ดูแลระบบหรือการเชื่อมต่อ Supabase",
        "error"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleMoveProject = async (
    project: HubProject,
    direction: "up" | "down"
  ) => {
    const idx = projects.findIndex((p) => p.id === project.id);
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx === -1 || targetIdx < 0 || targetIdx >= projects.length) return;

    const reordered = [...projects];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);

    const normalized = reordered.map((item, i) => ({
      ...item,
      sort_order: i + 1,
    }));

    setProjects(normalized);

    if (supabaseEnabled) {
      setIsSaving(true);
      try {
        const supabase = createClient();
        if (!supabase) throw new Error("Supabase client unavailable");

        const itemA = normalized[idx];
        const itemB = normalized[targetIdx];

        const [resA, resB] = await Promise.all([
          supabase
            .from("hub_projects")
            .update({ sort_order: itemA.sort_order })
            .eq("id", itemA.id),
          supabase
            .from("hub_projects")
            .update({ sort_order: itemB.sort_order })
            .eq("id", itemB.id),
        ]);

        if (resA.error || resB.error) {
          throw resA.error || resB.error;
        }
        showToast("อัปเดตลำดับการแสดงผลแล้ว", "success");
      } catch (err) {
        console.error(err);
        showToast("จัดลำดับไม่สำเร็จ กำลังโหลดข้อมูลเดิม...", "error");
        await refreshFromSupabase();
      } finally {
        setIsSaving(false);
      }
    } else {
      persistLocal(normalized);
      showToast("อัปเดตลำดับการแสดงผลแล้ว", "success");
    }
  };

  const handleAskDelete = (project: HubProject) => {
    setConfirmState({
      isOpen: true,
      title: `ลบระบบ ${project.code}?`,
      message: `ต้องการลบ "${project.title}" ออกจากพอร์ทัลใช่หรือไม่?`,
      action: async () => {
        setIsSaving(true);
        try {
          if (supabaseEnabled) {
            const supabase = createClient();
            if (!supabase) throw new Error("Supabase client unavailable");
            const { error } = await supabase
              .from("hub_projects")
              .delete()
              .eq("id", project.id);
            if (error) throw error;
            await refreshFromSupabase();
          } else {
            setProjects((prev) => {
              const next = prev.filter((item) => item.id !== project.id);
              persistLocal(next);
              return next;
            });
          }
          showToast(`ลบระบบ ${project.code} แล้ว`, "success");
        } catch (err) {
          console.error(err);
          showToast("ไม่สามารถลบข้อมูลได้ กรุณาลองใหม่อีกครั้ง", "error");
        } finally {
          setIsSaving(false);
          setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }));
        }
      },
    });
  };

  const handleAskResetDefaults = () => {
    setConfirmState({
      isOpen: true,
      title: "รีเซ็ตข้อมูลค่าเริ่มต้น?",
      message:
        "ข้อมูลที่เพิ่มหรือแก้ไขไว้ในโหมดทดสอบจะถูกรีเซ็ตกลับเป็น 9 ระบบเริ่มต้น",
      action: async () => {
        const fresh = DEFAULT_PROJECTS.map((p) => ({ ...p }));
        setProjects(fresh);
        persistLocal(fresh);
        setCurrentCategory("ทั้งหมด");
        setSearchQuery("");
        showToast("รีเซ็ตข้อมูลเรียบร้อยแล้ว", "success");
        setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }));
      },
    });
  };

  const nextSortOrder =
    projects.length > 0
      ? Math.max(...projects.map((p) => p.sort_order ?? 0)) + 1
      : 1;

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-pink-500/30 selection:text-purple-950 dark:selection:text-pink-200">
      {/* Liquid Glass iOS 2026 — GPU-Accelerated Ambient Mesh Orbs & Subtle Grid Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden contain-strict">
        <div className="animate-blob-slow transform-gpu will-change-transform absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-purple-500/22 blur-[84px] dark:bg-purple-600/32" />
        <div className="animate-blob-reverse transform-gpu will-change-transform absolute top-1/4 -right-24 h-[380px] w-[380px] rounded-full bg-pink-400/22 blur-[84px] dark:bg-pink-500/28" />
        <div className="animate-blob-slow transform-gpu will-change-transform absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full bg-fuchsia-400/18 blur-[92px] dark:bg-violet-600/22" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(168,85,247,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,72,153,0.05)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.032)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.032)_1px,transparent_1px)]" />
      </div>

      <Navbar
        isAuthenticated={Boolean(adminEmail)}
        adminEmail={adminEmail}
        isAdminMode={isAdminMode}
        isDarkMode={isDarkMode}
        schoolTheme={schoolTheme}
        isSavingTheme={isSaving}
        supabaseEnabled={supabaseEnabled}
        onSelectSchoolTheme={handleSelectSchoolTheme}
        onSaveDefaultTheme={handleSaveDefaultTheme}
        onToggleTheme={handleToggleTheme}
        onToggleAdminMode={handleToggleAdminMode}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
      />

      <div className="relative z-10 flex-1 min-w-0">
        <LeftSidebar
          projects={projects}
          staffCount={staffList.length}
          boardCount={boardMembers.length}
          studentCount={studentStats.total_students}
          visitorCount={visitorCount}
          isAuthenticated={Boolean(adminEmail)}
          isAdminMode={isAdminMode}
          supabaseEnabled={supabaseEnabled}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onToggleAdminMode={handleToggleAdminMode}
          onOpenLogin={() => setLoginModalOpen(true)}
          onNotify={showToast}
        />

        <div
          className={`flex-1 flex flex-col min-w-0 transition-[padding] duration-300 ${
            sidebarCollapsed ? "lg:pl-[98px]" : "lg:pl-[296px]"
          }`}
        >
          <div className="lg:pr-3 lg:pt-3">
            <div className="lg:rounded-3xl overflow-hidden lg:shadow-lg lg:shadow-purple-950/10">
              <HeroSection
                projectCount={projects.length}
                staffCount={staffList.length}
                studentStats={studentStats}
                visitorCount={visitorCount}
                heroBackground={heroBackground}
                isAdminMode={isAdminMode}
                onEditBackground={() => setHeroBgModalOpen(true)}
                onEditStudentStats={() => setStudentStatsModalOpen(true)}
              />
            </div>
          </div>

      {/* Admin Banner (Liquid Glass) */}
      {isAdminMode && (
        <div className="bg-amber-50/85 dark:bg-amber-950/60 backdrop-blur-xl border-b border-amber-200/80 dark:border-amber-400/30 sticky top-[68px] z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-100 text-xs sm:text-sm font-medium">
              <Wrench className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>
                <strong>โหมดผู้ดูแลระบบเปิดอยู่:</strong>{" "}
                เพิ่ม แก้ไข URL จัดลำดับ หรือลบการ์ดระบบดิจิทัลได้ทันที{" "}
                {supabaseEnabled ? (
                  <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                    <Database className="w-3.5 h-3.5" /> (เชื่อมต่อ Supabase
                    จริง{adminEmail ? ` • ${adminEmail}` : ""})
                  </span>
                ) : (
                  <span>
                    (โหมดทดสอบในเบราว์เซอร์ — ตั้งค่า <code>.env.local</code>{" "}
                    เพื่อเชื่อม Supabase)
                  </span>
                )}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setHeroBgModalOpen(true)}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-medium text-amber-950 bg-amber-200/90 hover:bg-amber-300/90 transition-colors cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-amber-800" /> ภาพพื้นหลัง Hero
              </button>
              <button
                onClick={() => setStudentStatsModalOpen(true)}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-medium text-sky-950 bg-sky-100 hover:bg-sky-200 transition-colors cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5 text-sky-700" /> จำนวนนักเรียน
              </button>
              <button
                onClick={() => setSocialModalOpen(true)}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-medium text-pink-950 bg-pink-100 hover:bg-pink-200 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-pink-700" /> ลิงก์โซเชียล
              </button>
              <button
                onClick={() => {
                  setEditingProject(null);
                  setProjectModalOpen(true);
                }}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-medium text-white bg-purple-700 hover:bg-purple-800 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-pink-300" /> เพิ่มระบบใหม่
              </button>
              {!supabaseEnabled && (
                <button
                  onClick={handleAskResetDefaults}
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-medium text-amber-900 bg-amber-200/80 hover:bg-amber-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> รีเซ็ตค่าเริ่มต้น
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow">
        <RevealOnScroll>
          <SchoolShowcaseSlider
            slides={slides}
            isAdminMode={isAdminMode}
            isSaving={isSaving}
            onSaveSlide={handleSaveSlide}
            onDeleteSlide={handleAskDeleteSlide}
          />
        </RevealOnScroll>

        <RevealOnScroll>
          <IdentitySection />
        </RevealOnScroll>

        <RevealOnScroll>
          <DigitalHubSection
            projects={projects}
            currentCategory={currentCategory}
            searchQuery={searchQuery}
            isAdminMode={isAdminMode}
            isSaving={isSaving}
            onSelectCategory={setCurrentCategory}
            onSearchChange={setSearchQuery}
            onResetFilters={() => {
              setCurrentCategory("ทั้งหมด");
              setSearchQuery("");
            }}
            onOpenAddModal={() => {
              setEditingProject(null);
              setProjectModalOpen(true);
            }}
            onOpenEditModal={(project) => {
              setEditingProject(project);
              setProjectModalOpen(true);
            }}
            onAskDelete={handleAskDelete}
            onMoveProject={handleMoveProject}
            onNotifyUnlinked={(code) =>
              showToast(
                `ระบบ ${code} ยังไม่ได้ผูก URL จริง — เปิดโหมดผู้ดูแลเพื่อเพิ่มลิงก์ได้เลยครับ`,
                "info"
              )
            }
          />
        </RevealOnScroll>

        <RevealOnScroll>
          <HistorySection />
        </RevealOnScroll>

        <RevealOnScroll>
          <DirectorsSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <StaffSection
            staffList={staffList}
            studentStats={studentStats}
            isAdminMode={isAdminMode}
            isSaving={isSaving}
            onSaveStaff={handleSaveStaff}
            onDeleteStaff={handleAskDeleteStaff}
            onEditStudentStats={() => setStudentStatsModalOpen(true)}
          />
        </RevealOnScroll>

        <RevealOnScroll>
          <BoardSection
            boardMembers={boardMembers}
            isAdminMode={isAdminMode}
            isSaving={isSaving}
            onSaveBoardMember={handleSaveBoardMember}
            onDeleteBoardMember={handleAskDeleteBoardMember}
          />
        </RevealOnScroll>

        <RevealOnScroll>
          <LocationMapSection onNotify={showToast} />
        </RevealOnScroll>
      </main>

      <Footer visitorCount={visitorCount} socialLinks={socialLinks} />
        </div>
      </div>

      <ProjectModal
        isOpen={projectModalOpen}
        editingProject={editingProject}
        nextSortOrder={nextSortOrder}
        isSaving={isSaving}
        onClose={() => {
          setProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />

      <HeroBgModal
        isOpen={heroBgModalOpen}
        currentConfig={heroBackground}
        slides={slides}
        isSaving={isSaving}
        onClose={() => setHeroBgModalOpen(false)}
        onSave={handleSaveHeroBackground}
      />

      <StudentStatsModal
        isOpen={studentStatsModalOpen}
        currentStats={studentStats}
        isSaving={isSaving}
        onClose={() => setStudentStatsModalOpen(false)}
        onSave={handleSaveStudentStats}
      />

      <SocialLinksModal
        isOpen={socialModalOpen}
        currentLinks={socialLinks}
        isSaving={isSaving}
        onClose={() => setSocialModalOpen(false)}
        onSave={handleSaveSocialLinks}
      />

      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        isBusy={isSaving}
        onCancel={() =>
          setConfirmState((prev) => ({ ...prev, isOpen: false, action: null }))
        }
        onConfirm={() => {
          if (confirmState.action) {
            void confirmState.action();
          }
        }}
      />

      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={(email) => {
          setAdminEmail(email);
          setIsAdminMode(true);
          setLoginModalOpen(false);
          showToast(`ยินดีต้อนรับผู้ดูแลระบบ (${email})`, "success");
        }}
      />

      <ToastContainer toasts={toasts} />
      <FloatingSocialDock
        socialLinks={socialLinks}
        isAdminMode={isAdminMode}
        onEditLinks={() => setSocialModalOpen(true)}
        onNotifyUnlinked={(platform) =>
          showToast(
            `ช่องทาง ${platform} ของโรงเรียนยังไม่ได้ผูก URL — เปิดโหมดแอดมินเพื่อเพิ่มลิงก์ได้เลยครับ`,
            "info"
          )
        }
      />
      <BackToTopButton />
    </div>
  );
}
