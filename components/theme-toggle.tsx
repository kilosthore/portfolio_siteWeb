"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useText } from "@/lib/i18n";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useText();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={t.theme}
      className="flex size-11 items-center justify-center rounded-full hover:bg-foreground/10"
    >
      <Sun className="size-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-5 dark:block" aria-hidden="true" />
    </button>
  );
}
