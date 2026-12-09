import {
  privacyContact,
  privacyIntro,
  privacySections,
} from "@/content/privacy-policy";
import { PRIVACY_UPDATED_ISO, PRIVACY_UPDATED_LABEL, textLinkClassName } from "@/lib/site";

export function PrivacyDocument() {
  return (
    <article className="max-w-2xl">
      <header>
        <p className="text-sm font-bold tracking-wide text-accent">WingaFresh</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-base font-bold text-foreground">
          Last Updated:{" "}
          <time dateTime={PRIVACY_UPDATED_ISO}>{PRIVACY_UPDATED_LABEL}</time>
        </p>
      </header>

      <div className="mt-6 space-y-4 text-base leading-7 text-body">
        {privacyIntro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {privacySections.map((section) => (
        <section
          key={section.number}
          aria-labelledby={`privacy-${section.number}`}
          className="mt-10 scroll-mt-6"
        >
          <h2
            id={`privacy-${section.number}`}
            className="text-xl font-bold leading-8 text-foreground sm:text-2xl"
          >
            {section.number}. {section.title}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-body">
            {section.blocks.map((block, index) => {
              if (block.kind === "paragraph") {
                return <p key={index}>{block.text}</p>;
              }

              if (block.kind === "subheading") {
                return (
                  <h3
                    key={index}
                    className="pt-2 text-lg font-bold text-foreground"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.kind === "list") {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-5">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }

              return (
                <dl key={index} className="space-y-2 rounded-2xl border border-panel-line bg-panel p-4">
                  <div>
                    <dt className="text-sm font-bold text-muted">App</dt>
                    <dd className="text-foreground">{privacyContact.app}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-bold text-muted">Email</dt>
                    <dd>
                      <a
                        className={textLinkClassName}
                        href={`mailto:${privacyContact.email}`}
                      >
                        {privacyContact.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              );
            })}
          </div>
        </section>
      ))}
    </article>
  );
}
