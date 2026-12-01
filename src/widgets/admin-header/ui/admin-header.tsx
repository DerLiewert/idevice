"use client";
import { LanguageSwitcher } from "@/features/change-locale/ui/language-switcher";
import { ThemeSwitcher } from "@/features/change-theme";
import { Link } from "@/i18n/navigation";
import { usePathname } from "next/navigation";

const adminNavLinks = [
  { slug: "", name: "Главная" },
  { slug: "option-sets", name: "Справочники" },
];

export const AdminHeader = () => {
  const pathname = usePathname();

  return (
    <header className="border-b-border flex items-center justify-between gap-10 border-b-2">
      <nav>
        <ul className="flex items-center gap-10 py-3">
          {adminNavLinks.map((link) => (
            <li key={link.slug}>
              <Link
                href={`/admin/${link.slug}`}
                className={`link ${pathname === `/admin/${link.slug}` ? "text-accent" : ""}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center justify-end gap-3">
        <ThemeSwitcher />
        <LanguageSwitcher />
      </div>
    </header>
  );
};
