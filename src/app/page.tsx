import { PongradHubClient } from "@/components/PongradHubClient";
import {
  DEFAULT_BOARD_MEMBERS,
  DEFAULT_HERO_BACKGROUND,
  DEFAULT_PROJECTS,
  DEFAULT_SCHOOL_THEME,
  DEFAULT_SLIDES,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_STAFF,
  DEFAULT_STUDENT_STATS,
  SCHOOL_THEMES,
} from "@/data/schoolData";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type {
  BoardPhotosMap,
  HeroBackgroundConfig,
  HubBoardMember,
  HubProject,
  HubSlide,
  HubStaff,
  SchoolThemeId,
  SocialLinksConfig,
  StudentStats,
} from "@/types/hub";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabaseEnabled = isSupabaseConfigured();
  let initialProjects: HubProject[] = DEFAULT_PROJECTS;
  let initialSlides: HubSlide[] = DEFAULT_SLIDES;
  let initialStaff: HubStaff[] = DEFAULT_STAFF;
  let initialBoardMembers: HubBoardMember[] = DEFAULT_BOARD_MEMBERS;
  let initialHeroBg: HeroBackgroundConfig = DEFAULT_HERO_BACKGROUND;
  let initialStudentStats: StudentStats = DEFAULT_STUDENT_STATS;
  let initialSocialLinks: SocialLinksConfig = DEFAULT_SOCIAL_LINKS;
  let initialSchoolTheme: SchoolThemeId = DEFAULT_SCHOOL_THEME;
  let initialAdminEmail: string | null = null;
  let initialVisitorCount: number | null = null;

  if (supabaseEnabled) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const [
          { data: projectRows, error: projectError },
          { data: authData },
          { data: statsRow, error: statsError },
          { data: slideRows, error: slideError },
          { data: settingsRows, error: settingsError },
          { data: staffRows, error: staffError },
        ] = await Promise.all([
          supabase
            .from("hub_projects")
            .select("*")
            .eq("is_active", true)
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: true }),
          supabase.auth.getUser(),
          supabase
            .from("site_stats")
            .select("total_visits")
            .eq("key", "pongrad_hub")
            .maybeSingle(),
          supabase
            .from("hub_slides")
            .select("*")
            .eq("is_active", true)
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: true }),
          supabase
            .from("site_settings")
            .select("key, value")
            .in("key", [
              "hero_background",
              "student_stats",
              "board_photos",
              "board_members",
              "social_links",
              "site_theme",
            ]),
          supabase
            .from("hub_staff")
            .select("*")
            .eq("is_active", true)
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: true }),
        ]);

        if (!projectError && projectRows && projectRows.length > 0) {
          initialProjects = projectRows as HubProject[];
        }
        if (!slideError && slideRows && slideRows.length > 0) {
          initialSlides = slideRows as HubSlide[];
        }
        if (!staffError && staffRows && staffRows.length > 0) {
          initialStaff = staffRows as HubStaff[];
        }
        if (!settingsError && settingsRows && settingsRows.length > 0) {
          const heroRow = settingsRows.find((r) => r.key === "hero_background");
          if (heroRow?.value && typeof heroRow.value === "object") {
            const val = heroRow.value as Partial<HeroBackgroundConfig>;
            initialHeroBg = {
              image_url:
                typeof val.image_url === "string"
                  ? val.image_url
                  : DEFAULT_HERO_BACKGROUND.image_url,
              opacity:
                typeof val.opacity === "number" && !Number.isNaN(val.opacity)
                  ? val.opacity
                  : DEFAULT_HERO_BACKGROUND.opacity,
              position:
                val.position === "top" ||
                val.position === "bottom" ||
                val.position === "center"
                  ? val.position
                  : DEFAULT_HERO_BACKGROUND.position,
            };
          }

          const studentRow = settingsRows.find((r) => r.key === "student_stats");
          if (studentRow?.value && typeof studentRow.value === "object") {
            const val = studentRow.value as Partial<StudentStats>;
            initialStudentStats = {
              total_students:
                typeof val.total_students === "number" &&
                !Number.isNaN(val.total_students)
                  ? val.total_students
                  : DEFAULT_STUDENT_STATS.total_students,
              kindergarten_count:
                typeof val.kindergarten_count === "number" &&
                !Number.isNaN(val.kindergarten_count)
                  ? val.kindergarten_count
                  : DEFAULT_STUDENT_STATS.kindergarten_count,
              primary_count:
                typeof val.primary_count === "number" &&
                !Number.isNaN(val.primary_count)
                  ? val.primary_count
                  : DEFAULT_STUDENT_STATS.primary_count,
              academic_year:
                typeof val.academic_year === "string" && val.academic_year.trim()
                  ? val.academic_year.trim()
                  : DEFAULT_STUDENT_STATS.academic_year,
            };
          }

          const boardMembersRow = settingsRows.find(
            (r) => r.key === "board_members"
          );
          const boardPhotosRow = settingsRows.find(
            (r) => r.key === "board_photos"
          );
          const legacyPhotos: BoardPhotosMap =
            boardPhotosRow?.value && typeof boardPhotosRow.value === "object"
              ? (boardPhotosRow.value as BoardPhotosMap)
              : {};

          if (
            boardMembersRow?.value &&
            Array.isArray(boardMembersRow.value) &&
            boardMembersRow.value.length > 0
          ) {
            initialBoardMembers = boardMembersRow.value as HubBoardMember[];
          } else if (Object.keys(legacyPhotos).length > 0) {
            // Preserve any previously uploaded board profile photos automatically
            initialBoardMembers = DEFAULT_BOARD_MEMBERS.map((m) => ({
              ...m,
              photo_url:
                (m.legacy_no ? legacyPhotos[String(m.legacy_no)] : "") ||
                m.photo_url ||
                "",
            }));
          }

          const socialLinksRow = settingsRows.find(
            (r) => r.key === "social_links"
          );
          if (
            socialLinksRow?.value &&
            typeof socialLinksRow.value === "object"
          ) {
            const val = socialLinksRow.value as Partial<SocialLinksConfig>;
            initialSocialLinks = {
              facebook: typeof val.facebook === "string" ? val.facebook : "",
              youtube: typeof val.youtube === "string" ? val.youtube : "",
              x: typeof val.x === "string" ? val.x : "",
              tiktok: typeof val.tiktok === "string" ? val.tiktok : "",
            };
          }

          const siteThemeRow = settingsRows.find((r) => r.key === "site_theme");
          if (siteThemeRow?.value && typeof siteThemeRow.value === "object") {
            const val = siteThemeRow.value as { theme_id?: string };
            if (
              val.theme_id &&
              SCHOOL_THEMES.some((t) => t.id === val.theme_id)
            ) {
              initialSchoolTheme = val.theme_id as SchoolThemeId;
            }
          }
        }
        initialAdminEmail = authData.user?.email ?? null;
        if (
          !statsError &&
          statsRow &&
          statsRow.total_visits !== null &&
          statsRow.total_visits !== undefined
        ) {
          const parsed = Number(statsRow.total_visits);
          if (!Number.isNaN(parsed)) {
            initialVisitorCount = parsed;
          }
        }
      }
    } catch (error) {
      console.error("Failed to fetch initial Supabase data:", error);
    }
  }

  return (
    <PongradHubClient
      initialProjects={initialProjects}
      initialSlides={initialSlides}
      initialStaff={initialStaff}
      initialBoardMembers={initialBoardMembers}
      initialHeroBg={initialHeroBg}
      initialStudentStats={initialStudentStats}
      initialSocialLinks={initialSocialLinks}
      initialSchoolTheme={initialSchoolTheme}
      initialAdminEmail={initialAdminEmail}
      initialVisitorCount={initialVisitorCount}
      supabaseEnabled={supabaseEnabled}
    />
  );
}
