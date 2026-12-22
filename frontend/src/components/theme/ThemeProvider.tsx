"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Only the plain homepage has a dark side. Everything else is printed on paper, so it stays light. */
export default function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  const forced = usePathname() === "/" ? undefined : "light";
  return <NextThemesProvider {...props} forcedTheme={forced}>{children}</NextThemesProvider>;
}
