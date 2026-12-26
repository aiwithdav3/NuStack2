"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import MuiBridge from "@/components/providers.mui";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="data-theme" defaultTheme="system" enableSystem>
      <MuiBridge>{children}</MuiBridge>
    </NextThemesProvider>
  );
}
