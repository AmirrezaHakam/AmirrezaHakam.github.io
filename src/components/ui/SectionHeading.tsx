interface SectionHeadingProps {
  readonly id?: string;
  readonly title: string;
  readonly subtitle?: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl text-start">
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 text-base text-text-secondary">{subtitle}</p>
      ) : null}
    </div>
  );
}
