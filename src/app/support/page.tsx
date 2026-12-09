import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SiteShell } from "@/components/site-shell";
import { APP_NAME, SUPPORT_EMAIL, textLinkClassName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Contact the WingaFresh support team at toengmoon2@gmail.com for questions about the app.",
};

export default function SupportPage() {
  return (
    <SiteShell current="/support">
      <article className="max-w-2xl">
        <PageHeader
          kicker={APP_NAME}
          title="Support"
          lede="You can contact the WingaFresh support team for questions about the app."
        />
        <section className="mt-8 rounded-2xl border border-panel-line bg-panel p-5">
          <h2 className="text-lg font-bold text-foreground">Email</h2>
          <p className="mt-2 text-base leading-7 text-body">
            App: {APP_NAME}
          </p>
          <p className="mt-4">
            <a
              className={`${textLinkClassName} text-lg break-all`}
              href={`mailto:${SUPPORT_EMAIL}`}
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </section>
      </article>
    </SiteShell>
  );
}
