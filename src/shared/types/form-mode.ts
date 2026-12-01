export type FormMode<Edit extends object = Record<never, never>> =
  { type: "add" } | ({ type: "edit" } & Edit);
