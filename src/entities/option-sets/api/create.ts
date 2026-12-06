"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import {
  OptionSetCreatePayload,
  OptionSetCreateResponse,
} from "../model/types";

export async function createOptionSet(
  payload: OptionSetCreatePayload,
): Promise<OptionSetCreateResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("create_option_set", {
    p_data: payload,
  });

  if (error) {
    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  return data as OptionSetCreateResponse;
}
