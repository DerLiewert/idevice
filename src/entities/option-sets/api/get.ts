"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import { OptionSetGetResponse, OptionSetsGetResponse } from "../model/types";

// ============== Many ==============
export const getOptionSets = async (): Promise<OptionSetsGetResponse> => {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("option_sets")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return { data, error: { code: "DATABASE_ERROR" } };
  }

  return { data, error };
};

// ============== One by ID ==============
export const getOptionSet = async (
  id: number,
): Promise<OptionSetGetResponse> => {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("option_sets")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return { data, error: { code: "DATABASE_ERROR" } };
  }

  return { data, error };
};
