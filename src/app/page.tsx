import { PongradHubClient } from "@/components/PongradHubClient";
import { DEFAULT_PROJECTS } from "@/data/schoolData";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { HubProject } from "@/types/hub";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabaseEnabled = isSupabaseConfigured();
  let initialProjects: HubProject[] = DEFAULT_PROJECTS;
  let initialAdminEmail: string | null = null;

  if (supabaseEnabled) {
    try {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const [{ data: projectRows, error: projectError }, { data: authData }] =
          await Promise.all([
            supabase
              .from("hub_projects")
              .select("*")
              .eq("is_active", true)
              .order("sort_order", { ascending: true })
              .order("created_at", { ascending: true }),
            supabase.auth.getUser(),
          ]);

        if (!projectError && projectRows && projectRows.length > 0) {
          initialProjects = projectRows as HubProject[];
        }
        initialAdminEmail = authData.user?.email ?? null;
      }
    } catch (error) {
      console.error("Failed to fetch initial Supabase data:", error);
    }
  }

  return (
    <PongradHubClient
      initialProjects={initialProjects}
      initialAdminEmail={initialAdminEmail}
      supabaseEnabled={supabaseEnabled}
    />
  );
}
