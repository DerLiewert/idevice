import { ApiError, ApiFieldError } from "./api-error";

export type ApiResponse<TData> =
  { data: TData; error: null } | { data: null; error: ApiError };

export type ApiFormResponse<TData, TField extends string> =
  | {
      data: TData;
      fieldErrors: null;
      error: null;
    }
  | {
      data: null;
      fieldErrors: ApiFieldError<TField>[];
      error: null;
    }
  | {
      data: null;
      fieldErrors: null;
      error: ApiError;
    };
