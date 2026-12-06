"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";

//========== One ============================================================
export const deleteOption = async (id: number) => {
  const supabase = await getSupabase();

  const { error } = await supabase.from("options").delete().eq("id", id);

  if (error) throw error;
};

//========== Many ============================================================
export const deleteOptions = async (ids: number[]) => {
  const supabase = await getSupabase();

  const { error } = await supabase.from("options").delete().in("id", ids);

  if (error) throw error;
};
