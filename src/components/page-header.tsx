type PageHeaderProps = {
  kicker: string;
  title: string;
  lede?: string;
};

export function PageHeader({ kicker, title, lede }: PageHeaderProps) {
  return (
    <header className="max-w-2xl">
      <p className="text-sm font-bold tracking-wide text-accent">{kicker}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl sm:leading-tight">
        {title}
      </h1>
      {lede ? (
        <p className="mt-4 text-lg leading-7 text-body">{lede}</p>
      ) : null}
    </header>
  );
}
