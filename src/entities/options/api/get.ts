"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import { OptionsBySetGetResponse } from "../model/types";

// ============== Many ==============
export const getOptionsBySet = async (
  optionSetId: number,
): Promise<OptionsBySetGetResponse> => {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("options")
    .select("*")
    .eq("option_set_id", optionSetId)
    .order("sort_order", { ascending: true });

  if (error) {
    return { data, error: { code: "DATABASE_ERROR" } };
  }

  return { data, error };
};
