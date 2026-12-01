export const ApiErrorCode = {
  NOT_FOUND: "NOT_FOUND",
  GET_FAILED: "GET_FAILED",
  DUPLICATE_VALUE: "DUPLICATE_VALUE",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
} as const;

export type ApiErrorCode = (typeof ApiErrorCode)[keyof typeof ApiErrorCode];

export type ApiError = {
  code: ApiErrorCode;
};

export type ApiFieldError<TField extends string> = ApiError & {
  field: TField;
};
