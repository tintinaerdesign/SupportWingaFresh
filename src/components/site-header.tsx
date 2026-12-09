import Image from "next/image";
import Link from "next/link";
import { APP_NAME, NAV_ITEMS, type SitePath } from "@/lib/site";

type SiteHeaderProps = {
  current: SitePath;
};

export function SiteHeader({ current }: SiteHeaderProps) {
  return (
    <header className="border-b border-panel-line bg-panel">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex w-fit items-center gap-3 rounded-xl">
          <Image
            src="/brand/icon.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-xl"
          />
          <span className="text-lg font-bold tracking-tight text-foreground">
            {APP_NAME}
          </span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => {
              const active = item.href === current;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "inline-flex border-b-2 border-accent pb-0.5 font-bold text-foreground"
                        : "inline-flex pb-0.5 font-bold text-muted hover:text-foreground"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
