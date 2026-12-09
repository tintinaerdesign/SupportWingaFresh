import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SiteShell } from "@/components/site-shell";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Official legal and support information for WingaFresh users, including the Privacy Policy, Terms of Use, and support contact.",
};

const destinations = [
  {
    href: "/privacy",
    title: "Privacy Policy",
    body: "How WingaFresh collects, uses, stores, and protects information.",
  },
  {
    href: "/terms",
    title: "Terms of Use",
    body: "WingaFresh uses Apple's Standard End User License Agreement.",
  },
  {
    href: "/support",
    title: "Support",
    body: "Contact the WingaFresh support team with questions about the app.",
  },
] as const;

export default function HomePage() {
  return (
    <SiteShell current="/">
      <PageHeader
        kicker={APP_NAME}
        title="Legal and support"
        lede="This website provides official legal and support information for WingaFresh users."
      />
      <ul className="mt-10 grid gap-4">
        {destinations.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-2xl border border-panel-line bg-panel p-5 transition-colors hover:border-accent hover:bg-accent-soft"
            >
              <h2 className="text-lg font-bold text-foreground">{item.title}</h2>
              <p className="mt-2 text-base leading-7 text-body">{item.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
