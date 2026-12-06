import { ApiError, ApiKeyError } from "./api-error";

export type ApiResponse<TData> =
  { data: TData; error: null } | { data: null; error: ApiError };

export type ApiRpcResponse<TData, TKey extends string = string> =
  | {
      data: TData;
      errors: null;
      error: null;
    }
  | ApiRpcResponseError<TKey>;

type ApiRpcResponseError<TKey extends string = string> = {
  data: null;
} & (
  | {
      errors: ApiKeyError<TKey>[];
      error: null;
    }
  | {
      errors: null;
      error: ApiError;
    }
  | {
      errors: ApiKeyError<TKey>[];
      error: ApiError;
    }
);
