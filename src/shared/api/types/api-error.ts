export const ApiErrorCode = {
  NOT_FOUND: "NOT_FOUND",
  CONFLICT: "CONFLICT",
  PERMISSION_DENIED: "PERMISSION_DENIED",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
} as const;

export type ApiErrorCode =
  (typeof ApiErrorCode)[keyof typeof ApiErrorCode];

export type ApiKeyErrorCode =
  | "REQUIRED"
  | "INVALID_VALUE"
  | "DUPLICATE_VALUE"
  | "NOT_FOUND";

export type ApiError = {
  code: ApiErrorCode;
};

export type ApiKeyError<TKey extends string = string> = {
  key: TKey;
  code: ApiKeyErrorCode;
};