import type { ReactNode } from "react";
import { Brand } from "../components/brand.tsx";

/** Provide shared navigation landmarks and spacing around the selected page. */
export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <header>
        <Brand />
        <small>TypeScript playground</small>
      </header>
      {children}
    </main>
  );
}
