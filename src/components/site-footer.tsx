import Link from "next/link";
import { APP_NAME, NAV_ITEMS, SUPPORT_EMAIL, textLinkClassName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-panel-line bg-panel">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div>
          <p className="font-bold text-foreground">{APP_NAME}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-body">
            Official legal and support information for {APP_NAME} users.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={textLinkClassName}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm leading-6 text-body">
          Email{" "}
          <a className={textLinkClassName} href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </footer>
  );
}
