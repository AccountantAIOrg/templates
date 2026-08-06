"use client";

import { ThemeProvider } from "next-themes";
import { Header } from "@/components/header";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "./query-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <QueryProvider>
        <TooltipProvider>
          <Toaster />
          <Header />
          {children}
        </TooltipProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
