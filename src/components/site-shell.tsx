import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { SitePath } from "@/lib/site";

type SiteShellProps = {
  current: SitePath;
  children: ReactNode;
};

export function SiteShell({ current, children }: SiteShellProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:font-bold focus:text-canvas"
      >
        Skip to content
      </a>
      <SiteHeader current={current} />
      <main
        id="main"
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14"
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
