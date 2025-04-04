'use client';

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { PremiumProvider } from "./ReadmeGenerator";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <PremiumProvider>
        {children}
      </PremiumProvider>
    </SessionProvider>
  );
} 