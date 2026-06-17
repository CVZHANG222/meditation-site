type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium text-clay dark:text-mist-200">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-semibold leading-tight text-ink md:text-5xl dark:text-mist-50">
        {title}
      </h1>
      <p className="mt-4 text-base leading-7 text-ink/65 dark:text-mist-100/70">
        {description}
      </p>
    </div>
  );
}
