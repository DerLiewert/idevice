import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "@teispace/next-themes";
import { Toaster } from "@/shared/ui/toast";
import { TooltipProvider } from "@/shared/ui/tooltip";

export async function Providers({ children }: { children: React.ReactNode }) {
  const messages = await getMessages();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <NextIntlClientProvider messages={messages}>
        <TooltipProvider>
          {children}
          <Toaster timeout={3000} />
        </TooltipProvider>
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
