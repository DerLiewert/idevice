import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { createOptionsSchema } from "../model/schemas";

export function useOptionsSchema(optionSetId: number) {
  const t = useTranslations("Options.form");
  return useMemo(() => createOptionsSchema(optionSetId, t), [t, optionSetId]);
}
