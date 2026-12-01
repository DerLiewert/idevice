import type { PostgrestError } from "@supabase/supabase-js";
import { ApiErrorCode } from "../types/api-error";
import { ApiFormResponse } from "../types/api-response";

type RpcRequestOptions<TData, TField extends string> = {
  request:
    | PromiseLike<{
        data: ApiFormResponse<TData, TField>;
        error: null;
      }>
    | PromiseLike<{
        data: null;
        error: PostgrestError;
      }>;
  generalErrorCode: ApiErrorCode;
};

export async function executeRpc<TData, FormField extends string>({
  request,
  generalErrorCode,
}: RpcRequestOptions<TData, FormField>): Promise<
  ApiFormResponse<TData, FormField>
> {
  const { data, error } = await request;

  if (error) {
    return {
      data: null,
      fieldErrors: null,
      error: { code: generalErrorCode },
    };
  }

  return data;
}
