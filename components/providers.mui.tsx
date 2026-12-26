"use client";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

export default function MuiBridge({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const [mode, setMode] = useState<"light" | "dark">("light");
  useEffect(() => { setMode(theme === "dark" ? "dark" : "light"); }, [theme]);
  const muiTheme = useMemo(() => createTheme({ palette: { mode } }), [mode]);
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
