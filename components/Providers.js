// components/Providers.jsx
"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";


export default function Providers({ children }) {
  return (
    <SessionProvider>
      {children}

      {/* 🔔 Toast component (always mounted) */}
      <Toaster
        position="top-center"
        richColors
      />
    </SessionProvider>
  );
}
