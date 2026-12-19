import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { readContentStore } from "@/lib/data-store";
import { mergeWithDefaults } from "@/lib/portfolio-defaults";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = readContentStore();
  const mergedStore: Record<string, unknown> = { ...store };

  const [settingsRes, projectsRes, milestonesRes, postsRes, photosRes, contentRes] =
    await Promise.allSettled([
      supabase.from("site_settings").select("*").eq("id", "global").single(),
      supabase.from("projects").select("*").order("display_order", { ascending: true }),
      supabase.from("milestones").select("*").order("display_order", { ascending: true }),
      supabase.from("posts").select("*").order("display_order", { ascending: true }),
      supabase.from("photos").select("*").order("display_order", { ascending: true }),
      supabase.from("portfolio_content").select("data").eq("id", "global").single(),
    ]);

  if (
    settingsRes.status === "fulfilled" &&
    !settingsRes.value.error &&
    settingsRes.value.data
  ) {
    mergedStore.settings = settingsRes.value.data;
  }

  if (
    projectsRes.status === "fulfilled" &&
    !projectsRes.value.error &&
    Array.isArray(projectsRes.value.data) &&
    (projectsRes.value.data.length > 0 || !Array.isArray(store.projects) || store.projects.length === 0)
  ) {
    mergedStore.projects = projectsRes.value.data;
  }

  if (
    milestonesRes.status === "fulfilled" &&
    !milestonesRes.value.error &&
    Array.isArray(milestonesRes.value.data) &&
    milestonesRes.value.data.length > 0
  ) {
    mergedStore.milestones = milestonesRes.value.data;
  }

  if (
    postsRes.status === "fulfilled" &&
    !postsRes.value.error &&
    Array.isArray(postsRes.value.data) &&
    postsRes.value.data.length > 0
  ) {
    mergedStore.posts = postsRes.value.data;
  }

  if (
    photosRes.status === "fulfilled" &&
    !photosRes.value.error &&
    Array.isArray(photosRes.value.data) &&
    photosRes.value.data.length > 0
  ) {
    mergedStore.photos = photosRes.value.data;
  }

  if (
    contentRes.status === "fulfilled" &&
    !contentRes.value.error &&
    contentRes.value.data?.data &&
    typeof contentRes.value.data.data === "object"
  ) {
    Object.assign(mergedStore, contentRes.value.data.data as Record<string, unknown>);
  }

  const sections = mergeWithDefaults(mergedStore);
  return NextResponse.json(
    {
      status: "ok",
      version: "1.1.0",
      identity: "Samritha S",
      goldHex: sections.theme.filtered.accentGold,
      ...mergedStore,
      ...sections,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
