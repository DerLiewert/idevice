import messages from "@/messages/uk.json";
import { routing } from "./routing";

import сategories from "@/messages/ru/categories.json";
import optionSets from "@/messages/ru/option-sets.json";
import options from "@/messages/ru/options.json";
import common from "@/messages/ru/common.json";

type Messages = {
  Categories: typeof сategories;
  OptionSets: typeof optionSets;
  Options: typeof options;
  Common: typeof common;
};

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: Messages;
  }
}
