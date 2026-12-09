import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SiteShell } from "@/components/site-shell";
import { APP_NAME, APPLE_EULA_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "WingaFresh uses Apple's Standard End User License Agreement, published by Apple.",
};

export default function TermsPage() {
  return (
    <SiteShell current="/terms">
      <article className="max-w-2xl">
        <PageHeader
          kicker={APP_NAME}
          title="Terms of Use"
          lede="WingaFresh uses Apple's Standard End User License Agreement (Standard EULA)."
        />
        <div className="mt-6 space-y-4 text-base leading-7 text-body">
          <p>
            The Standard EULA is published by Apple. Apple is the publisher of
            that agreement. The current text is available on Apple&apos;s
            website.
          </p>
        </div>
        <p className="mt-8">
          <a
            href={APPLE_EULA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-accent px-5 py-3 font-bold text-canvas hover:bg-accent-deep"
          >
            Read Apple&apos;s Standard EULA
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <p className="mt-4 text-sm leading-6 text-body">
          Opens in a new tab:{" "}
          <a
            href={APPLE_EULA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-accent underline decoration-accent/70 underline-offset-4 hover:text-accent-deep"
          >
            https://www.apple.com/legal/internet-services/itunes/
            <wbr />
            dev/stdeula/
          </a>
        </p>
      </article>
    </SiteShell>
  );
}
