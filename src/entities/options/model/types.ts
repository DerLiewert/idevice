import { ApiResponse, ApiRpcResponse, Database } from "@/shared/api";

type OptionsTable = Database["public"]["Tables"]["options"];
export type Option = OptionsTable["Row"];

export type OptionsFormField = keyof Pick<
  Option,
  "name_en" | "name_uk" | "name_ru" | "value" | "hex"
>;

// ====== Request Payload ======
export type OptionsCreatePayload = Pick<
  OptionsTable["Insert"],
  OptionsFormField
>;
export type OptionsUpdatePayload = Partial<OptionsCreatePayload>;

// ====== Response Data ======
export type OptionsBySetGetResponse = ApiResponse<Option[]>;

export type OptionsCreateResponse = ApiRpcResponse<Option, OptionsFormField>;
export type OptionsUpdateResponse = ApiRpcResponse<Option, OptionsFormField>;

