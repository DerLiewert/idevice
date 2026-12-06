"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import { OptionsCreatePayload, OptionsCreateResponse } from "../model/types";

export async function createOption(
  optionSetId: number,
  payload: OptionsCreatePayload,
): Promise<OptionsCreateResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("create_option", {
    p_option_set_id: optionSetId,
    p_data: payload,
  });

  if (error) {
    return {
      data: null,
      errors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  return data as OptionsCreateResponse;
}
