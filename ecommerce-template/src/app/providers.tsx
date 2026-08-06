"use client";

import { StoreHeader } from "@/components/store/store-header";
import { StoreProvider } from "@/components/store/store-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "./query-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <TooltipProvider>
        <StoreProvider>
          <Toaster position="top-center" />
          <StoreHeader />
          {children}
        </StoreProvider>
      </TooltipProvider>
    </QueryProvider>
  );
}
