import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://cdouohaugowunjjucaon.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vzz2riaHw_dm53q0FY2bfA_J8vujWv-";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type ContentRow = {
  id: string;
  data: Record<string, unknown>;
  updated_at: string;
};

/** Load content from Supabase. Returns null if not found or error. */
export async function loadContent(): Promise<Record<string, unknown> | null> {
  const { data, error } = await supabase
    .from("site_content")
    .select("data")
    .eq("id", "main")
    .single();

  if (error || !data) return null;
  return data.data as Record<string, unknown>;
}

/** Save content to Supabase. Upserts the single 'main' row. */
export async function saveContent(content: Record<string, unknown>): Promise<boolean> {
  const { error } = await supabase
    .from("site_content")
    .upsert({ id: "main", data: content, updated_at: new Date().toISOString() });

  return !error;
}
