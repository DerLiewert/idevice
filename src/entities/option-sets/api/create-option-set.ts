"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import {
  OptionSetCreatePayload,
  OptionSetCreateResponse,
} from "../model/types";

/**
 * Creates an option set.
 * All fields are required.
 */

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
      fieldErrors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  return data as OptionSetCreateResponse;
}
