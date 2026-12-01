import type { PostgrestError } from "@supabase/supabase-js";

import { ApiResponse } from "../types/api-response";
import { ApiErrorCode } from "../types/api-error";

type RequestOptions<TData> = {
  request:
    | PromiseLike<{
        data: TData;
        error: null;
      }>
    | PromiseLike<{
        data: null;
        error: PostgrestError;
      }>;
  errorCode: ApiErrorCode;
};

export async function executeRequest<TData>({
  request,
  errorCode,
}: RequestOptions<TData>): Promise<ApiResponse<TData>> {
  const { data, error } = await request;

  if (error) {
    return {
      data,
      error: { code: errorCode },
    };
  }

  return { data, error };
}


