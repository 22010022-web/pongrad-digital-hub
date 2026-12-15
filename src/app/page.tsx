import { PongradHubClient } from "@/components/PongradHubClient";
import { DEFAULT_PROJECTS, DEFAULT_SLIDES } from "@/data/schoolData";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { HubProject, HubSlide } from "@/types/hub";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabaseEnabled = isSupabaseConfigured();
  let initialProjects: HubProject[] = DEFAULT_PROJECTS;
  let initialSlides: HubSlide[] = DEFAULT_SLIDES;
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
        ]);

        if (!projectError && projectRows && projectRows.length > 0) {
          initialProjects = projectRows as HubProject[];
        }
        if (!slideError && slideRows && slideRows.length > 0) {
          initialSlides = slideRows as HubSlide[];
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
      initialAdminEmail={initialAdminEmail}
      initialVisitorCount={initialVisitorCount}
      supabaseEnabled={supabaseEnabled}
    />
  );
}
