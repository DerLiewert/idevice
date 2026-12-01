"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";

//========== One ============================================================
export const deleteOptionSet = async (id: number) => {
  const supabase = await getSupabase();

  const { error } = await supabase.from("option_sets").delete().eq("id", id);

  if (error) throw error;
};

//========== Many ============================================================
export const deleteOptionSets = async (ids: number[]) => {
  const supabase = await getSupabase();

  const { error } = await supabase.from("option_sets").delete().in("id", ids);

  if (error) throw error;
};
