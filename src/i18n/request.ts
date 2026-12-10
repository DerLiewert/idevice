import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const requestedLocale = await rootParams.locale();

    if (hasLocale(routing.locales, requestedLocale)) {
      locale = requestedLocale;
    } else {
      notFound();
    }
  }

  const messages = {
    Categories: (await import(`../messages/${locale}/categories.json`)).default,
    OptionSets: (await import(`../messages/${locale}/option-sets.json`))
      .default,
    Options: (await import(`../messages/${locale}/options.json`)).default,
    Common: (await import(`../messages/${locale}/common.json`)).default,
  };

  return {
    locale,
    messages,
  };
});
