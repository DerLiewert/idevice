"use server";
import { getSupabase } from "@/shared/api/lib/supabase/server";
import {
  OptionSetUpdatePayload,
  OptionSetUpdateResponse,
} from "../model/types";

/**
 * Updates an option set.
 * Only provided fields are updated.
 */

export async function updateOptionSet(
  id: number,
  payload: OptionSetUpdatePayload,
): Promise<OptionSetUpdateResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("update_option_set", {
    p_id: id,
    p_changes: payload,
  });

  if (error) {
    return {
      data: null,
      fieldErrors: null,
      error: { code: "DATABASE_ERROR" },
    };
  }

  return data as OptionSetUpdateResponse;
}
