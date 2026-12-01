import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { createOptionSetSchema } from "../model/schemas";

export function useOptionSetSchema() {
  const t = useTranslations('OptionSets.validation');
  return useMemo(() => createOptionSetSchema(t), [t]);
}
