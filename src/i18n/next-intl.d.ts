import messages from "@/messages/uk.json";
import { routing } from "./routing";

import optionSets from "@/messages/uk/option-sets.json";
import common from "@/messages/uk/common.json";

type Messages = {
  OptionSets: typeof optionSets;
  Common: typeof common;
};

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: Messages;
  }
}
