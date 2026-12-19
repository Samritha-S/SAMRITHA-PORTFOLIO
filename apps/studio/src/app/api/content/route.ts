import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { readContentStore, writeContentStore } from "@/lib/data-store";
import { mergeWithDefaults } from "@/lib/portfolio-defaults";

export async function GET() {
  const store = readContentStore();
  let merged: Record<string, unknown> = { ...store };

  try {
    const { data, error } = await supabaseAdmin
      .from("portfolio_content")
      .select("data")
      .eq("id", "global")
      .single();

    if (!error && data?.data && typeof data.data === "object") {
      merged = { ...store, ...(data.data as Record<string, unknown>) };
    }
  } catch (err) {
    console.warn("Supabase portfolio_content offline, using local store:", err);
  }

  const sections = mergeWithDefaults(merged);
  return NextResponse.json({
    ...merged,
    ...sections,
  });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const updated = writeContentStore((store) => ({
    ...store,
    ...body,
  }));
  const sections = mergeWithDefaults(updated);

  let synced = false;
  try {
    const { error } = await supabaseAdmin
      .from("portfolio_content")
      .upsert({
        id: "global",
        data: sections,
        updated_at: new Date().toISOString(),
      });
    if (!error) {
      synced = true;
    } else {
      console.warn("Supabase portfolio_content upsert error:", error.message);
    }
  } catch (err) {
    console.warn("Supabase portfolio_content sync skipped (offline):", err);
  }

  return NextResponse.json({
    ...updated,
    ...sections,
    synced,
  });
}
