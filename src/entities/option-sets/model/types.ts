import { ApiResponse, ApiRpcResponse } from "@/shared/api";
import { Database } from "@/shared/api/types/database.types";

type OptionSetTable = Database["public"]["Tables"]["option_sets"];
export type OptionSet = OptionSetTable["Row"];

// ====== Form Fields ======
export const OPTION_SET_FORM_FIELDS = [
  "name_en",
  "name_uk",
  "name_ru",
] as const satisfies readonly (keyof OptionSet)[];

export type OptionSetFormField = (typeof OPTION_SET_FORM_FIELDS)[number];

// export type OptionSetFormField = keyof Pick<
//   OptionSet,
//   "name_en" | "name_uk" | "name_ru"
// >;

// ====== Request Payload ======
export type OptionSetCreatePayload = Pick<
  OptionSetTable["Insert"],
  OptionSetFormField
>;
export type OptionSetUpdatePayload = Partial<OptionSetCreatePayload>;

// ====== Response Data ======
export type OptionSetGetResponse = ApiResponse<OptionSet>;
export type OptionSetsGetResponse = ApiResponse<OptionSet[]>;

export type OptionSetCreateResponse = ApiRpcResponse<
  OptionSet,
  OptionSetFormField
>;
export type OptionSetUpdateResponse = ApiRpcResponse<
  OptionSet,
  OptionSetFormField
>; // по сути одинаковые, но разные роли, так что оставлю продублированным
