import type { ReactNode } from "react";
import { Brand } from "../components/brand.tsx";
import { Guide } from "../components/guide.tsx";

/** Shared identity and navigation stay outside the page's main landmark. */
export function AppLayout({ children }: { children: ReactNode }) {
  return <div className="shell">
    <header>
      <Brand />
      <nav aria-label="Resources">
        <a href="https://github.com/stackra-usr/oxblood-starter" target="_blank" rel="noopener noreferrer">GitHub <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9" /></svg></a>
        <Guide />
      </nav>
    </header>
    <main>{children}</main>
    <footer><span>Oxblood Starter</span><span>React · TypeScript · Tailwind CSS</span></footer>
  </div>;
}
