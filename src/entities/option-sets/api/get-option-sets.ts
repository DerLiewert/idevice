"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import { ApiResponse } from "@/shared/api/types/api-response";
import { OptionSet } from "../model/types";

export const getOptionSets = async (): Promise<ApiResponse<OptionSet[]>> => {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("option_sets")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return { data, error: { code: "GET_FAILED" } };
  }

  return { data, error };
};
