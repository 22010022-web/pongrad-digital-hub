"use client";

import { useCallback, useEffect, useState } from "react";
import { Database, Plus, RotateCcw, Wrench } from "lucide-react";
import { DEFAULT_PROJECTS } from "@/data/schoolData";
import { createClient } from "@/lib/supabase/client";
import type { HubProject, HubSlide, ToastItem } from "@/types/hub";
import { AdminLoginModal } from "./AdminLoginModal";
import { BoardSection } from "./BoardSection";
import { ConfirmModal } from "./ConfirmModal";
import { DigitalHubSection } from "./DigitalHubSection";
import { DirectorsSection } from "./DirectorsSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { HistorySection } from "./HistorySection";
import { IdentitySection } from "./IdentitySection";
import { LeftSidebar } from "./LeftSidebar";
import { Navbar } from "./Navbar";
import { ProjectModal, type ProjectFormValues } from "./ProjectModal";
import { RevealOnScroll } from "./RevealOnScroll";
import {
  SchoolShowcaseSlider,
  type SlideFormValues,
} from "./SchoolShowcaseSlider";
import { ToastContainer } from "./ToastContainer";

const LOCAL_STORAGE_KEY = "pongrad_official_hub_projects_v3";
const LOCAL_SLIDES_KEY = "pongrad_official_hub_slides_v1";
const LOCAL_VISITS_KEY = "pongrad_hub_local_visits_v1";
const SESSION_VISITED_KEY = "pongrad_hub_session_visited";

interface PongradHubClientProps {
  initialProjects: HubProject[];
  initialSlides: HubSlide[];
  initialAdminEmail: string | null;
  initialVisitorCount: number | null;
  supabaseEnabled: boolean;
}

export function PongradHubClient({
  initialProjects,
  initialSlides,
  initialAdminEmail,
  initialVisitorCount,
  supabaseEnabled,
}: PongradHubClientProps) {
  const [projects, setProjects] = useState<HubProject[]>(initialProjects);
  const [slides, setSlides] = useState<HubSlide[]>(initialSlides);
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
    <div className="min-h-screen flex flex-col selection:bg-pink-200 selection:text-purple-950">
      <Navbar
        isAuthenticated={Boolean(adminEmail)}
        adminEmail={adminEmail}
        isAdminMode={isAdminMode}
        supabaseEnabled={supabaseEnabled}
        onToggleAdminMode={handleToggleAdminMode}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
      />

      <div className="flex-1 min-w-0">
        <LeftSidebar
          projects={projects}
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
                visitorCount={visitorCount}
              />
            </div>
          </div>

      {/* Admin Banner */}
      {isAdminMode && (
        <div className="bg-amber-50 border-b border-amber-200 sticky top-[68px] z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-900 text-xs sm:text-sm font-medium">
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
            <div className="flex items-center gap-2">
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
          <BoardSection />
        </RevealOnScroll>
      </main>

      <Footer visitorCount={visitorCount} />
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
    </div>
  );
}
