
import { ApiFormResponse } from "@/shared/api/types/api-response";
import { Database } from "@/shared/api/types/database.types";

type OptionSetTable = Database["public"]["Tables"]["option_sets"];
export type OptionSet = OptionSetTable["Row"];

export type OptionSetFormField = keyof Pick<
  OptionSet,
  "name_en" | "name_uk" | "name_ru"
>;

// ====== Request Payload ======
export type OptionSetCreatePayload = Pick<
  OptionSetTable["Insert"],
  OptionSetFormField
>;
export type OptionSetUpdatePayload = Partial<OptionSetCreatePayload>;

// ====== Response Data ======
export type OptionSetCreateResponse = ApiFormResponse<
  OptionSet,
  OptionSetFormField
>;
export type OptionSetUpdateResponse = ApiFormResponse<
  OptionSet,
  OptionSetFormField
>; // по сути одинаковые, но разные роли, так что оставлю продублированным
